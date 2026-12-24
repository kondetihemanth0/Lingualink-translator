import { useState } from 'react';
import { ArrowRightLeft, Trash2 } from 'lucide-react';
import { languageName } from '../lib/languages';
import type { TranslationRow } from '../lib/supabase';
import { deleteTranslation } from '../lib/supabase';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function History({
  items,
  onDeleted,
}: {
  items: TranslationRow[];
  onDeleted: (id: string) => void;
}) {
  const [removing, setRemoving] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setRemoving(id);
    try {
      await deleteTranslation(id);
      onDeleted(id);
    } catch {
      // Row stays visible if the delete failed.
    } finally {
      setRemoving(null);
    }
  };

  return (
    <section className="page" aria-label="Translation history">
      <h2 className="page-title">Your translations</h2>
      <p className="page-sub">
        Every translation you make is saved here automatically, newest first.
      </p>

      <div className="history-card">
        <div className="history-head">
          <h2>History ({items.length})</h2>
        </div>

        {items.length === 0 ? (
          <p className="history-empty">
            Nothing here yet. Translate some text or speech and it will appear in this list.
          </p>
        ) : (
          <ul className="history-list">
            {items.map((item) => (
              <li className="history-item" key={item.id}>
                <span className="history-lang">
                  {languageName(item.source_language)} <ArrowRightLeft size={11} />{' '}
                  {languageName(item.target_language)}
                </span>
                <div className="history-body">
                  <div className="history-source">{item.source_text}</div>
                  <div className="history-result">{item.translated_text}</div>
                  <div className="history-meta">
                    {formatDate(item.created_at)} · via {item.input_mode === 'voice' ? 'voice' : 'typing'}
                  </div>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => handleDelete(item.id)}
                  disabled={removing === item.id}
                  aria-label="Remove from history"
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
