import { Languages } from 'lucide-react';

export type Page = 'translate' | 'history' | 'help' | 'about';

const PAGES: { id: Page; label: string }[] = [
  { id: 'translate', label: 'Translate' },
  { id: 'history', label: 'History' },
  { id: 'help', label: 'Help' },
  { id: 'about', label: 'How It Works' },
];

export function Header({
  page,
  userEmail,
  onNavigate,
  onSignOut,
}: {
  page: Page;
  userEmail: string;
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
}) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark" aria-label="WorldLingo translator">
          <Languages size={27} strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div>
          <div className="brand-name">WorldLingo</div>
          <div className="brand-tag">Text &amp; voice translation for the whole world</div>
        </div>
      </div>

      <div className="header-actions">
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
        <div className="account-controls">
          <span className="account-email" title={userEmail}>{userEmail}</span>
          <button className="sign-out" onClick={onSignOut}>Sign out</button>
        </div>
      </div>
    </header>
  );
}
