import {
  Database,
  Globe2,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  Type,
  Wifi,
} from 'lucide-react';

const PIPELINE = [
  {
    icon: Type,
    title: '1. You type or speak',
    text: 'Text is typed into the editor, or your voice is captured by the browser speech recognizer and turned into words in real time.',
  },
  {
    icon: Globe2,
    title: '2. Languages are chosen',
    text: 'Pick a target language from 100+ options. Leave the source on "Detect" and the service identifies the language for you.',
  },
  {
    icon: Sparkles,
    title: '3. The engine translates',
    text: 'Your text is sent over an encrypted connection to a translation engine that returns a natural, context-aware result.',
  },
  {
    icon: Database,
    title: '4. It is saved & greeted',
    text: 'The result is stored in a secure Supabase database, appears in your History, and a friendly thank-you greets you.',
  },
];

const STACK = [
  {
    icon: Layers,
    title: 'React + Vite + TypeScript',
    text: 'The interface is built with React and typed with TypeScript, bundled by Vite for fast loading on any device.',
  },
  {
    icon: Mic,
    title: 'Web Speech API',
    text: 'Voice input uses the speech recognition built into modern browsers, so no extra microphone app is needed.',
  },
  {
    icon: Wifi,
    title: 'Translation service',
    text: 'Translations come from Google\'s public translate endpoint — the same engine that powers translate.google.com.',
  },
  {
    icon: Database,
    title: 'Supabase database',
    text: 'A PostgreSQL database hosted by Supabase keeps your translation history safe with row-level security.',
  },
  {
    icon: ShieldCheck,
    title: 'Row-level security',
    text: 'Every table is locked behind database-level policies, so only this app can read and write its own rows.',
  },
  {
    icon: Sparkles,
    title: 'Responsive design',
    text: 'A custom design system with a green/amber palette, Sora & Inter fonts, and layouts that adapt from phone to desktop.',
  },
];

export function About() {
  return (
    <section className="page" aria-label="How this app is built">
      <h2 className="page-title">How LinguaLink is built</h2>
      <p className="page-sub">
        A transparent look at what happens between the moment you speak and the moment you read the
        translation.
      </p>

      <div className="info-grid">
        {PIPELINE.map((step) => (
          <div className="info-card" key={step.title}>
            <div className="info-icon">
              <step.icon size={20} />
            </div>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="stack" style={{ marginTop: 32 }}>
        <h2 className="page-title" style={{ fontSize: '1.3rem' }}>
          Under the hood
        </h2>
        {STACK.map((s) => (
          <div className="faq-item" key={s.title}>
            <h3>
              <s.icon size={17} /> {s.title}
            </h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
