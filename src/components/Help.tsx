import {
  BookOpen,
  Copy,
  Globe2,
  Headphones,
  Keyboard,
  Languages,
  LifeBuoy,
  Mail,
  Mic,
  Moon,
  ShieldCheck,
  Volume2,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Keyboard,
    title: 'Type anything',
    text: 'Type or paste up to 5,000 characters and translate between 100+ languages in one tap.',
  },
  {
    icon: Mic,
    title: 'Speak naturally',
    text: 'Tap the microphone and talk. Your words are typed out live, then translated — hands-free.',
  },
  {
    icon: Globe2,
    title: '100+ languages',
    text: 'From Arabic to Zulu, including right-to-left scripts, regional variants, and auto-detection.',
  },
  {
    icon: Volume2,
    title: 'Hear it out loud',
    text: 'Every translation can be read aloud with clear, natural pronunciation for language learning.',
  },
  {
    icon: Copy,
    title: 'Copy, save, keep',
    text: 'Copy results to your clipboard, download them as a text file, or revisit them any time in History.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & private',
    text: 'Translations are processed over an encrypted connection and only saved to your own history.',
  },
];

const FAQS = [
  {
    icon: Mic,
    q: 'How do I translate my voice?',
    a: "Go to the Translate page and tap the round microphone button. The first time, your browser will ask for permission — choose Allow. Speak clearly and your words appear in the left box. Then press Translate Now.",
  },
  {
    icon: Languages,
    q: 'How many languages are supported?',
    a: 'More than 100 languages from every region of the world. You can also leave the "From" language on Detect and the app will figure it out automatically.',
  },
  {
    icon: Headphones,
    q: 'Can I listen to a translation?',
    a: 'Yes. After translating, press the Listen button under the result to hear it spoken aloud — great for learning pronunciation or helping someone who prefers listening.',
  },
  {
    icon: Moon,
    q: 'Does it work on my phone?',
    a: 'Yes. The layout adapts to any screen size, and voice input works in mobile browsers that support it (Chrome on Android, Safari on iOS).',
  },
  {
    icon: ShieldCheck,
    q: 'Where is my data stored?',
    a: 'Each translation is saved to a secure Supabase database so your history survives reloads and device switches. You can remove any entry from the History page at any time.',
  },
  {
    icon: BookOpen,
    q: 'Why does a translation sometimes look odd?',
    a: 'Machine translation is extremely good but not perfect — idioms, jokes, and very long sentences can be tricky. Try shorter sentences or check the alternative wording for best results.',
  },
];

export function Help() {
  return (
    <section className="page" aria-label="Help">
      <h2 className="page-title">Help &amp; Support</h2>
      <p className="page-sub">Everything you need to get the most out of LinguaLink.</p>

      <div className="info-grid">
        {FEATURES.map((f) => (
          <div className="info-card" key={f.title}>
            <div className="info-icon">
              <f.icon size={20} />
            </div>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="stack" style={{ marginTop: 32 }}>
        <h2 className="page-title" style={{ fontSize: '1.3rem' }}>
          Frequently asked questions
        </h2>
        {FAQS.map((f) => (
          <div className="faq-item" key={f.q}>
            <h3>
              <f.icon size={17} /> {f.q}
            </h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <div className="support-card" style={{ marginTop: 32 }}>
        <div className="info-icon gold">
          <LifeBuoy size={20} />
        </div>
        <div>
          <h3>Still need a hand?</h3>
          <p>
            Our support team replies within one business day. Thank you for choosing LinguaLink —
            we&rsquo;re always happy to help.
          </p>
        </div>
        <a className="mail" href="mailto:support@lingualink.app">
          <Mail size={16} /> Contact support
        </a>
      </div>
    </section>
  );
}
