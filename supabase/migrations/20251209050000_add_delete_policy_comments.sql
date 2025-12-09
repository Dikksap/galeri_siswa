-- Add DELETE policy for comments table to allow admin deletion
CREATE POLICY "Anyone can delete comments"
  ON comments FOR DELETE
  TO anon, authenticated
  USING (true);
