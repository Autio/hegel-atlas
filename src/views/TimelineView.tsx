import React, { useState } from 'react';
import { BookOpen, Clock, Library, MapPin, Users } from 'lucide-react';
import { HEGEL_TIMELINE } from '../data/timeline';
import { LEXICON_BY_ID } from '../data/lexicon';
import { useAtlas } from '../context/AtlasContext';

export const TimelineView: React.FC = () => {
  const { openPassage, navigate, t } = useAtlas();
  const [activeId, setActiveId] = useState<string>('jena');

  const active = HEGEL_TIMELINE.find((s) => s.id === activeId) ?? HEGEL_TIMELINE[2];

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.15rem 1.4rem' }}>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>
          <Clock size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
          {t('Werk- & Lebenszeitleiste (1770–1831)', 'Intellectual Life & Works Timeline (1770–1831)')}
        </h1>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
          {t(
            'Verfolgen Sie Hegels philosophische Entwicklung von Stuttgart und dem Tübinger Stift über Jena, Nürnberg und Heidelberg bis nach Berlin.',
            'Trace Hegel’s philosophical evolution from Stuttgart and the Tübingen Seminary through Jena, Nuremberg, and Heidelberg to Berlin.'
          )}
        </p>

        {/* Horizontal Interactive Station Rail */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(9.5rem, 1fr))',
            gap: '0.55rem',
            marginTop: '1.1rem',
          }}
        >
          {HEGEL_TIMELINE.map((st, idx) => {
            const isSelected = st.id === active.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveId(st.id)}
                style={{
                  textAlign: 'start',
                  padding: '0.7rem 0.8rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${isSelected ? 'var(--accent-gold)' : 'var(--border-subtle)'}`,
                  background: isSelected ? 'var(--accent-gold-soft)' : 'var(--bg-panel)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.18rem',
                  transition: 'border-color 0.15s ease, transform 0.12s ease',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                  0{idx + 1} · {st.years}
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
                  {st.city}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
                  {t(st.phaseDe, st.phaseEn)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Station Detail Card */}
      <article className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
              <MapPin size={14} />
              <span>{active.city} · {active.years}</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', margin: '0.35rem 0 0.25rem' }}>
              {t(active.headlineDe, active.headlineEn)}
            </h2>
            <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              {t(active.phaseDe, active.phaseEn)}
            </div>
          </div>

          {active.mottoDe && (
            <div
              style={{
                background: 'var(--bg-panel)',
                borderInlineStart: '3px solid var(--accent-gold)',
                padding: '0.55rem 0.85rem',
                borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                fontFamily: 'var(--font-reading)',
                fontStyle: 'italic',
                fontSize: '0.92rem',
                maxWidth: '24rem',
              }}
            >
              {active.mottoDe}
            </div>
          )}
        </div>

        <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '1.04rem', lineHeight: 1.72, maxWidth: '68ch' }}>
          {t(active.summaryDe, active.summaryEn)}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(17rem, 1fr))', gap: '1rem' }}>
          {/* Works written here */}
          <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.95rem' }}>
            <div className="division-label" style={{ marginBottom: '0.55rem' }}>
              {t('Entstandene Schlüsseltexte', 'Key Passages from This Period')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {active.works.map((w) => (
                <button
                  key={`${w.siglum}-${w.passageId}`}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.passageId)}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <div>
                    <span className="work-siglum" style={{ marginInlineEnd: '0.45rem' }}>
                      {w.siglum}
                    </span>
                    <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>{w.label}</span>
                  </div>
                  <BookOpen size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Contemporaries & Concepts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.95rem' }}>
              <div className="division-label" style={{ marginBottom: '0.45rem' }}>
                <Users size={12} style={{ verticalAlign: '-1px', marginInlineEnd: '0.3rem' }} />
                {t('Zeitgenossen & Gesprächspartner', 'Contemporaries & Interlocutors')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {active.keyFigures.map((fig) => (
                  <span key={fig} className="cite-pill">
                    {fig}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.95rem' }}>
              <div className="division-label" style={{ marginBottom: '0.45rem' }}>
                <Library size={12} style={{ verticalAlign: '-1px', marginInlineEnd: '0.3rem' }} />
                {t('Prägende Begriffe dieser Phase', 'Defining Concepts of This Phase')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {active.concepts.map((cid) => {
                  const entry = LEXICON_BY_ID[cid];
                  if (!entry) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="chip-btn"
                      onClick={() => navigate('lexicon', cid)}
                    >
                      {entry.termDe}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};
