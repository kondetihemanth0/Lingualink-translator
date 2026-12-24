The project live link - https://general-inquiry-s7m7.bolt.host/
LinguaLink — Voice & Text Translator
LinguaLink is a responsive web-based translation application that lets users translate typed text or speech between 95 configured languages. It includes automatic source-language detection, browser-based voice input, spoken translations, copy/download actions, and a Supabase-backed translation history.
<p align="center">
  <a href="https://general-inquiry-s7m7.bolt.host/">Live Demo</a> ·
  <a href="https://github.com/kondetihemanth0/Lingualink-translator">GitHub Repository</a>
</p>Features
- Text translation: Enter or paste up to 5,000 characters.
- 95 language options: Select source and target languages, including regional variants and native-language labels.
- Automatic language detection: Let the translation service identify the source language.
- Voice input: Use the browser's Web Speech API to dictate text (browser and language support vary).
- Text-to-speech: Listen to the translated result using the browser's Speech Synthesis API.
- Translation history: Save translations to Supabase and view the latest 50 records.
- History management: Delete individual history entries.
- Copy and download: Copy translated text or save it as a .txt file.
- Responsive interface: Dedicated Translate, History, Help, and How It Works views.
- Input feedback: Character counter, loading state, error messages, and a completion message.
Tech Stack
Area	Technologies
Frontend	React 18, TypeScript
Build tool	Vite 5
Styling	CSS, Google Fonts (Sora and Inter)
Icons	Lucide React
Translation	Google Translate public translate.googleapis.com endpoint (client=gtx)
Voice input	Browser Web Speech API (SpeechRecognition / webkitSpeechRecognition)
Spoken output	Browser Speech Synthesis API
Database	Supabase (PostgreSQL, @supabase/supabase-js)
AI/LLM note: The current implementation uses a public Google translation endpoint. It does not integrate a separate generative-AI/LLM API.

Getting Started
Prerequisites
- Node.js 18 or later (Node.js 20 LTS is recommended)
- npm
- A Supabase project (needed for persistent translation history)
1. Clone the repository
git clone https://github.com/kondetihemanth0/Lingualink-translator.git
cd Lingualink-translator
2. Install dependencies
npm install
3. Configure environment variables
Create a .env file in the project root:
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
Use the Project URL and anon/public key from your Supabase project settings. Do not put a Supabase service_role key or any other privileged secret in a frontend environment variable. Vite exposes variables prefixed with VITE_ to the browser bundle.
4. Set up the database
In the Supabase SQL Editor, run the migration in:
supabase/migrations/20261224110848_create_translations_table.sql
This creates the translations table and its row-level security policies.

Important current limitation: The supplied migration intentionally grants anonymous visitors permission to read, insert, and delete translation rows, and the app has no user sign-in. Consequently, history is shared across visitors rather than private per user. Do not use this configuration for sensitive or personal text. Before a public production launch, add authentication and user-scoped RLS policies (or redesign history as local/private storage).
5. Start the development server
npm run dev
Open the local URL printed by Vite (usually http://localhost:5173).
6. Create a production build
npm run build
Preview the production build locally with:
npm run preview
Project Structure
Lingualink-translator/
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Header.tsx
│   │   ├── Help.tsx
│   │   ├── History.tsx
│   │   ├── ThankYouBanner.tsx
│   │   └── Translator.tsx
│   ├── hooks/
│   │   └── useSpeechRecognition.ts
│   ├── lib/
│   │   ├── languages.ts
│   │   ├── supabase.ts
│   │   └── translate.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── supabase/
│   └── migrations/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
How It Works
1. The user enters text or dictates it through the browser's speech-recognition interface.
2. The user chooses a target language and optionally chooses a source language; source detection is available by default.
3. src/lib/translate.ts sends the text to the Google Translate public endpoint and combines the returned translation segments.
4. The translated text is displayed. The user can listen to it, copy it, or download it.
5. The app attempts to save the source text, translated text, language codes, and input mode to Supabase. If saving fails, the translation result remains available, but it will not appear in persistent history.
6. The History view retrieves up to 50 recent rows from Supabase.
Browser Compatibility
- Voice input depends on browser support for SpeechRecognition or webkitSpeechRecognition. Chrome and Edge are recommended; availability differs by browser, operating system, and language.
- Spoken output depends on the browser and operating system's speech-synthesis voices.
- Microphone access generally requires HTTPS or localhost and the user's permission.
- Translation requires an internet connection and availability of the public translation endpoint.
Known Limitations & Future Improvements
- Add authentication and private, user-scoped translation history.
- Replace the unofficial/public translation endpoint with a supported translation API or a backend proxy with documented limits and error handling.
- Add automated tests for translation parsing, language selection, history operations, and speech interactions.
- Improve language-aware speech recognition instead of defaulting the microphone language to English while source detection is selected.
- Add accessibility and end-to-end testing across browsers and mobile devices.
- Add request throttling, stronger input/privacy controls, and production monitoring.
Privacy & Security
Text submitted for translation is sent to the configured external translation endpoint. If Supabase is configured, the application also stores source and translated text in the database. The current no-authentication database policies make those records readable and deletable by anonymous visitors. Avoid entering confidential, medical, financial, or otherwise sensitive information.

Never commit your local .env file. Keep only placeholder values in .env.example.
Author
K. Hemanth
GitHub: @kondetihemanth0
