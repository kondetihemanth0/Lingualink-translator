import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Translator } from './components/Translator';
import { History } from './components/History';
import { Help } from './components/Help';
import { About } from './components/About';
import { fetchHistory } from './lib/supabase';
import type { TranslationRow } from './lib/supabase';
import type { Page } from './components/Header';

function currentPage(): Page {
  const hash = window.location.hash.replace('#', '');
  const valid: Page[] = ['translate', 'history', 'help', 'about'];
  return (valid as string[]).includes(hash) ? (hash as Page) : 'translate';
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>WorldLingo</strong> — Thank you for translating with us. Every language deserves a voice.
      </p>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(currentPage);
  const [items, setItems] = useState<TranslationRow[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => setPage(currentPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (page !== 'history') return;
    let cancelled = false;
    setLoadingHistory(true);
    fetchHistory()
      .then((rows) => {
        if (!cancelled) setItems(rows);
      })
      .catch(() => {
        if (!cancelled) setToast('Could not load history. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setLoadingHistory(false);
      });
    return () => {
      cancelled = true;
    };
  }, [page]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((next: Page) => {
    window.location.hash = next;
    setPage(next);
  }, []);

  return (
    <div className="app-shell">
      <Header page={page} onNavigate={navigate} />

      {page === 'translate' && (
        <main>
          <section className="hero">
            <h1>
              Translate <em>text &amp; voice</em> into 100+ languages
            </h1>
            <p>
              Type it or say it — WorldLingo translates it instantly, reads it aloud, and keeps it
              safe in your history.
            </p>
          </section>
          <Translator onTranslated={(row) => setItems((prev) => [row, ...prev])} />
        </main>
      )}

      {page === 'history' && (
        <main>
          {loadingHistory ? (
            <p className="page-sub" style={{ marginTop: 32 }}>
              Loading your history…
            </p>
          ) : (
            <History
              items={items}
              onDeleted={(id) => setItems((prev) => prev.filter((r) => r.id !== id))}
            />
          )}
        </main>
      )}

      {page === 'help' && (
        <main>
          <Help />
        </main>
      )}

      {page === 'about' && (
        <main>
          <About />
        </main>
      )}

      <Footer />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
