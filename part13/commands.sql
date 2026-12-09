-- Exercise 13.2: create the blogs table with plain SQL (no Sequelize).
-- Run against the local PostgreSQL database, e.g.:
--   docker exec -i part13-postgres psql -U postgres -d blogs < commands.sql
CREATE TABLE IF NOT EXISTS blogs (
  id SERIAL PRIMARY KEY,
  author TEXT,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0
);
INSERT INTO blogs (author, title, url, likes) VALUES
  ('Edsger W. Dijkstra', 'Go To Statement Considered Harmful', 'https://example.com/go-to-statement', 5),
  ('Robert C. Martin', 'Clean Code', 'https://example.com/clean-code', 10);
