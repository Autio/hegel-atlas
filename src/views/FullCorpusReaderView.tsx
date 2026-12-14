import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Columns2,
  Copy,
  Maximize2,
  Minimize2,
  PanelLeft,
  StickyNote,
} from 'lucide-react';
import {
  loadCorpusManifest,
  loadFullVolume,
  type FullCorpusManifest,
  type FullCorpusVolume,
} from '../engines/fullCorpusEngine';
import { toHistoricalFrakturText } from '../engines/citationEngine';
import { useAtlas } from '../context/AtlasContext';

interface AGTranslatedPage {
  page: number;
  title: string;
  paragraphs: Array<{ startLine: number; kind: string; en: string }>;
  annotations?: Array<{
    marker: string;
    germanTerm: string;
    rendering2026: string;
    rationale: string;
  }>;
}

interface AGVolumeBundle {
  volumeId: string;
  edition: string;
  translators: string;
  year: number;
  pages: Record<string, AGTranslatedPage>;
}

const BASE_URL = import.meta.env.BASE_URL || '/';

export const FullCorpusReaderView: React.FC = () => {
  const {
    fullVolumeId,
    fullVolumePage,
    fullVolumeHighlight,
    openFullVolumePage,
    profile,
    addNote,
    showToast,
    t,
  } = useAtlas();

  const [manifest, setManifest] = useState<FullCorpusManifest | null>(null);
  const [volume, setVolume] = useState<FullCorpusVolume | null>(null);
  const [volLangFilter, setVolLangFilter] = useState<'all' | 'de' | 'en'>('all');
  const [loading, setLoading] = useState(true);
  const [pageInput, setPageInput] = useState(String(fullVolumePage));
  const [showToc, setShowToc] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [zoomPct, setZoomPct] = useState(100);
  const [selectedParaIdx, setSelectedParaIdx] = useState<number | null>(null);
  const [agBundle, setAgBundle] = useState<AGVolumeBundle | null>(null);
  const [showAgPane, setShowAgPane] = useState(true);

  useEffect(() => {
    loadCorpusManifest().then(setManifest).catch(console.error);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedParaIdx(null);
    loadFullVolume(fullVolumeId)
      .then((vol) => {
        if (!active) return;
        setVolume(vol);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        if (active) setLoading(false);
      });
    // Also check if an Autio-Gemini (2026) translation bundle exists for this volume
    fetch(`${BASE_URL}corpus/autio-gemini-2026/${fullVolumeId}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: AGVolumeBundle | null) => {
        if (active) setAgBundle(data);
      })
      .catch(() => {
        if (active) setAgBundle(null);
      });
    return () => {
      active = false;
    };
  }, [fullVolumeId]);

  const currentAgPage = agBundle?.pages[String(fullVolumePage)] ?? null;
  const agPageNumbers = useMemo(
    () => (agBundle ? Object.keys(agBundle.pages).map(Number).sort((a, b) => a - b) : []),
    [agBundle]
  );

  useEffect(() => {
    setPageInput(String(fullVolumePage));
    setSelectedParaIdx(null);
    if (fullVolumeHighlight) {
      window.setTimeout(() => {
        const mark = document.querySelector('.reader-sheet mark');
        mark?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [fullVolumePage, fullVolumeHighlight, volume]);

  const currentPage = useMemo(() => {
    if (!volume) return null;
    const clamped = Math.max(1, Math.min(fullVolumePage, volume.pages.length));
    return volume.pages[clamped - 1] ?? volume.pages[0] ?? null;
  }, [volume, fullVolumePage]);

  // Keyboard navigation: Left / Right / f
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (!volume) return;
      if (e.key === 'ArrowLeft' && fullVolumePage > 1) {
        e.preventDefault();
        openFullVolumePage(volume.id, fullVolumePage - 1);
      } else if (e.key === 'ArrowRight' && fullVolumePage < volume.pageCount) {
        e.preventDefault();
        openFullVolumePage(volume.id, fullVolumePage + 1);
      } else if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setFocusMode((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [volume, fullVolumePage, openFullVolumePage]);

  const jumpToPage = (p: number) => {
    if (!volume) return;
    const clamped = Math.max(1, Math.min(p, volume.pageCount));
    openFullVolumePage(volume.id, clamped, fullVolumeHighlight);
  };

  const renderText = (raw: string, isGerman: boolean) => {
    const txt = isGerman && profile === 'historisch' ? toHistoricalFrakturText(raw) : raw;
    // Convert Project Gutenberg _italic_ spans into real <em> tags, and highlight search matches inside
    const italicParts = txt.split(/(_[^_]+_)/g);

    const renderWithHighlight = (segment: string, keyPrefix: string) => {
      if (!fullVolumeHighlight || fullVolumeHighlight.length < 2) return segment;
      const escaped = fullVolumeHighlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const parts = segment.split(new RegExp(`(${escaped})`, 'gi'));
      return parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark
            key={`${keyPrefix}-m-${idx}`}
            style={{ background: 'var(--hl-gold)', color: 'inherit', borderRadius: '2px', padding: '0 0.1rem' }}
          >
            {part}
          </mark>
        ) : (
          part
        )
      );
    };

    return italicParts.map((chunk, i) => {
      if (chunk.startsWith('_') && chunk.endsWith('_') && chunk.length > 2) {
        return <em key={`em-${i}`}>{renderWithHighlight(chunk.slice(1, -1), `em-${i}`)}</em>;
      }
      return <React.Fragment key={`tx-${i}`}>{renderWithHighlight(chunk, `tx-${i}`)}</React.Fragment>;
    });
  };

  const copyCitation = async (paraText: string, startLine: number) => {
    if (!volume || !currentPage) return;
    const citation = `„${paraText.slice(0, 260)}${paraText.length > 260 ? '…' : ''}“ (${volume.siglum}, S. ${currentPage.page}, Z. ${startLine}; ${volume.editionRef})`;
    try {
      await navigator.clipboard.writeText(citation);
    } catch {}
    showToast(t('Absatz mit Seiten- & Zeilenzitation kopiert', 'Paragraph copied with page & line citation'));
  };

  return (
    <div className="reader-workspace">
      {/* Top Volume & Page Stepper Sub-Toolbar */}
      <div className="reader-subtoolbar">
        {!focusMode && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowToc((s) => !s)}
            title={t('Kapitel-Inhaltsverzeichnis umschalten', 'Toggle chapter TOC')}
          >
            <PanelLeft size={16} />
          </button>
        )}

        {/* Language filter for Full Volumes (All / DE / EN) */}
        <div className="stepper-group" role="group" aria-label={t('Sprachfilter', 'Volume language')}>
          {(['all', 'de', 'en'] as const).map((lf) => (
            <button
              key={lf}
              type="button"
              className={`btn btn-sm${volLangFilter === lf ? ' active-pill' : ''}`}
              style={{ border: 'none' }}
              onClick={() => {
                setVolLangFilter(lf);
                const firstMatch = manifest?.volumes.find((v) => lf === 'all' || v.lang === lf);
                if (firstMatch && firstMatch.id !== fullVolumeId) {
                  openFullVolumePage(firstMatch.id, 1);
                }
              }}
            >
              {lf === 'all' ? t('Alle', 'All') : lf.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Volume Selector */}
        <select
          value={fullVolumeId}
          onChange={(e) => openFullVolumePage(e.target.value, 1)}
          aria-label={t('Volltext-Band wählen', 'Select complete volume')}
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.3rem 0.6rem',
            fontSize: '0.84rem',
            fontWeight: 600,
            maxWidth: '22rem',
          }}
        >
          {manifest?.volumes
            .filter((v) => volLangFilter === 'all' || v.lang === volLangFilter)
            .map((v) => (
              <option key={v.id} value={v.id}>
                [{v.lang.toUpperCase()}] {v.siglum} — {t(v.titleDe, v.titleEn)} ({v.pageCount} S.)
              </option>
            ))}
        </select>

        {/* Page Steppers matching Kant Atlas (< << S. 145 >> >) */}
        {volume && (
          <div className="stepper-group">
            <button
              type="button"
              className="icon-btn"
              disabled={fullVolumePage <= 1}
              onClick={() => jumpToPage(fullVolumePage - 10)}
              title="-10"
            >
              <ChevronsLeft size={15} />
            </button>
            <button
              type="button"
              className="icon-btn"
              disabled={fullVolumePage <= 1}
              onClick={() => jumpToPage(fullVolumePage - 1)}
              title={t('Vorherige Seite', 'Previous page')}
            >
              <ChevronLeft size={15} />
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = parseInt(pageInput, 10);
                if (!Number.isNaN(parsed)) jumpToPage(parsed);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0 0.25rem' }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                S.
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                style={{
                  width: '3.2rem',
                  textAlign: 'center',
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  padding: '0.1rem 0.2rem',
                }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                / {volume.pageCount}
              </span>
            </form>

            <button
              type="button"
              className="icon-btn"
              disabled={fullVolumePage >= volume.pageCount}
              onClick={() => jumpToPage(fullVolumePage + 1)}
              title={t('Nächste Seite', 'Next page')}
            >
              <ChevronRight size={15} />
            </button>
            <button
              type="button"
              className="icon-btn"
              disabled={fullVolumePage >= volume.pageCount}
              onClick={() => jumpToPage(fullVolumePage + 10)}
              title="+10"
            >
              <ChevronsRight size={15} />
            </button>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginInlineStart: 'auto', flexWrap: 'wrap' }}>
          {agBundle && (
            <button
              type="button"
              className={`btn btn-sm${showAgPane ? ' active-pill' : ''}`}
              onClick={() => {
                if (!currentAgPage && agPageNumbers.length > 0) {
                  openFullVolumePage(fullVolumeId, agPageNumbers[0]);
                  setShowAgPane(true);
                } else {
                  setShowAgPane((v) => !v);
                }
              }}
              title={t('Autio–Gemini (2026) Übersetzung daneben anzeigen', 'Show Autio–Gemini (2026) translation side-by-side')}
            >
              <Columns2 size={13} />
              Autio–Gemini 2026 ({agPageNumbers.length} S.)
            </button>
          )}

          {manifest && (
            <span className="cite-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <BookOpen size={12} />
              {manifest.totalPages.toLocaleString()} {t('Seiten', 'pages')} ·{' '}
              {manifest.totalWords.toLocaleString()} {t('Wörter', 'words')}
            </span>
          )}

          <div className="stepper-group">
            <button type="button" className="icon-btn" onClick={() => setZoomPct((z) => Math.max(85, z - 10))}>
              −
            </button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', padding: '0 0.2rem' }}>{zoomPct}%</span>
            <button type="button" className="icon-btn" onClick={() => setZoomPct((z) => Math.min(135, z + 10))}>
              +
            </button>
          </div>

          <button
            type="button"
            className={`btn btn-sm${focusMode ? ' active-pill' : ''}`}
            onClick={() => setFocusMode((f) => !f)}
          >
            {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {t('Fokus', 'Focus')}
          </button>
        </div>
      </div>

      {/* 2-Column Body: Chapter TOC + Line-Numbered Archival Page Sheet */}
      <div
        className={focusMode || !showToc ? 'reader-body focus-mode' : 'reader-body no-right'}
        style={{ minBlockSize: 'calc(100dvh - 7rem)' }}
      >
        {!focusMode && showToc && (
          <aside className="reader-sidebar" aria-label={t('Kapitelübersicht', 'Chapter contents')}>
            <div className="sidebar-content">
              <div className="division-label">
                {volume?.siglum} · {t('Inhaltsverzeichnis', 'Chapters')} ({volume?.chapters.length ?? 0})
              </div>
              {volume && volume.chapters.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {volume.chapters.map((ch, idx) => {
                    const isCurrent = currentPage?.chapter === ch.title;
                    return (
                      <button
                        key={`${ch.page}-${idx}`}
                        type="button"
                        onClick={() => jumpToPage(ch.page)}
                        style={{
                          textAlign: 'start',
                          background: isCurrent ? 'var(--accent-gold-soft)' : 'transparent',
                          border: 'none',
                          borderInlineStart: isCurrent ? '2px solid var(--accent-gold)' : '2px solid transparent',
                          padding: '0.32rem 0.45rem',
                          borderRadius: '0 4px 4px 0',
                          fontSize: '0.79rem',
                          color: isCurrent ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.4rem',
                        }}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{ch.title}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)', flexShrink: 0 }}>
                          {ch.page}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: 0 }}>
                  {t('Nutzen Sie die Seitennavigation oben zum Blättern.', 'Use the page steppers above to browse.')}
                </p>
              )}
            </div>
          </aside>
        )}

        <main className="reader-canvas">
          <svg className="reader-canvas-watermark" viewBox="0 0 400 400" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="1">
              <circle cx="200" cy="200" r="180" />
              <circle cx="200" cy="200" r="128" strokeDasharray="3 5" />
              <circle cx="200" cy="200" r="76" />
              <path d="M200 20 L356 290 L44 290 Z" />
            </g>
          </svg>

          {loading || !volume || !currentPage ? (
            <div className="reader-sheet" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
              {t('Lade Volltext-Band…', 'Loading complete volume…')}
            </div>
          ) : (
            <>
            <article className={`reader-sheet${showAgPane && currentAgPage ? ' split' : ''}`} style={{ fontSize: `${zoomPct}%` }}>
              <div className="sheet-running-head">
                <span>
                  {volume.siglum} · {currentPage.chapter}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {currentPage.page}
                </span>
              </div>

              <div className="sheet-cite-badges">
                <span className="cite-pill">{volume.editionRef}</span>
                <span className="cite-pill">
                  {t('Seite', 'Page')} {currentPage.page} / {volume.pageCount}
                </span>
                <span className="cite-pill">{volume.wordCount.toLocaleString()} {t('Wörter', 'words')}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }} lang={volume.lang}>
                {currentPage.paragraphs.map((para, idx) => {
                  const isSelected = selectedParaIdx === idx;
                  const showLineBadge = para.startLine === 1 || para.startLine % 5 === 0 || idx % 2 === 0;
                  return (
                    <div key={idx} className="passage-block" style={{ paddingInlineStart: '2.5rem' }}>
                      {showLineBadge && (
                        <span className="marginal-line-num" aria-hidden="true">
                          {para.startLine}
                        </span>
                      )}

                      {para.kind === 'heading' ? (
                        <h2 style={{ fontSize: '1.22rem', margin: '0.4rem 0 0.2rem' }}>
                          {renderText(para.text, volume.lang === 'de')}
                        </h2>
                      ) : (
                        <p
                          role="button"
                          tabIndex={0}
                          className={`sentence-span${isSelected ? ' selected' : ''}`}
                          style={{ margin: 0, display: 'block', padding: '0.2rem 0.35rem' }}
                          onClick={() => setSelectedParaIdx(isSelected ? null : idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedParaIdx(isSelected ? null : idx);
                            }
                          }}
                        >
                          {renderText(para.text, volume.lang === 'de')}
                        </p>
                      )}

                      {isSelected && (
                        <div className="sentence-action-bar" style={{ marginTop: '0.5rem' }}>
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() => copyCitation(para.text, para.startLine)}
                          >
                            <Copy size={13} />
                            {t('Mit Seiten-/Zeilenzitation kopieren', 'Copy with page/line citation')}
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => {
                              addNote({
                                passageId: 'phg-hk-1',
                                citation: `${volume.siglum} · S. ${currentPage.page}, Z. ${para.startLine}`,
                                quote: para.text.slice(0, 220),
                                body: t(`Gespeichert aus Volltext (${currentPage.chapter})`, `Saved from full text (${currentPage.chapter})`),
                                tags: [volume.siglum],
                              });
                            }}
                          >
                            <StickyNote size={13} />
                            {t('In Notizen merken', 'Save to Notes')}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Page Navigation */}
              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={fullVolumePage <= 1}
                  onClick={() => jumpToPage(fullVolumePage - 1)}
                >
                  <ChevronLeft size={14} />
                  {t('Vorherige Seite', 'Previous page')}
                </button>
                <span className="omnibox-item-sub">
                  {volume.siglum} · S. {currentPage.page} / {volume.pageCount}
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  disabled={fullVolumePage >= volume.pageCount}
                  onClick={() => jumpToPage(fullVolumePage + 1)}
                >
                  {t('Nächste Seite', 'Next page')}
                  <ChevronRight size={14} />
                </button>
              </div>
            </article>

            {/* Side-by-Side Autio-Gemini Translation (2026) Panel */}
            {showAgPane && currentAgPage && (
              <article className="reader-sheet split" style={{ fontSize: `${zoomPct}%`, borderTop: '3px solid var(--accent-gold)' }} lang="en">
                <div className="sheet-running-head">
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {agBundle?.edition}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>p. {currentAgPage.page}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1rem' }}>
                  {agPageNumbers.map((pn) => (
                    <button
                      key={pn}
                      type="button"
                      className={`btn btn-sm${pn === fullVolumePage ? ' active-pill' : ''}`}
                      onClick={() => jumpToPage(pn)}
                    >
                      p. {pn}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
                  {currentAgPage.paragraphs.map((p, idx) => (
                    <div key={idx} className="passage-block" style={{ paddingInlineStart: '2.3rem' }}>
                      <span className="marginal-line-num" aria-hidden="true">
                        {p.startLine}
                      </span>
                      {p.kind === 'heading' ? (
                        <h2 style={{ fontSize: '1.18rem', margin: '0.3rem 0 0.15rem' }}>{p.en}</h2>
                      ) : (
                        <p style={{ margin: 0 }}>{p.en}</p>
                      )}
                    </div>
                  ))}
                </div>

                {currentAgPage.annotations && currentAgPage.annotations.length > 0 && (
                  <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    <div className="division-label">Translator Notes (Autio–Gemini 2026)</div>
                    {currentAgPage.annotations.map((ann) => (
                      <div
                        key={ann.marker}
                        style={{
                          background: 'var(--bg-panel)',
                          borderInlineStart: '3px solid var(--accent-gold)',
                          padding: '0.55rem 0.75rem',
                          borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                          fontSize: '0.83rem',
                        }}
                      >
                        <div style={{ marginBottom: '0.2rem' }}>
                          <span className="work-siglum" style={{ marginInlineEnd: '0.4rem' }}>{ann.marker}</span>
                          <strong>{ann.germanTerm}</strong> → <em>{ann.rendering2026}</em>
                        </div>
                        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{ann.rationale}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
