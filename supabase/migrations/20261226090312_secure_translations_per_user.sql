/*
# Secure translation history per user

1. New Columns
- `translations.user_id` (uuid, not null, defaults to the signed-in user's id) — identifies the account that created each translation and references `auth.users`.

2. Modified Table
- `translations` now requires every new row to belong to the current signed-in account.
- Existing rows are preserved. This project currently has no existing translation rows; if older anonymous rows exist, they remain inaccessible because they have no account owner.

3. Security Changes
- Remove anonymous access to the translations table.
- Grant only SELECT, INSERT, and DELETE to authenticated users.
- Restrict INSERT to user-editable translation fields; the ownership field is filled by the database and cannot be supplied by the browser.
- Add separate authenticated owner policies for SELECT, INSERT, UPDATE, and DELETE.
- Each policy checks `auth.uid()` against `translations.user_id`.

4. Important Notes
- The application now includes email/password sign-in and account creation before translation features are available.
- A user's history is filtered by database row-level security, not only by the interface.
- No translation content is deleted by this migration.
*/

ALTER TABLE translations
  ADD COLUMN IF NOT EXISTS user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE translations FROM anon;
REVOKE UPDATE ON TABLE translations FROM authenticated;
GRANT SELECT, INSERT, DELETE ON TABLE translations TO authenticated;
REVOKE INSERT ON TABLE translations FROM authenticated;
GRANT INSERT (source_text, translated_text, source_language, target_language, input_mode)
  ON TABLE translations TO authenticated;

DROP POLICY IF EXISTS "Anyone can view translations" ON translations;
DROP POLICY IF EXISTS "Anyone can save translations" ON translations;
DROP POLICY IF EXISTS "Anyone can remove translations" ON translations;
DROP POLICY IF EXISTS "Users can view own translations" ON translations;
DROP POLICY IF EXISTS "Users can save own translations" ON translations;
DROP POLICY IF EXISTS "Users can update own translations" ON translations;
DROP POLICY IF EXISTS "Users can remove own translations" ON translations;

CREATE POLICY "Users can view own translations"
ON translations FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can save own translations"
ON translations FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own translations"
ON translations FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own translations"
ON translations FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
