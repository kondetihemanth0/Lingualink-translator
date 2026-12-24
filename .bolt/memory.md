# Project memory

## Product intent & audience

- **LinguaLink** — a translation app: translate typed text or speech into 90+ languages with auto-detection.
- Audience: general users wanting quick text/voice translation worldwide.
- Core features: text + live voice input, translate action, listen to/copy/download results, auto-saved history, Help page, "How It Works" page.
- Every translation ends with a thank-you greeting (green banner, including a note in the target language), plus a thank-you footer on all pages — user explicitly requested this.

## Brand personality & voice

- Friendly, warm, service-oriented; helpful and encouraging tone.
- Positive feedback moments (thank-you banners) are part of the product identity, not just UI polish.

## Visual design & UX direction

- Good/clean interface emphasized; friendly green success banners after translations.
- Pages: Translate, History, Help (guide, FAQs, contact card), How It Works (plain-language explanation of voice pipeline, translation engine, database).
- Voice input shows live transcription; graceful fallback notice in browsers without Web Speech API (Chrome/Edge supported).
- History entries deletable; persisted across reloads.

## Decisions, constraints & rationale

- Supabase backend stores all translations (table created); history is automatic and durable.
- Voice input relies on browser's built-in speech recognition (Web Speech API); typing remains a universal fallback.
- Translation handled via external translation API behind a translation service module; language catalog of 90+ languages kept as app data.

## Open questions & assumptions

- No authentication yet; if added later, credentials must be stored securely (never in this memory).
- Which translation API provider is used and its quota/pricing is not yet pinned down.
- Target audience languages and localization of UI (beyond thank-you note) not yet specified.