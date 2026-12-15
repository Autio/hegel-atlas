import React, { useState } from 'react';
import { BookOpen, Columns2, Database, Send, Sparkles } from 'lucide-react';
import { WORKS } from '../data/corpus';
import { answerHegelQuestion, type AskResult } from '../engines/askEngine';
import { searchFullCorpus, type FullCorpusSearchHit } from '../engines/fullCorpusEngine';
import { useAtlas } from '../context/AtlasContext';

interface EnhancedAskResult extends AskResult {
  fullCorpusHits: FullCorpusSearchHit[];
  aiSource: 'local' | 'edge-free' | 'byok';
  aiNote?: string;
}

export const AskView: React.FC = () => {
  const { uiLang, openPassage, openInSplitPane, openFullVolumePage, t } = useAtlas();
  const [question, setQuestion] = useState('');
  const [mode, setMode] = useState<'auskunft' | 'eroerterung'>('eroerterung');
  const [workScope, setWorkScope] = useState<string[]>([]);
  const [includeFullCorpus, setIncludeFullCorpus] = useState(true);
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState<EnhancedAskResult[]>(() => [
    {
      ...answerHegelQuestion('Was bedeutet Aufhebung bei Hegel?', 'eroerterung', 'de'),
      fullCorpusHits: [],
      aiSource: 'local',
    },
  ]);

  const activeResult = history[0];

  const extractSearchKeyword = (q: string): string => {
    const stop = new Set([
      'what', 'does', 'hegel', 'mean', 'about', 'with', 'from', 'that', 'this', 'difference', 'between',
      'was', 'bedeutet', 'hegels', 'wie', 'warum', 'worin', 'unterscheidet', 'sich', 'bei', 'über', 'der', 'die', 'das',
    ]);
    const words = q
      .replace(/[^\p{L}\s-]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stop.has(w.toLowerCase()));
    return words.sort((a, b) => b.length - a.length)[0] ?? '';
  };

  const runAsk = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setLoading(true);
    setQuestion('');

    // 1. Always run instant local passage-grounded retrieval first
    const base = answerHegelQuestion(trimmed, mode, uiLang, workScope);

    // 2. Also retrieve verbatim hits from the 1.93M-word full corpus if enabled
    let fullCorpusHits: FullCorpusSearchHit[] = [];
    if (includeFullCorpus) {
      const kw = extractSearchKeyword(trimmed);
      if (kw.length >= 3) {
        try {
          const fc = await searchFullCorpus(kw, { maxHits: 4 });
          fullCorpusHits = fc.hits;
        } catch {}
      }
    }

    // 3. Try free-tier budget-capped Edge AI (/api/ask) when deployed on Cloudflare Workers
    let finalAnswer = base.answerMarkdown;
    let aiSource: EnhancedAskResult['aiSource'] = 'local';
    let aiNote: string | undefined;

    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      try {
        const passagesPayload = [
          ...base.citations.map((c) => ({
            index: c.index,
            citation: `${c.workSiglum} · ${c.passage.ref.gw}`,
            text: c.excerpt,
          })),
          ...fullCorpusHits.slice(0, 2).map((h, i) => ({
            index: base.citations.length + i + 1,
            citation: `${h.siglum} p. ${h.page}`,
            text: h.paragraph,
          })),
        ];

        const res = await fetch('/api/ask', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            question: trimmed,
            lang: uiLang,
            mode,
            passages: passagesPayload,
          }),
        });

        if (res.ok) {
          const data = (await res.json()) as { answer?: string };
          if (data.answer) {
            finalAnswer = data.answer;
            aiSource = 'edge-free';
          }
        } else if (res.status === 429) {
          aiNote = t(
            'Tagesbudget der freien KI erreicht — lokale Korpus-Synthese aktiv.',
            'Daily free AI pool reached — using instant local corpus synthesis.'
          );
        }
      } catch {}
    }

    setHistory((prev) => [
      { ...base, answerMarkdown: finalAnswer, fullCorpusHits, aiSource, aiNote },
      ...prev,
    ]);
    setLoading(false);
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
          'How does Lordship & Bondage work?',
          'Difference between Sittlichkeit and Moralität?',
          'Why does pure Being pass into Nothing?',
          'What is the Cunning of Reason?',
        ];

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1rem 1.3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{t('Fragen', 'Ask')}</h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {t(
                'Stellengestützt über 1,93 Mio. Wörter · 100 % kostenlos ohne Anmeldung.',
                'Passage-grounded across 1.93M words · 100% free, no account required.'
              )}
            </p>
          </div>
          <button
            type="button"
            className={`btn btn-sm${includeFullCorpus ? ' active-pill' : ''}`}
            onClick={() => setIncludeFullCorpus((v) => !v)}
          >
            <Database size={13} />
            {t('Volltext (1,93M) einbeziehen', 'Include 1.93M Full Corpus')}
          </button>
        </div>

        {/* Work Scope Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.8rem', alignItems: 'center' }}>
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
              void runAsk(question);
            }}
          >
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                type="button"
                className={`btn btn-sm${mode === 'auskunft' ? ' active-pill' : ''}`}
                onClick={() => setMode('auskunft')}
              >
                {t('Auskunft', 'Brief')}
              </button>
              <button
                type="button"
                className={`btn btn-sm${mode === 'eroerterung' ? ' active-pill' : ''}`}
                onClick={() => setMode('eroerterung')}
              >
                {t('Erörterung', 'In-Depth')}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={t('Frage an Hegels Werk stellen…', 'Ask a question about Hegel…')}
                style={{
                  flex: 1,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.94rem',
                }}
              />
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <Send size={15} />
                {loading ? '…' : t('Fragen', 'Ask')}
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {starterQuestions.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  className="chip-btn"
                  style={{ fontSize: '0.77rem' }}
                  onClick={() => void runAsk(sq)}
                >
                  {sq}
                </button>
              ))}
            </div>
          </form>

          {activeResult && (
            <article className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.18rem', margin: 0 }}>{activeResult.question}</h2>
                <span className="cite-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Sparkles size={11} />
                  {activeResult.aiSource === 'edge-free'
                    ? 'Free Edge AI'
                    : t('Lokal · Quellengestützt', 'Local · Grounded')}
                </span>
              </div>

              {activeResult.aiNote && (
                <div className="omnibox-item-sub">{activeResult.aiNote}</div>
              )}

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

        {/* Right: "Die Stellen" Verbatim Primary Passages (Curated + Full 1.93M Corpus) */}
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

          {activeResult?.fullCorpusHits && activeResult.fullCorpusHits.length > 0 && (
            <>
              <div className="division-label" style={{ marginTop: '0.4rem' }}>
                {t('Weitere Volltext-Belege (1,93M Korpus)', 'Full-Corpus Matches (1.93M Words)')}
              </div>
              {activeResult.fullCorpusHits.map((h, i) => (
                <div
                  key={`${h.volumeId}-${h.page}-${i}`}
                  style={{
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.7rem 0.8rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                    <span className="work-siglum">
                      {h.siglum} · S. {h.page}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openFullVolumePage(h.volumeId, h.page, h.kwicMatch)}
                    >
                      {t('Auf Seite lesen ›', 'Read page ›')}
                    </button>
                  </div>
                  <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {h.kwicLeft}
                    <strong style={{ color: 'var(--ink-primary)' }}>{h.kwicMatch}</strong>
                    {h.kwicRight}
                  </p>
                </div>
              ))}
            </>
          )}
        </aside>
      </div>
    </main>
  );
};
