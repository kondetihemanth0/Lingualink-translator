/*
# Create translations table (single-tenant, no auth)

1. New Tables
- `translations`
- `id` (uuid, primary key, auto-generated)
- `source_text` (text, not null) — the text the user typed or spoke
- `translated_text` (text, not null) — the translated result
- `source_language` (text, not null) — language code of the source (e.g. "en")
- `target_language` (text, not null) — language code of the translation (e.g. "es")
- `input_mode` (text, not null, default 'text') — how the input arrived: "text" or "voice"
- `created_at` (timestamp, default now())

2. Security
- Enable RLS on `translations`.
- Grant SELECT, INSERT, DELETE to `anon` + `authenticated` (no sign-in in this app, data is intentionally shared).
- Allow anon + authenticated CRUD via separate per-verb policies because the app has no login screen.

3. Notes
- Single-tenant app: every visitor shares one history list, which is the intended behavior.
- No UPDATE policy needed: history entries are never edited, only created, listed, and removed.
*/

CREATE TABLE IF NOT EXISTS translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_text text NOT NULL,
  translated_text text NOT NULL,
  source_language text NOT NULL,
  target_language text NOT NULL,
  input_mode text NOT NULL DEFAULT 'text',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON translations TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view translations" ON translations;
CREATE POLICY "Anyone can view translations"
ON translations FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can save translations" ON translations;
CREATE POLICY "Anyone can save translations"
ON translations FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can remove translations" ON translations;
CREATE POLICY "Anyone can remove translations"
ON translations FOR DELETE
TO anon, authenticated
USING (true);
