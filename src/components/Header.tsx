import { useState } from 'react';

export type Page = 'translate' | 'history' | 'help' | 'about';

const PAGES: { id: Page; label: string }[] = [
  { id: 'translate', label: 'Translate' },
  { id: 'history', label: 'History' },
  { id: 'help', label: 'Help' },
  { id: 'about', label: 'How It Works' },
];

export function Header({
  page,
  onNavigate,
}: {
  page: Page;
  onNavigate: (page: Page) => void;
}) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">
          {logoFailed ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 8 6 6" />
              <path d="m4 14 6-6 2-3" />
              <path d="M2 5h12" />
              <path d="M7 2h1" />
              <path d="m22 22-5-10-5 10" />
              <path d="M14 18h6" />
            </svg>
          ) : (
            <img
              src="https://www.gstatic.com/images/branding/product/1x/translate_2020q4_24dp.png"
              alt=""
              width="24"
              height="24"
              onError={() => setLogoFailed(true)}
            />
          )}
        </div>
        <div>
          <div className="brand-name">LinguaLink</div>
          <div className="brand-tag">Text &amp; voice translation for the whole world</div>
        </div>
      </div>

      <nav className="nav" aria-label="Main navigation">
        {PAGES.map((p) => (
          <button
            key={p.id}
            className={page === p.id ? 'active' : ''}
            onClick={() => onNavigate(p.id)}
          >
            {p.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
