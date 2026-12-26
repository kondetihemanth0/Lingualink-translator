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
  onNavigate,
}: {
  page: Page;
  onNavigate: (page: Page) => void;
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
