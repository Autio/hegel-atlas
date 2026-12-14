import React, { useState } from 'react';
import { BookOpen, Columns2, MessageSquareText, Send } from 'lucide-react';
import { WORKS } from '../data/corpus';
import { answerHegelQuestion, type AskResult } from '../engines/askEngine';
import { useAtlas } from '../context/AtlasContext';

export const AskView: React.FC = () => {
  const { uiLang, openPassage, openInSplitPane, t } = useAtlas();
  const [question, setQuestion] = useState('');
  const [mode, setMode] = useState<'auskunft' | 'eroerterung'>('eroerterung');
  const [workScope, setWorkScope] = useState<string[]>([]);
  const [history, setHistory] = useState<AskResult[]>(() => [
    answerHegelQuestion(
      'Was bedeutet Aufhebung bei Hegel?',
      'eroerterung',
      'de'
    ),
  ]);
  const [activeIdx, setActiveIdx] = useState(0);

  const activeResult = history[activeIdx] ?? history[0];

  const runAsk = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const res = answerHegelQuestion(trimmed, mode, uiLang, workScope);
    setHistory((prev) => [res, ...prev]);
    setActiveIdx(0);
    setQuestion('');
  };

  const starterQuestions =
    uiLang === 'de'
      ? [
          'Was bedeutet „Was vernünftig ist, das ist wirklich“?',
          'Wie funktioniert die Dialektik von Herrschaft und Knechtschaft?',
          'Worin unterscheidet sich Sittlichkeit von Moralität?',
          'Warum schlägt reines Sein unmittelbar in Nichts um?',
          'Was meint Hegel mit der List der Vernunft?',
        ]
      : [
          'What does Hegel mean by “What is rational is actual”?',
          'How does the Master-Slave (Lordship & Bondage) dialectic work?',
          'What is the difference between Sittlichkeit and Moralität?',
          'Why does pure Being pass immediately into Nothing?',
          'What is the Cunning of Reason in World History?',
        ];

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.15rem 1.4rem' }}>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>
          <MessageSquareText size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
          {t('Fragen · Quellengestützte Auskunft & Erörterung', 'Ask · Citation-Grounded Inquiry')}
        </h1>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
          {t(
            'Jede Antwort stützt sich strikt auf die abgerufenen Primärstellen rechts („Die Stellen“) — 100 % lokal, kostenlos und ohne Anmeldung.',
            'Every answer is strictly grounded in the retrieved primary passages on the right (“The Passages”) — 100% local, open, and zero login friction.'
          )}
        </p>

        {/* Work Scope Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.85rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{t('Werk-Filter:', 'Scope:')}</span>
          {WORKS.map((w) => {
            const active = workScope.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                className={`btn btn-sm${active ? ' active-pill' : ''}`}
                onClick={() =>
                  setWorkScope((prev) =>
                    prev.includes(w.id) ? prev.filter((id) => id !== w.id) : [...prev, w.id]
                  )
                }
              >
                {w.siglum}
              </button>
            );
          })}
          {workScope.length > 0 && (
            <button type="button" className="btn btn-sm" onClick={() => setWorkScope([])}>
              {t('Alle', 'All')}
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.25fr) minmax(18rem, 1fr)', gap: '1.2rem', alignItems: 'start' }}>
        {/* Left: Question Composer + Answer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <form
            className="atlas-card"
            style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
            onSubmit={(e) => {
              e.preventDefault();
              runAsk(question);
            }}
          >
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                type="button"
                className={`btn btn-sm${mode === 'auskunft' ? ' active-pill' : ''}`}
                onClick={() => setMode('auskunft')}
              >
                {t('Auskunft (kompakt)', 'Brief (Concise)')}
              </button>
              <button
                type="button"
                className={`btn btn-sm${mode === 'eroerterung' ? ' active-pill' : ''}`}
                onClick={() => setMode('eroerterung')}
              >
                {t('Erörterung (ausführlich)', 'Discussion (In-Depth)')}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={t(
                  'Frage an Hegels Werk stellen (z. B. Warum ist der Staat Wirklichkeit der Freiheit?)…',
                  'Ask a question about Hegel’s works…'
                )}
                style={{
                  flex: 1,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.94rem',
                }}
              />
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                {t('Fragen', 'Ask')}
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {starterQuestions.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  className="chip-btn"
                  style={{ fontSize: '0.77rem' }}
                  onClick={() => runAsk(sq)}
                >
                  {sq}
                </button>
              ))}
            </div>
          </form>

          {activeResult && (
            <article className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{activeResult.question}</h2>
                <span className="cite-pill">
                  {activeResult.mode === 'eroerterung'
                    ? t('Erörterung', 'In-Depth')
                    : t('Auskunft', 'Concise')}
                </span>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-reading)',
                  fontSize: '0.98rem',
                  lineHeight: 1.7,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem',
                }}
              >
                {activeResult.answerMarkdown.split('\n\n').map((para, idx) => (
                  <p key={idx} style={{ margin: 0 }}>
                    {para.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>
            </article>
          )}
        </div>

        {/* Right: "Die Stellen" Verbatim Primary Passages */}
        <aside className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="division-label">
            {t('Die Stellen (Primärbelege)', 'The Passages (Primary Evidence)')}
          </div>

          {activeResult?.citations.map((c) => (
            <div
              key={c.passage.id}
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <span className="work-siglum">
                  [{c.index}] {c.workSiglum} · {c.passage.ref.gw}
                </span>
                <span className="omnibox-item-sub">{c.passage.ref.twa}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                {t(c.passage.titleDe, c.passage.titleEn)}
              </div>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-reading)',
                  fontSize: '0.86rem',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.55,
                }}
              >
                „{c.excerpt}“
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => openPassage(c.passage.id)}
                >
                  <BookOpen size={13} />
                  {t('Im Text lesen ›', 'Read in text ›')}
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openInSplitPane(c.passage.id)}
                >
                  <Columns2 size={13} />
                  {t('Daneben öffnen', 'Open beside')}
                </button>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
};
