-- Run inside the course database: \i schema.sql
DROP TABLE IF EXISTS students;

CREATE TABLE students (
  -- TODO: id as an identity primary key
  -- TODO: name: text, required
  -- TODO: github: text, unique
  -- TODO: favourite: text, only 'html/css', 'javascript', 'python', 'react' or 'other'
  -- TODO: created_at: timestamptz defaulting to now()
);
