-- Migration 0002: align customer_reviews (author_image, is_demo) and allow 'viewer' role in admin_users

ALTER TABLE customer_reviews ADD COLUMN author_image TEXT NOT NULL DEFAULT '';
ALTER TABLE customer_reviews ADD COLUMN is_demo INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS admin_users_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'super_moderator', 'editor', 'viewer')),
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO admin_users_new (id, name, email, password_hash, role, is_active, created_at)
SELECT id, name, email, password_hash, role, is_active, created_at FROM admin_users;

DROP TABLE admin_users;
ALTER TABLE admin_users_new RENAME TO admin_users;
