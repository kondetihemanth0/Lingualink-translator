/*
# Restore shared translation history

1. Modified Columns
- `translations.user_id` remains available for compatibility with rows already created by signed-in users, but it is now optional and no longer required for new anonymous translations.
- Existing translation data is preserved; no rows or columns are deleted.

2. Security Changes
- Restore anonymous and authenticated access to the shared translations table.
- Grant SELECT, INSERT, UPDATE, and DELETE to `anon` and `authenticated`.
- Replace owner-only policies with intentionally shared policies that allow all visitors to use the translator and history exactly as before the account requirement.

3. Important Notes
- The app no longer displays sign-in, sign-up, or account controls.
- Translation history is shared between visitors again, matching the earlier project behavior requested by the user.
- Row-level security remains enabled; access is explicitly granted through the four public/shared CRUD policies below.
*/

ALTER TABLE translations
  ALTER COLUMN user_id DROP NOT NULL;

ALTER TABLE translations
  ALTER COLUMN user_id DROP DEFAULT;

ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE translations TO anon, authenticated;

DROP POLICY IF EXISTS "Users can view own translations" ON translations;
DROP POLICY IF EXISTS "Users can save own translations" ON translations;
DROP POLICY IF EXISTS "Users can update own translations" ON translations;
DROP POLICY IF EXISTS "Users can remove own translations" ON translations;
DROP POLICY IF EXISTS "Anyone can view translations" ON translations;
DROP POLICY IF EXISTS "Anyone can save translations" ON translations;
DROP POLICY IF EXISTS "Anyone can update translations" ON translations;
DROP POLICY IF EXISTS "Anyone can remove translations" ON translations;

CREATE POLICY "Anyone can view translations"
ON translations FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can save translations"
ON translations FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Anyone can update translations"
ON translations FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Anyone can remove translations"
ON translations FOR DELETE
TO anon, authenticated
USING (true);
