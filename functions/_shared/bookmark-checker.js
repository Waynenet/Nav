export const BOOKMARK_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;
export const BOOKMARK_CHECK_TIMEOUT_MS = 6000;
const BOOKMARK_CHECK_BATCH_SIZE = 10;
const BOOKMARK_CHECK_LIMIT = 40;

function isCheckableUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol)
      && !url.username
      && !url.password;
  } catch {
    return false;
  }
}

async function checkUrl(rawUrl) {
  if (!isCheckableUrl(rawUrl)) return 'error';

  const target = new URL(rawUrl);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), BOOKMARK_CHECK_TIMEOUT_MS);
  let response = null;
  try {
    const init = {
      headers: {
        Accept: '*/*',
        'User-Agent': 'Wayne-Nav-Bookmark-Check/1.0'
      },
      redirect: 'follow',
      signal: controller.signal
    };

    response = await fetch(target.toString(), { ...init, method: 'GET' });

    const ok = response.ok;
    await response.body?.cancel().catch(() => {});
    return ok ? 'ok' : 'error';
  } catch {
    return 'error';
  } finally {
    clearTimeout(timeout);
  }
}

function shouldCheck(row, cutoff) {
  return !row.last_checked_at || row.last_checked_at <= cutoff;
}

export async function runDueBookmarkChecks(db, { categoryId = null, force = false } = {}) {
  if (globalThis.__wayneNavBookmarkCheckRunning) {
    return { skipped: true };
  }

  globalThis.__wayneNavBookmarkCheckRunning = true;
  let checked = 0;
  let accessible = 0;

  try {
    const cutoff = new Date(Date.now() - BOOKMARK_CHECK_INTERVAL_MS).toISOString();
    const categoryFilter = categoryId === null ? '' : ' WHERE category_id = ?';
    const dueFilter = force ? '' : (categoryId === null ? ' WHERE last_checked_at IS NULL OR last_checked_at <= ?' : ' AND (last_checked_at IS NULL OR last_checked_at <= ?)');
    const orderAndLimit = categoryId === null ? ' ORDER BY last_checked_at IS NULL DESC, last_checked_at, id LIMIT ?' : ' ORDER BY id';
    const query = `SELECT id, url, failure_streak FROM bookmarks${categoryFilter}${dueFilter}${orderAndLimit}`;
    const bindings = [];
    if (categoryId !== null) bindings.push(categoryId);
    if (!force) bindings.push(cutoff);
    if (categoryId === null) bindings.push(BOOKMARK_CHECK_LIMIT);
    const dueResult = await db.prepare(query).bind(...bindings).all();
    const bookmarks = (dueResult.results || []).filter((row) => shouldCheck(row, cutoff) || force);

    for (let index = 0; index < bookmarks.length; index += BOOKMARK_CHECK_BATCH_SIZE) {
      const batch = bookmarks.slice(index, index + BOOKMARK_CHECK_BATCH_SIZE);
      const checkedAt = new Date().toISOString();
      const updates = [];

      await Promise.all(batch.map(async (bookmark) => {
        const status = await checkUrl(bookmark.url);
        const failureStreak = status === 'ok' ? 0 : Number(bookmark.failure_streak || 0) + 1;
        if (status === 'ok') accessible += 1;
        checked += 1;
        updates.push(
          db.prepare(`
            UPDATE bookmarks
            SET last_checked_at = ?, check_status = ?, failure_streak = ?
            WHERE id = ?
          `).bind(checkedAt, status, failureStreak, bookmark.id)
        );
      }));

      await db.batch(updates);
    }

    return { checked, accessible, failed: checked - accessible };
  } finally {
    globalThis.__wayneNavBookmarkCheckRunning = false;
  }
}
