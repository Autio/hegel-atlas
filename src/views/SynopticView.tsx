import React, { useMemo, useState } from 'react';
import { BookOpen, Diff, Languages } from 'lucide-react';
import { SYNOPTIC_UNITS } from '../data/synoptic';
import { AUTIO_GEMINI_UNITS } from '../data/autioGeminiTranslation';
import { useAtlas } from '../context/AtlasContext';
import { computeWordDiff } from '../engines/diffEngine';
import { toHistoricalFrakturText } from '../engines/citationEngine';

export const SynopticView: React.FC = () => {
  const {
    selectedSynopticDataset,
    setSelectedSynopticDataset,
    openPassage,
    profile,
    t,
  } = useAtlas();

  const [showDiff, setShowDiff] = useState(selectedSynopticDataset !== 'kant-hegel');
  const [textLang, setTextLang] = useState<'de' | 'en'>('de');

  const isDiffActive = showDiff && selectedSynopticDataset !== 'kant-hegel';

  const units = useMemo(
    () => SYNOPTIC_UNITS.filter((u) => u.datasetId === selectedSynopticDataset),
    [selectedSynopticDataset]
  );

  const renderColumnText = (raw: string) =>
    textLang === 'de' && profile === 'historisch' ? toHistoricalFrakturText(raw) : raw;

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.15rem 1.4rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>
              {t('Synoptik', 'Synoptic Comparator')}
            </h1>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
              {t(
                'Auflagenvergleich mit Wort-Diff.',
                'Multi-edition spreads with word-level diff.'
              )}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              type="button"
              className={`btn btn-sm${showDiff ? ' active-pill' : ''}`}
              onClick={() => setShowDiff((v) => !v)}
            >
              <Diff size={14} />
              {t('Textdifferenzen', 'Word Diff')}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setTextLang((l) => (l === 'de' ? 'en' : 'de'))}
            >
              <Languages size={14} />
              {textLang === 'de' ? 'Deutsch (Original)' : 'English (Atlas)'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
          {[
            {
              id: 'wdl-1812-1832' as const,
              de: 'Wissenschaft der Logik · 1812 vs. 1832',
              en: 'Science of Logic · 1812 vs. 1832',
            },
            {
              id: 'enz-1817-1827-1830' as const,
              de: 'Enzyklopädie · 1817 vs. 1827 vs. 1830',
              en: 'Encyclopedia · 1817 vs. 1827 vs. 1830',
            },
            {
              id: 'herrschaft-knechtschaft' as const,
              de: 'Herrschaft & Knechtschaft · PhG 1807 vs. Enz 1830',
              en: 'Lordship & Bondage · PhG 1807 vs. Enz 1830',
            },
            {
              id: 'kant-hegel' as const,
              de: 'Kant ↔ Hegel · Dialog (AA 4:421 / KrV vs. PR / Enz)',
              en: 'Kant ↔ Hegel · Dialogue (AA 4:421 / KrV vs. PR / Enz)',
            },
            {
              id: 'autio-gemini-2026' as const,
              de: 'Autio–Gemini (2026) vs. 1929 · Logik + Anmerkungen',
              en: 'Autio–Gemini (2026) vs. 1929 · Logic + Translator Notes',
            },
          ].map((ds) => (
            <button
              key={ds.id}
              type="button"
              className={`btn${selectedSynopticDataset === ds.id ? ' active-pill' : ''}`}
              onClick={() => setSelectedSynopticDataset(ds.id)}
            >
              {t(ds.de, ds.en)}
            </button>
          ))}
        </div>
      </div>

      {selectedSynopticDataset === 'autio-gemini-2026' ? (
        AUTIO_GEMINI_UNITS.map((unit) => (
          <article key={unit.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{unit.sectionLabel}</h2>
              <span className="omnibox-item-sub">{unit.ref}</span>
            </div>

            <div className="open-book-spread">
              <div className="open-book-page accent-terracotta">
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.5rem' }}>
                  Original German (1812 / 1832)
                </div>
                <p lang="de" style={{ fontFamily: 'var(--font-reading)', fontSize: 'var(--reading-size)', lineHeight: 'var(--reading-leading)', margin: 0 }}>
                  {profile === 'historisch' ? toHistoricalFrakturText(unit.germanOriginal) : unit.germanOriginal}
                </p>
              </div>

              <div className="open-book-page accent-prussian">
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.5rem' }}>
                  Johnston &amp; Struthers (1929)
                </div>
                <p lang="en" style={{ fontFamily: 'var(--font-reading)', fontSize: 'var(--reading-size)', lineHeight: 'var(--reading-leading)', margin: 0 }}>
                  {unit.translation1929}
                </p>
              </div>

              <div className="open-book-page accent-gold">
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>
                  Autio–Gemini Translation (2026)
                </div>
                <p lang="en" style={{ fontFamily: 'var(--font-reading)', fontSize: 'var(--reading-size)', lineHeight: 'var(--reading-leading)', margin: 0 }}>
                  {unit.translation2026}
                </p>
              </div>
            </div>

            {/* Scholarly Translator Annotations */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))', gap: '0.65rem' }}>
              {unit.annotations.map((ann) => (
                <div
                  key={ann.id}
                  style={{
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--border-subtle)',
                    borderInlineStart: '3px solid var(--accent-gold)',
                    borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                    padding: '0.7rem 0.9rem',
                    fontSize: '0.84rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                    <span className="work-siglum">{ann.marker}</span>
                    <strong>{ann.germanTerm}</strong>
                    <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>→ {ann.rendering2026}</span>
                  </div>
                  <div className="omnibox-item-sub" style={{ marginBottom: '0.3rem' }}>
                    1929: {ann.rendering1929} · {ann.otherRenderings}
                  </div>
                  <p style={{ margin: 0, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{ann.rationale}</p>
                </div>
              ))}
            </div>
          </article>
        ))
      ) : (
        units.map((unit) => {
        const pairDiff =
          isDiffActive && unit.columns.length >= 2
            ? computeWordDiff(
                renderColumnText(
                  textLang === 'de' ? unit.columns[0].textDe : unit.columns[0].textEn
                ),
                renderColumnText(
                  textLang === 'de'
                    ? unit.columns[unit.columns.length - 1].textDe
                    : unit.columns[unit.columns.length - 1].textEn
                )
              )
            : null;

        return (
          <article key={unit.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <h2 style={{ fontSize: '1.22rem', margin: 0 }}>{t(unit.titleDe, unit.titleEn)}</h2>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => openPassage(unit.linkedPassageId)}
              >
                <BookOpen size={14} />
                {t('Im Textleser öffnen', 'Open in Reader')}
              </button>
            </div>

            <div className="open-book-spread">
              {unit.columns.map((col, colIdx) => {
                const isFirst = colIdx === 0;
                const isLast = colIdx === unit.columns.length - 1;
                const rawText = renderColumnText(textLang === 'de' ? col.textDe : col.textEn);

                return (
                  <div key={`${unit.id}-${col.year}`} className={`open-book-page accent-${col.accent}`}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '0.75rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                          {col.editionLabel} · {col.year}
                        </div>
                        <div className="omnibox-item-sub">{col.ref}</div>
                      </div>
                      {col.layerNote && <span className="cite-pill">{col.layerNote}</span>}
                    </div>

                    <p
                      lang={textLang}
                      style={{
                        fontFamily: 'var(--font-reading)',
                        fontSize: 'var(--reading-size)',
                        lineHeight: 'var(--reading-leading)',
                        margin: 0,
                      }}
                    >
                      {pairDiff && isFirst
                        ? pairDiff.left.map((tok, i) => (
                            <span
                              key={i}
                              className={tok.kind === 'removed' ? 'diff-removed' : undefined}
                            >
                              {tok.text}
                            </span>
                          ))
                        : pairDiff && isLast
                          ? pairDiff.right.map((tok, i) => (
                              <span
                                key={i}
                                className={tok.kind === 'added' ? 'diff-added' : undefined}
                              >
                                {tok.text}
                              </span>
                            ))
                          : rawText}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.75rem 1rem',
                fontSize: '0.88rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <strong style={{ color: 'var(--ink-primary)' }}>
                {t('Editionsbefund: ', 'Editorial Note: ')}
              </strong>
              {t(unit.commentaryDe, unit.commentaryEn)}
            </div>
          </article>
        );
      })
      )}
    </main>
  );
};
