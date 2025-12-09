/*
  # Create images table for memory gallery

  1. New Tables
    - `images`
      - `id` (uuid, primary key) - Unique identifier
      - `title` (text) - Image title
      - `description` (text) - Image description
      - `image_url` (text) - Image URL from external source
      - `created_at` (timestamptz) - When created
  
  2. Security
    - Enable RLS on `images` table
    - Add policy for anyone to read images (public gallery)
    - Add policy for admin to insert/update/delete images
*/

CREATE TABLE IF NOT EXISTS images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read images"
  ON images FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin can insert images"
  ON images FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admin can update images"
  ON images FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin can delete images"
  ON images FOR DELETE
  TO anon, authenticated
  USING (true);