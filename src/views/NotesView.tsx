import React from 'react';
import { Bookmark, BookMarked, BookOpen, Download, Highlighter, StickyNote, Trash2 } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';

export const NotesView: React.FC = () => {
  const {
    notes,
    removeNote,
    highlights,
    removeHighlight,
    bookmarks,
    toggleBookmark,
    openPassage,
    showToast,
    t,
  } = useAtlas();

  const exportMarkdown = () => {
    const lines: string[] = [
      '# Hegel Atlas — Exportierte Notizen & Markierungen',
      '',
      '## Notizen',
      ...notes.map(
        (n) =>
          `- **${n.citation}**${n.quote ? `\n  > „${n.quote}“` : ''}\n  ${n.body}`
      ),
      '',
      '## Markierungen',
      ...highlights.map((h) => `- **${h.citation}** [${h.color}]: „${h.text}“`),
      '',
      '## Lesezeichen',
      ...bookmarks.map((b) => `- **${b.citation}** — ${b.title}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hegel-atlas-notizen.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('Markdown exportiert', 'Markdown exported'));
  };

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.15rem 1.4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <h1 style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>
            <BookMarked size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
            {t('Notizen, Markierungen & Lesezeichen', 'Notes, Highlights & Bookmarks')}
          </h1>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
            {t(
              'Lokal in Ihrem Browser gespeichert — ohne Konto, jederzeit als Markdown exportierbar.',
              'Stored locally in your browser — no account required, exportable to Markdown anytime.'
            )}
          </p>
        </div>

        <button type="button" className="btn btn-primary btn-sm" onClick={exportMarkdown}>
          <Download size={14} />
          {t('Als Markdown exportieren', 'Export Markdown')}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(20rem, 1fr))', gap: '1.1rem', alignItems: 'start' }}>
        {/* Notes */}
        <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>
            <StickyNote size={16} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} />
            {t('Randnotizen', 'Margin Notes')} ({notes.length})
          </h2>
          {notes.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              {t(
                'Noch keine Notizen. Klicken Sie im Textleser auf einen Satz, um eine Randnotiz anzulegen.',
                'No notes yet. Click any sentence in the Text Reader to attach a margin note.'
              )}
            </p>
          ) : (
            notes.map((n) => (
              <div
                key={n.id}
                style={{
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="work-siglum">{n.citation}</span>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => removeNote(n.id)}
                    aria-label={t('Notiz löschen', 'Delete note')}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                {n.quote && (
                  <blockquote style={{ margin: 0, paddingInlineStart: '0.5rem', borderInlineStart: '2px solid var(--accent-gold)', fontSize: '0.82rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                    „{n.quote}“
                  </blockquote>
                )}
                <p style={{ margin: 0, fontSize: '0.88rem' }}>{n.body}</p>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: '0.2rem' }}
                  onClick={() => openPassage(n.passageId)}
                >
                  <BookOpen size={13} />
                  {t('Zur Stelle', 'Open passage')}
                </button>
              </div>
            ))
          )}
        </section>

        {/* Highlights */}
        <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>
            <Highlighter size={16} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} />
            {t('Markierungen', 'Highlights')} ({highlights.length})
          </h2>
          {highlights.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              {t(
                'Noch keine Markierungen. Wählen Sie im Textleser einen Satz und eine Farbe.',
                'No highlights yet. Select a sentence in the Reader and pick a highlight color.'
              )}
            </p>
          ) : (
            highlights.map((h) => (
              <div
                key={h.id}
                style={{
                  background: `var(--hl-${h.color})`,
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="work-siglum">{h.citation}</span>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => removeHighlight(h.id)}
                    aria-label={t('Markierung entfernen', 'Remove highlight')}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '0.88rem' }}>
                  „{h.text}“
                </p>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => openPassage(h.passageId)}
                >
                  <BookOpen size={13} />
                  {t('Zur Stelle', 'Open passage')}
                </button>
              </div>
            ))
          )}
        </section>

        {/* Bookmarks */}
        <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>
            <Bookmark size={16} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} />
            {t('Lesezeichen', 'Bookmarks')} ({bookmarks.length})
          </h2>
          {bookmarks.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              {t(
                'Noch keine Lesezeichen gesetzt.',
                'No bookmarks saved yet.'
              )}
            </p>
          ) : (
            bookmarks.map((b) => (
              <div
                key={b.passageId}
                style={{
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', textAlign: 'start', padding: 0 }}
                  onClick={() => openPassage(b.passageId)}
                >
                  <div className="work-siglum" style={{ display: 'inline-block', marginBottom: '0.2rem' }}>
                    {b.citation}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{b.title}</div>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => toggleBookmark(b)}
                  aria-label={t('Lesezeichen entfernen', 'Remove bookmark')}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
};
