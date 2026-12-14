import React, { useMemo, useState } from 'react';
import { BookOpen, Columns2, Diff, Languages } from 'lucide-react';
import { SYNOPTIC_UNITS } from '../data/synoptic';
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
            <h1 style={{ fontSize: '1.55rem', marginBottom: '0.25rem' }}>
              <Columns2 size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
              {t('Synoptischer Editionsvergleich', 'Synoptic Multi-Edition Comparator')}
            </h1>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
              {t(
                'Offene Doppelseite für Hegels mehrfach überarbeitete Hauptwerke — mit automatischer Wort-Differenzmarkierung.',
                'Open-book spread comparing Hegel’s major revised editions side-by-side with live word-level diff highlighting.'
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

      {units.map((unit) => {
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
      })}
    </main>
  );
};
