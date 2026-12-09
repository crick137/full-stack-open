-- Initial schema for the Part 14 blog app (exercise 8).
-- Applied by `npm run db:migrate` (scripts/migrate.mjs) and by the tests.

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(30) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  api_token_hash VARCHAR(64),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  author VARCHAR(100) NOT NULL,
  url VARCHAR(500) NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  important BOOLEAN NOT NULL DEFAULT FALSE,
  user_id UUID REFERENCES users (id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reading_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  blog_id UUID NOT NULL REFERENCES blogs (id) ON DELETE CASCADE,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, blog_id)
);

CREATE INDEX IF NOT EXISTS blogs_user_id_idx ON blogs (user_id);
CREATE INDEX IF NOT EXISTS reading_lists_user_id_idx ON reading_lists (user_id);
