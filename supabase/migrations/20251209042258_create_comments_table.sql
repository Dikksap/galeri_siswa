/*
  # Create comments table for memory gallery

  1. New Tables
    - `comments`
      - `id` (uuid, primary key) - Unique identifier for each comment
      - `name` (text) - Name of the person leaving the comment
      - `comment` (text) - The comment content
      - `created_at` (timestamptz) - When the comment was created
  
  2. Security
    - Enable RLS on `comments` table
    - Add policy for anyone to read comments (public gallery)
    - Add policy for anyone to insert comments (public gallery)
*/

CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  comment text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read comments"
  ON comments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert comments"
  ON comments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);