import { authorize, json } from '../_shared/helpers.js';
import { runDueBookmarkChecks } from '../_shared/bookmark-checker.js';

export async function onRequestPost({ request, env }) {
  const auth = await authorize(request, env);
  if (!auth.authorized) return json({ error: auth.error }, auth.status);

  try {
    const result = await runDueBookmarkChecks(env.DB);
    return json(result);
  } catch (error) {
    console.error('书签可达性检查失败:', error);
    return json({ error: '检查失败' }, 500);
  }
}
