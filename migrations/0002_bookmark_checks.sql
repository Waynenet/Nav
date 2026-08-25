ALTER TABLE bookmarks ADD COLUMN last_checked_at TEXT;
ALTER TABLE bookmarks ADD COLUMN check_status TEXT;
ALTER TABLE bookmarks ADD COLUMN failure_streak INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_bookmarks_last_checked
  ON bookmarks(last_checked_at, id);
