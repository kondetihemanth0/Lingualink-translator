# Project memory

## Product intent & audience

- **WorldLingo** (renamed from LinguaLink) — a translation app: translate typed text or speech into 90+ languages with auto-detection.
- Audience: general users wanting quick text/voice translation worldwide.
- Core features: text + live voice input, translate action, listen to/copy/download results, auto-saved history, Help page, "How It Works" page.
- Every translation ends with a thank-you greeting (green banner, including a note in the target language), plus a thank-you footer on all pages — user explicitly requested this.
- Footer wording: "WorldLingo — Thank you for translating with us. Every language deserves a voice." The "Habari, mundo, 世界" phrase was removed per user request.

## Brand personality & voice

- Friendly, warm, service-oriented; helpful and encouraging tone.
- Positive feedback moments (thank-you banners) are part of the product identity, not just UI polish.
- User is open to assistant-chosen names/branding; "WorldLingo" was selected by the assistant and accepted.

## Visual design & UX direction

- Good/clean interface emphasized; friendly green success banners after translations.
- Logo: native 3D-style translator/language icon with depth, highlights, shadows, and hover movement.
- Pages: Translate, History, Help (guide, FAQs, contact card), How It Works (plain-language explanation of voice pipeline, translation engine, database).
- Voice input shows live transcription; graceful fallback notice in browsers without Web Speech API (Chrome/Edge supported).
- History entries deletable; persisted across reloads.
- Browser title and all visible branding updated to WorldLingo.

## Decisions, constraints & rationale

- Supabase backend stores all translations; history is durable.
- **No auth (reverted per explicit user request):** the previously added sign-in/sign-up requirement and per-user history isolation were removed. The app opens directly to the translator; no account screen or account controls remain.
- Database access is public/shared again: all users see and can delete the same translation history (the owner-scoped policies were rolled back).
- User asked to keep everything else unchanged: WorldLingo branding, 3D logo, footer greeting, translator, and pages were preserved through the revert.
- Voice input relies on browser's built-in speech recognition (Web Speech API); typing remains a universal fallback.
- Translation handled via external translation API behind a translation service module; language catalog of 90+ languages kept as app data.
- Type check and production build pass after the revert.

## Open questions & assumptions

- History is currently shared across all users; whether the user may later want privacy again is unknown — don't re-add auth without being asked.
- Which translation API provider is used and its quota/pricing is not yet pinned down.
- Target audience languages and localization of UI (beyond thank-you note) not yet specified.