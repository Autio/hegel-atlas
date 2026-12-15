import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  Plus,
  Search,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import {
  getAdjacentPassages,
  getPassageSection,
  PASSAGES,
  PASSAGES_BY_ID,
  WORKS,
  WORKS_BY_ID,
} from '../data/corpus';
import { LEXICON, LEXICON_BY_ID } from '../data/lexicon';
import { HIGHLIGHT_COLORS, useAtlas } from '../context/AtlasContext';
import {
  formatCitation,
  splitSentences,
  toHistoricalFrakturText,
  type CitationFormat,
} from '../engines/citationEngine';
import { computeWordFrequency } from '../engines/searchEngine';
import { Omnibox } from '../components/Omnibox';
import type { HighlightColor, Passage } from '../types/hegel';

export const ReaderView: React.FC = () => {
  const {
    tabs,
    activeTabId,
    setActiveTabId,
    closeTab,
    openPassage,
    splitPassageId,
    openInSplitPane,
    closeSplitPane,
    readingLang,
    setReadingLang,
    profile,
    enabledLayers,
    toggleLayer,
    highlights,
    addHighlight,
    notes,
    addNote,
    bookmarks,
    toggleBookmark,
    navigate,
    showToast,
    t,
  } = useAtlas();

  const activeTab = tabs.find((tb) => tb.id === activeTabId) ?? tabs[0];
  const passage: Passage = PASSAGES_BY_ID[activeTab?.passageId ?? 'phg-hk-1'] ?? PASSAGES[0];
  const splitPassage = splitPassageId ? PASSAGES_BY_ID[splitPassageId] : null;
  const work = WORKS_BY_ID[passage.workId];
  const section = getPassageSection(passage);
  const { prev, next } = getAdjacentPassages(passage.id);

  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [zoomPct, setZoomPct] = useState(100);
  const [volumesOpen, setVolumesOpen] = useState(false);
  const [highlightTerms, setHighlightTerms] = useState(true);
  const volumesWrapRef = useRef<HTMLDivElement | null>(null);

  // Auto-collapse left TOC when entering split-pane on narrower viewports for comfortable reading width
  useEffect(() => {
    if (splitPassageId && window.innerWidth < 1440) {
      setShowLeft(false);
    }
  }, [splitPassageId]);

  // Close Volumes drawer on outside click
  useEffect(() => {
    if (!volumesOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (volumesWrapRef.current && !volumesWrapRef.current.contains(e.target as Node)) {
        setVolumesOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [volumesOpen]);

  // Reader keyboard shortcuts: ArrowLeft / ArrowRight / f (Focus) / Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (isTyping) return;
      if (e.key === 'ArrowLeft' && prev) {
        e.preventDefault();
        openPassage(prev.id, false);
        setSelectedSentenceIdx(null);
      } else if (e.key === 'ArrowRight' && next) {
        e.preventDefault();
        openPassage(next.id, false);
        setSelectedSentenceIdx(null);
      } else if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setFocusMode((v) => !v);
      } else if (e.key === 'Escape') {
        setVolumesOpen(false);
        setSelectedSentenceIdx(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, openPassage]);

  // Speculative terms regex for inline dotted underline lookup
  const speculativeTermRegex = useMemo(() => {
    const terms = LEXICON.flatMap((e) => e.variants)
      .filter((v) => v.length >= 4 && !v.includes(' '))
      .sort((a, b) => b.length - a.length);
    const unique = Array.from(new Set([...terms, 'Selbstbewußtsein', 'Anerkanntes'])).slice(0, 64);
    return new RegExp(`\\b(${unique.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
  }, []);

  const renderSentenceWithTerms = (sentence: string) => {
    if (!highlightTerms || readingLang === 'en' || profile === 'historisch') {
      return sentence;
    }
    const parts = sentence.split(speculativeTermRegex);
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <span
          key={idx}
          className="speculative-term"
          title={t(`„${part}“ nachschlagen`, `Lookup “${part}”`)}
          onClick={(ev) => {
            ev.stopPropagation();
            setLookupWord(part);
            setRightTab('lookup');
            setShowRight(true);
            setFocusMode(false);
          }}
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const [leftTab, setLeftTab] = useState<'toc' | 'about'>('toc');
  const [rightTab, setRightTab] = useState<'apparatus' | 'parallels' | 'lookup' | 'notes'>('apparatus');
  const [citeFormat, setCiteFormat] = useState<CitationFormat>('intext');

  const [selectedSentenceIdx, setSelectedSentenceIdx] = useState<number | null>(null);
  const [lookupWord, setLookupWord] = useState<string>('Geist');
  const [noteDraft, setNoteDraft] = useState('');
  const [showNoteForm, setShowNoteForm] = useState(false);

  const isBookmarked = bookmarks.some((b) => b.passageId === passage.id);

  const deDisplay = useMemo(
    () => (profile === 'historisch' ? toHistoricalFrakturText(passage.textDe) : passage.textDe),
    [passage.textDe, profile]
  );

  const sentencesDe = useMemo(() => splitSentences(deDisplay), [deDisplay]);
  const sentencesEn = useMemo(() => splitSentences(passage.textEn), [passage.textEn]);
  const activeSentences = readingLang === 'en' ? sentencesEn : sentencesDe;

  const selectedSentenceText =
    selectedSentenceIdx !== null ? activeSentences[selectedSentenceIdx] ?? '' : '';

  const sentenceKeywords = useMemo(() => {
    if (!selectedSentenceText) return [];
    const words = selectedSentenceText
      .replace(/[^\p{L}\s-]/gu, '')
      .split(/\s+/)
      .filter((w) => w.length >= 4);
    return Array.from(new Set(words)).slice(0, 6);
  }, [selectedSentenceText]);

  const freqReport = useMemo(() => computeWordFrequency(lookupWord), [lookupWord]);
  const maxWorkCount = Math.max(1, ...freqReport.byWork.map((w) => w.count));

  const matchedLexiconEntry = useMemo(() => {
    const low = lookupWord.toLowerCase();
    return LEXICON.find(
      (e) =>
        e.termDe.toLowerCase().includes(low) ||
        e.termEn.toLowerCase().includes(low) ||
        e.variants.some((v) => v.toLowerCase().includes(low))
    );
  }, [lookupWord]);

  const passageHighlights = useMemo(
    () => highlights.filter((h) => h.passageId === passage.id),
    [highlights, passage.id]
  );

  const passageNotes = useMemo(
    () => notes.filter((n) => n.passageId === passage.id),
    [notes, passage.id]
  );

  const copyToClipboard = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast(msg);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    addNote({
      passageId: passage.id,
      citation: `${work?.siglum} · ${passage.ref.gw} / ${passage.ref.twa}`,
      quote: selectedSentenceText || undefined,
      body: noteDraft.trim(),
      tags: passage.concepts.slice(0, 3),
    });
    setNoteDraft('');
    setShowNoteForm(false);
    setRightTab('notes');
  };

  const bodyClass = [
    'reader-body',
    focusMode
      ? 'focus-mode'
      : !showLeft && !showRight
        ? 'focus-mode'
        : !showLeft
          ? 'no-left'
          : !showRight
            ? 'no-right'
            : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="reader-workspace">
      {/* Sub-toolbar matching Kant Atlas precision */}
      <div className="reader-subtoolbar">
        {/* Volumes Quick-Switcher Drawer (Bände ▾) */}
        <div ref={volumesWrapRef} style={{ position: 'relative' }}>
          <button
            type="button"
            className={`btn btn-sm${volumesOpen ? ' active-pill' : ''}`}
            onClick={() => setVolumesOpen((v) => !v)}
            aria-expanded={volumesOpen}
          >
            {t('Bände', 'Volumes')}
            <ChevronDown size={14} />
          </button>
          {volumesOpen && (
            <div className="volumes-drawer" role="dialog" aria-label={t('Bände-Schnellauswahl', 'Volumes quick switcher')}>
              <div>
                <div className="division-label" style={{ marginBottom: '0.4rem' }}>
                  {t('Werke (GW / TWA)', 'Works (GW / TWA)')}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  {WORKS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      className="work-row-btn"
                      style={{ padding: '0.4rem 0.6rem', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                      onClick={() => {
                        openPassage(w.sections[0].passageIds[0], false);
                        setVolumesOpen(false);
                      }}
                    >
                      <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                        <span className="work-siglum" style={{ marginInlineEnd: '0.4rem' }}>{w.siglum}</span>
                        {t(w.shortTitleDe, w.shortTitleEn)}
                      </span>
                      <span className="work-vols">{w.twaVol}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="division-label" style={{ marginBottom: '0.4rem' }}>
                  {t('Synoptik & Werkzeuge', 'Synoptic & Tools')}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => {
                      setVolumesOpen(false);
                      navigate('synoptic', 'wdl-1812-1832');
                    }}
                  >
                    WdL · 1812 vs. 1832
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => {
                      setVolumesOpen(false);
                      navigate('synoptic', 'enz-1817-1827-1830');
                    }}
                  >
                    Enz · 1817 / 1827 / 1830
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => {
                      setVolumesOpen(false);
                      navigate('synoptic', 'kant-hegel');
                    }}
                  >
                    Kant ↔ Hegel (AA 4:421 / PR)
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => {
                      setVolumesOpen(false);
                      navigate('system');
                    }}
                  >
                    {t('System-Atlas öffnen', 'Open System Atlas')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="stepper-group">
          <button
            type="button"
            className="icon-btn"
            disabled={!prev}
            onClick={() => prev && openPassage(prev.id)}
            title={t('Vorherige Stelle', 'Previous passage')}
            aria-label={t('Vorherige Stelle', 'Previous passage')}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="stepper-cite">
            {work?.siglum} · {passage.ref.gw}
          </span>
          <button
            type="button"
            className="icon-btn"
            disabled={!next}
            onClick={() => next && openPassage(next.id)}
            title={t('Nächste Stelle', 'Next passage')}
            aria-label={t('Nächste Stelle', 'Next passage')}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <Omnibox compact />

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginInlineStart: 'auto', flexWrap: 'wrap' }}>
          {/* Reading language quick switch */}
          <div className="stepper-group" role="group" aria-label={t('Textsprache', 'Text language')}>
            {(['de', 'parallel', 'en'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                className={`btn btn-sm${readingLang === lang ? ' active-pill' : ''}`}
                style={{ border: 'none' }}
                onClick={() => setReadingLang(lang)}
              >
                {lang === 'de' ? 'DE' : lang === 'parallel' ? 'DE+EN' : 'EN'}
              </button>
            ))}
          </div>

          {/* Speculative terms inline underline toggle */}
          <button
            type="button"
            className={`btn btn-sm${highlightTerms ? ' active-pill' : ''}`}
            onClick={() => setHighlightTerms((v) => !v)}
            title={t('Spekulative Grundbegriffe im Text markieren', 'Underline speculative terms inline')}
          >
            <Sparkles size={13} />
            {t('Begriffe', 'Terms')}
          </button>

          {/* Zusatz layer toggle */}
          <button
            type="button"
            className={`btn btn-sm${enabledLayers.zusatz ? ' active-pill' : ''}`}
            onClick={() => toggleLayer('zusatz')}
            title={t('Vorlesungs-Zusätze im Inhaltsverzeichnis anzeigen', 'Show lecture Additions (Zusätze) in TOC')}
          >
            {t('Zusätze (Z)', 'Zusätze (Z)')}
          </button>

          {/* Zoom controls */}
          <div className="stepper-group">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setZoomPct((z) => Math.max(85, z - 10))}
              aria-label={t('Verkleinern', 'Zoom out')}
            >
              −
            </button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '0 0.25rem' }}>
              {zoomPct}%
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setZoomPct((z) => Math.min(140, z + 10))}
              aria-label={t('Vergrößern', 'Zoom in')}
            >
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

      {/* Multi-Tab Strip */}
      <div className="tab-bar">
        {!focusMode && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowLeft((s) => !s)}
            title={t('Linke Seitenleiste umschalten', 'Toggle left sidebar')}
            aria-label={t('Linke Seitenleiste umschalten', 'Toggle left sidebar')}
          >
            <PanelLeft size={16} />
          </button>
        )}

        {tabs.map((tb) => {
          const p = PASSAGES_BY_ID[tb.passageId];
          const w = p ? WORKS_BY_ID[p.workId] : null;
          const isActive = tb.id === activeTab?.id;
          return (
            <div key={tb.id} className={`reader-tab${isActive ? ' active' : ''}`}>
              <button
                type="button"
                style={{ background: 'none', border: 'none', padding: 0, font: 'inherit' }}
                onClick={() => {
                  setActiveTabId(tb.id);
                  setSelectedSentenceIdx(null);
                }}
              >
                {w?.siglum} · {p?.ref.paragraph ?? p?.ref.gw}
              </button>
              {tabs.length > 1 && (
                <button
                  type="button"
                  className="reader-tab-close"
                  onClick={() => closeTab(tb.id)}
                  aria-label={t('Tab schließen', 'Close tab')}
                >
                  <X size={13} />
                </button>
              )}
            </div>
          );
        })}

        <button
          type="button"
          className="btn btn-sm"
          style={{ borderStyle: 'dashed' }}
          onClick={() => {
            const nextP = next ?? PASSAGES[0];
            openPassage(nextP.id, true);
          }}
        >
          <Plus size={13} />
          {t('Neuer Tab', 'New tab')}
        </button>

        {splitPassage && (
          <span className="cite-pill" style={{ marginInlineStart: '0.5rem' }}>
            <Columns2 size={12} style={{ verticalAlign: '-1px', marginInlineEnd: '0.3rem' }} />
            Split: {WORKS_BY_ID[splitPassage.workId]?.siglum} · {splitPassage.ref.gw}
            <button
              type="button"
              onClick={closeSplitPane}
              style={{ background: 'none', border: 'none', marginInlineStart: '0.35rem', padding: 0 }}
              aria-label={t('Split-Ansicht schließen', 'Close split view')}
            >
              <X size={12} />
            </button>
          </span>
        )}

        {!focusMode && (
          <button
            type="button"
            className="icon-btn"
            style={{ marginInlineStart: 'auto' }}
            onClick={() => setShowRight((s) => !s)}
            title={t('Rechte Seitenleiste umschalten', 'Toggle right sidebar')}
            aria-label={t('Rechte Seitenleiste umschalten', 'Toggle right sidebar')}
          >
            <PanelRight size={16} />
          </button>
        )}
      </div>

      {/* 3-Column Reader Body */}
      <div className={bodyClass}>
        {/* LEFT SIDEBAR: Inhalt / Zum Text */}
        {!focusMode && showLeft && (
          <aside className="reader-sidebar" aria-label={t('Inhaltsverzeichnis', 'Table of contents')}>
            <div className="sidebar-tabs">
              <button
                type="button"
                className={`sidebar-tab-btn${leftTab === 'toc' ? ' active' : ''}`}
                onClick={() => setLeftTab('toc')}
              >
                {t('Inhalt', 'Contents')}
              </button>
              <button
                type="button"
                className={`sidebar-tab-btn${leftTab === 'about' ? ' active' : ''}`}
                onClick={() => setLeftTab('about')}
              >
                {t('Zum Text & Zitieren', 'About & Cite')}
              </button>
            </div>

            {leftTab === 'toc' ? (
              <div className="sidebar-content">
                {WORKS.map((w) => {
                  const isCurrentWork = w.id === passage.workId;
                  return (
                    <details key={w.id} open={isCurrentWork}>
                      <summary
                        style={{
                          cursor: 'pointer',
                          fontWeight: 600,
                          fontSize: '0.86rem',
                          padding: '0.3rem 0.2rem',
                          color: isCurrentWork ? 'var(--accent-gold)' : 'var(--ink-primary)',
                        }}
                      >
                        <span style={{ fontFamily: 'var(--font-mono)', marginInlineEnd: '0.4rem' }}>
                          {w.siglum}
                        </span>
                        {t(w.shortTitleDe, w.shortTitleEn)}
                      </summary>

                      <div style={{ paddingInlineStart: '0.55rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', marginTop: '0.2rem' }}>
                        {w.sections.map((sec) =>
                          sec.passageIds
                            .map((pid) => PASSAGES_BY_ID[pid])
                            .filter((p): p is Passage => Boolean(p) && (enabledLayers[p.layer] || p.id === passage.id))
                            .map((p) => {
                              const active = p.id === passage.id;
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => {
                                    openPassage(p.id, false);
                                    setSelectedSentenceIdx(null);
                                  }}
                                  style={{
                                    textAlign: 'start',
                                    background: active ? 'var(--accent-gold-soft)' : 'transparent',
                                    border: 'none',
                                    borderInlineStart: active
                                      ? '2px solid var(--accent-gold)'
                                      : '2px solid transparent',
                                    padding: '0.32rem 0.45rem',
                                    borderRadius: '0 4px 4px 0',
                                    fontSize: '0.8rem',
                                    color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                                    fontWeight: active ? 600 : 400,
                                  }}
                                >
                                  <div>{t(p.titleDe, p.titleEn)}</div>
                                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                                    {p.ref.paragraph ?? p.ref.gw}
                                    {p.layer === 'zusatz' ? ' · Z' : p.layer === 'anmerkung' ? ' · A' : ''}
                                  </div>
                                </button>
                              );
                            })
                        )}
                      </div>
                    </details>
                  );
                })}
              </div>
            ) : (
              <div className="sidebar-content">
                <div>
                  <div className="division-label">{work?.twaVol} · {work?.gwVol}</div>
                  <h3 style={{ fontSize: '1.02rem', margin: '0.25rem 0' }}>
                    {t(work?.titleDe ?? '', work?.titleEn ?? '')}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', margin: 0 }}>
                    {t(work?.descriptionDe ?? '', work?.descriptionEn ?? '')}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                  <div className="division-label" style={{ marginBottom: '0.45rem' }}>
                    {t('Zitiergenerator (4 Formate)', 'Citation Generator (4 Formats)')}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.55rem' }}>
                    {(
                      [
                        { id: 'intext', label: 'In-Text' },
                        { id: 'footnote-de', label: 'Fn. DE' },
                        { id: 'footnote-en', label: 'Fn. EN' },
                        { id: 'bibtex', label: 'BibTeX' },
                      ] as Array<{ id: CitationFormat; label: string }>
                    ).map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        className={`btn btn-sm${citeFormat === fmt.id ? ' active-pill' : ''}`}
                        onClick={() => setCiteFormat(fmt.id)}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.6rem',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.73rem',
                      whiteSpace: 'pre-wrap',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {formatCitation(passage, citeFormat)}
                  </pre>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ marginTop: '0.5rem', width: '100%' }}
                    onClick={() =>
                      copyToClipboard(
                        formatCitation(passage, citeFormat),
                        t('Zitation kopiert', 'Citation copied')
                      )
                    }
                  >
                    <Copy size={13} />
                    {t('Zitation kopieren', 'Copy citation')}
                  </button>
                </div>
              </div>
            )}
          </aside>
        )}

        {/* CENTER READING CANVAS (Single or Split View) */}
        <main className="reader-canvas">
          {/* Subtle Archival Concentric Circle Watermark (Kreis von Kreisen) */}
          <svg
            className="reader-canvas-watermark"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeWidth="1">
              <circle cx="200" cy="200" r="180" />
              <circle cx="200" cy="200" r="128" strokeDasharray="3 5" />
              <circle cx="200" cy="200" r="76" />
              <path d="M200 20 L356 290 L44 290 Z" />
              <line x1="200" y1="0" x2="200" y2="400" />
              <line x1="0" y1="200" x2="400" y2="200" />
            </g>
          </svg>

          <article
            className={`reader-sheet${splitPassage ? ' split' : ''}`}
            style={{ fontSize: `${zoomPct}%` }}
          >
            <div className="sheet-running-head">
              <span>{t(section?.breadcrumbDe ?? '', section?.breadcrumbEn ?? '')}</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{passage.ref.gw}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
              <h1 style={{ fontSize: '1.5rem', marginBottom: '0.65rem' }}>
                {t(passage.titleDe, passage.titleEn)}
              </h1>
              <button
                type="button"
                className="icon-btn"
                onClick={() =>
                  toggleBookmark({
                    passageId: passage.id,
                    citation: `${work?.siglum} · ${passage.ref.gw}`,
                    title: t(passage.titleDe, passage.titleEn),
                  })
                }
                title={t('Lesezeichen', 'Bookmark passage')}
                aria-label={t('Lesezeichen setzen', 'Toggle bookmark')}
                style={{ color: isBookmarked ? 'var(--accent-gold)' : undefined }}
              >
                <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="sheet-cite-badges">
              <span className="cite-pill">{passage.ref.gw}</span>
              <span className="cite-pill">{passage.ref.twa}</span>
              {passage.ref.paragraph && <span className="cite-pill">{passage.ref.paragraph}</span>}
              <span className={`cite-pill layer-${passage.layer}`}>
                {passage.layer === 'zusatz'
                  ? t('Zusatz (Vorlesungsnachschrift)', 'Addition (Lecture Transcript)')
                  : passage.layer === 'anmerkung'
                    ? t('Anmerkung (Hegel)', 'Remark (Hegel)')
                    : passage.layer === 'vorrede'
                      ? t('Vorrede', 'Preface')
                      : t('Haupttext', 'Main Text')}
              </span>
              {passage.witness && <span className="cite-pill">{passage.witness}</span>}
            </div>

            {/* Interactive German / English Primary Text with Marginal Line Numbers */}
            <div
              className={`passage-block${passage.layer === 'zusatz' ? ' zusatz-border' : ''}`}
              lang={readingLang === 'en' ? 'en' : 'de'}
            >
              <span className="marginal-line-num" aria-hidden="true">
                {passage.lineStart}
              </span>
              {activeSentences.map((sent, idx) => {
                const existingHl = passageHighlights.find((h) => h.sentenceIndex === idx);
                const isSelected = selectedSentenceIdx === idx;
                return (
                  <span
                    key={idx}
                    role="button"
                    tabIndex={0}
                    className={[
                      'sentence-span',
                      existingHl ? `hl-${existingHl.color}` : '',
                      isSelected ? 'selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setSelectedSentenceIdx(isSelected ? null : idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSentenceIdx(isSelected ? null : idx);
                      }
                    }}
                  >
                    {renderSentenceWithTerms(sent)}{' '}
                  </span>
                );
              })}
            </div>

            {/* Parallel English translation block */}
            {readingLang === 'parallel' && (
              <div className="parallel-en-box" lang="en">
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--ink-muted)',
                    marginBottom: '0.4rem',
                  }}
                >
                  Hegel Atlas English Parallel
                </div>
                <p style={{ margin: 0 }}>{passage.textEn}</p>
              </div>
            )}

            {/* Sentence & Word Floating Action Bar (Kant Atlas inspired!) */}
            {selectedSentenceIdx !== null && (
              <div className="sentence-action-bar" role="region" aria-label={t('Satz-Aktionen', 'Sentence actions')}>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() =>
                    copyToClipboard(
                      formatCitation(passage, 'intext', selectedSentenceText),
                      t('Satz mit GW/TWA-Zitation kopiert', 'Sentence copied with GW/TWA citation')
                    )
                  }
                >
                  <Copy size={13} />
                  {t('Mit Zitation kopieren', 'Copy with citation')}
                </button>

                {/* 4 highlight colors */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  {HIGHLIGHT_COLORS.map((hc) => (
                    <button
                      key={hc.id}
                      type="button"
                      className="btn btn-sm"
                      style={{
                        background: `var(--hl-${hc.id})`,
                        padding: '0.2rem 0.45rem',
                      }}
                      onClick={() =>
                        addHighlight({
                          passageId: passage.id,
                          sentenceIndex: selectedSentenceIdx,
                          text: selectedSentenceText,
                          citation: `${work?.siglum} · ${passage.ref.gw} / ${passage.ref.twa}`,
                          color: hc.id as HighlightColor,
                        })
                      }
                      title={t(`Markieren (${hc.labelDe})`, `Highlight (${hc.labelEn})`)}
                    >
                      {t(hc.labelDe, hc.labelEn).slice(0, 1)}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setShowNoteForm((v) => !v)}
                >
                  <StickyNote size={13} />
                  {t('Notiz', 'Note')}
                </button>

                {/* Quick word-level Nachschlagen & Corpus Search chips */}
                {sentenceKeywords.length > 0 && (
                  <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: '0.35rem', paddingTop: '0.35rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', alignSelf: 'center' }}>
                      {t('Wort nachschlagen:', 'Lookup word:')}
                    </span>
                    {sentenceKeywords.map((w) => (
                      <button
                        key={w}
                        type="button"
                        className="chip-btn"
                        style={{ padding: '0.14rem 0.5rem', fontSize: '0.76rem' }}
                        onClick={() => {
                          setLookupWord(w);
                          setRightTab('lookup');
                          setShowRight(true);
                          setFocusMode(false);
                        }}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                )}

                {showNoteForm && (
                  <form onSubmit={handleSaveNote} style={{ width: '100%', display: 'flex', gap: '0.45rem', marginTop: '0.35rem' }}>
                    <input
                      type="text"
                      className="omnibox-input"
                      style={{
                        background: 'var(--bg-panel)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.35rem 0.6rem',
                        fontSize: '0.86rem',
                      }}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder={t('Randnotiz zu diesem Satz…', 'Margin note for this sentence…')}
                      autoFocus
                    />
                    <button type="submit" className="btn btn-sm btn-primary">
                      {t('Speichern', 'Save')}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Concept Chips linked to Speculative Lexicon */}
            {passage.concepts.length > 0 && (
              <div style={{ marginTop: '1.6rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  <Sparkles size={13} style={{ verticalAlign: '-2px', marginInlineEnd: '0.25rem' }} />
                  {t('Schlüsselbegriffe:', 'Key concepts:')}
                </span>
                {passage.concepts.map((cid) => {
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
            )}
          </article>

          {/* OPTIONAL RIGHT SPLIT-PANE SHEET (for Parallelstellen comparison!) */}
          {splitPassage && (
            <article className="reader-sheet split" style={{ fontSize: `${zoomPct}%` }}>
              <div className="sheet-running-head">
                <span>
                  {WORKS_BY_ID[splitPassage.workId]?.siglum} · {t('Parallelstelle', 'Parallel Passage')}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={closeSplitPane}
                  aria-label={t('Split-Ansicht schließen', 'Close split view')}
                >
                  <X size={15} />
                </button>
              </div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                {t(splitPassage.titleDe, splitPassage.titleEn)}
              </h2>
              <div className="sheet-cite-badges">
                <span className="cite-pill">{splitPassage.ref.gw}</span>
                <span className="cite-pill">{splitPassage.ref.twa}</span>
              </div>
              <p
                lang="de"
                style={{
                  fontFamily: 'var(--font-reading)',
                  fontSize: 'var(--reading-size)',
                  lineHeight: 'var(--reading-leading)',
                }}
              >
                {profile === 'historisch'
                  ? toHistoricalFrakturText(splitPassage.textDe)
                  : splitPassage.textDe}
              </p>
              {readingLang !== 'de' && (
                <div className="parallel-en-box" lang="en">
                  <p style={{ margin: 0 }}>{splitPassage.textEn}</p>
                </div>
              )}
              <button
                type="button"
                className="btn btn-sm"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  openPassage(splitPassage.id, false);
                  closeSplitPane();
                }}
              >
                {t('Als Haupttext öffnen ›', 'Promote to main pane ›')}
              </button>
            </article>
          )}
        </main>

        {/* RIGHT SIDEBAR: Apparat · Parallelen · Nachschlagen · Notizen */}
        {!focusMode && showRight && (
          <aside className="reader-sidebar right" aria-label={t('Editionsapparat', 'Editorial apparatus')}>
            <div className="sidebar-tabs">
              {(
                [
                  { id: 'apparatus', de: 'Apparat', en: 'Apparatus' },
                  { id: 'parallels', de: 'Parallelen', en: 'Parallels' },
                  { id: 'lookup', de: 'Nachschlagen', en: 'Lookup' },
                  { id: 'notes', de: 'Notizen', en: 'Notes' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`sidebar-tab-btn${rightTab === tab.id ? ' active' : ''}`}
                  onClick={() => setRightTab(tab.id)}
                >
                  {t(tab.de, tab.en)}
                </button>
              ))}
            </div>

            <div className="sidebar-content">
              {rightTab === 'apparatus' && (
                <>
                  {passage.apparatus && passage.apparatus.length > 0 ? (
                    passage.apparatus.map((note) => (
                      <div
                        key={note.id}
                        style={{
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.7rem 0.8rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <span className="work-siglum">{note.label}</span>
                          {note.lemma && <strong style={{ fontSize: '0.84rem' }}>{note.lemma}</strong>}
                        </div>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                          {t(note.textDe, note.textEn)}
                        </p>
                        {note.targetPassageId && (
                          <button
                            type="button"
                            className="btn btn-sm"
                            style={{ marginTop: '0.5rem' }}
                            onClick={() => openInSplitPane(note.targetPassageId!)}
                          >
                            <Columns2 size={13} />
                            {t('Daneben öffnen', 'Open beside')}
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: 0 }}>
                      {t(
                        'Keine kritischen Varianten für diese Stelle verzeichnet. Klicken Sie einen Satz im Text an, um ihn zu zitieren, zu markieren oder Wörter nachzuschlagen.',
                        'No textual variants recorded for this passage. Click any sentence in the text to cite, highlight, or inspect word frequencies.'
                      )}
                    </p>
                  )}

                  {passage.historicalDe && (
                    <div
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.7rem 0.8rem',
                      }}
                    >
                      <div className="division-label" style={{ marginBottom: '0.25rem' }}>
                        {t('Erstdruck-Orthographie', 'First-Edition Orthography')}
                      </div>
                      <p
                        lang="de"
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-fraktur)',
                          fontSize: '0.96rem',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {passage.historicalDe}
                      </p>
                    </div>
                  )}
                </>
              )}

              {rightTab === 'parallels' && (
                <>
                  {passage.parallels && passage.parallels.length > 0 ? (
                    passage.parallels.map((par) => {
                      const target = PASSAGES_BY_ID[par.targetPassageId];
                      const targetWork = target ? WORKS_BY_ID[target.workId] : null;
                      if (!target) return null;
                      return (
                        <div
                          key={par.targetPassageId}
                          style={{
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.4rem',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                            <span className="work-siglum">
                              {targetWork?.siglum} · {target.ref.gw}
                            </span>
                            {par.similarity && (
                              <span className="omnibox-item-sub">
                                {Math.round(par.similarity * 100)}% {par.relation}
                              </span>
                            )}
                          </div>
                          <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                            {t(target.titleDe, target.titleEn)}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                            {t(par.noteDe, par.noteEn)}
                          </p>
                          <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.25rem' }}>
                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() => openInSplitPane(target.id)}
                            >
                              <Columns2 size={13} />
                              {t('Daneben öffnen', 'Open beside')}
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => openPassage(target.id)}
                            >
                              {t('Hingehen ›', 'Go to ›')}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: 0 }}>
                      {t(
                        'Keine kuratierten Parallelstellen für diese Passage hinterlegt. Nutzen Sie die Volltextsuche für weitere Bezüge.',
                        'No curated parallel passages linked here yet. Use full-corpus search to explore further connections.'
                      )}
                    </p>
                  )}
                </>
              )}

              {rightTab === 'lookup' && (
                <>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <input
                      type="text"
                      value={lookupWord}
                      onChange={(e) => setLookupWord(e.target.value)}
                      placeholder={t('Wort eingeben…', 'Enter word…')}
                      style={{
                        flex: 1,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.35rem 0.55rem',
                        fontSize: '0.86rem',
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => navigate('search', lookupWord)}
                      title={t('Im Korpus suchen', 'Search in corpus')}
                    >
                      <Search size={13} />
                    </button>
                  </div>

                  <div
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                      <strong>{freqReport.word}</strong>
                      <span className="omnibox-item-sub">
                        {freqReport.totalHits} {t('Belege', 'hits')}
                      </span>
                    </div>

                    {/* Volume-by-volume frequency bar chart (just like Kant Atlas Nachschlagen!) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {freqReport.byWork.map((row) => (
                        <div key={row.workId} className="freq-bar-row">
                          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                            {row.siglum}
                          </span>
                          <div className="freq-bar-track">
                            <div
                              className="freq-bar-fill"
                              style={{ width: `${(row.count / maxWorkCount) * 100}%` }}
                            />
                          </div>
                          <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'end', color: 'var(--ink-muted)' }}>
                            {row.count}
                          </span>
                        </div>
                      ))}
                    </div>

                    {freqReport.firstOccurrence && (
                      <div style={{ marginTop: '0.65rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.78rem' }}>
                        <span style={{ color: 'var(--ink-muted)' }}>
                          {t('Erstbeleg: ', 'First occurrence: ')}
                        </span>
                        <button
                          type="button"
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--accent-gold)',
                            textDecoration: 'underline',
                            padding: 0,
                            fontFamily: 'var(--font-mono)',
                          }}
                          onClick={() => openPassage(freqReport.firstOccurrence!.passageId)}
                        >
                          {freqReport.firstOccurrence.citation} ({freqReport.firstOccurrence.year})
                        </button>
                      </div>
                    )}

                    {/* Free External Historical Dictionaries (DWDS & Grimm Wörterbuchnetz) */}
                    {freqReport.word && (
                      <div style={{ marginTop: '0.55rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.74rem' }}>
                        <span style={{ color: 'var(--ink-muted)' }}>{t('Wörterbücher:', 'Dictionaries:')}</span>
                        <a
                          href={`https://www.dwds.de/wb/${encodeURIComponent(freqReport.word)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent-prussian)', textDecoration: 'underline' }}
                        >
                          DWDS ↗
                        </a>
                        <a
                          href={`https://www.woerterbuchnetz.de/DWB?lemid=${encodeURIComponent(freqReport.word)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent-prussian)', textDecoration: 'underline' }}
                        >
                          Grimm (DWB) ↗
                        </a>
                        <a
                          href={`https://www.deutschestextarchiv.de/search/metadata?corpus=dta&q=${encodeURIComponent(freqReport.word)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent-prussian)', textDecoration: 'underline' }}
                        >
                          DTA ↗
                        </a>
                      </div>
                    )}
                  </div>

                  {matchedLexiconEntry && (
                    <div
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.75rem',
                      }}
                    >
                      <div className="division-label" style={{ marginBottom: '0.2rem' }}>
                        {t('Spekulatives Lexikon', 'Speculative Lexicon')}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                        {matchedLexiconEntry.termDe}
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', margin: '0.3rem 0 0.5rem' }}>
                        {t(matchedLexiconEntry.shortDefDe, matchedLexiconEntry.shortDefEn)}
                      </p>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => navigate('lexicon', matchedLexiconEntry.id)}
                      >
                        {t('Vollständiger Eintrag ›', 'Full lexicon entry ›')}
                      </button>
                    </div>
                  )}
                </>
              )}

              {rightTab === 'notes' && (
                <>
                  <form onSubmit={handleSaveNote} style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <textarea
                      rows={3}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder={t('Neue Notiz zu dieser Stelle…', 'Add a margin note for this passage…')}
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.5rem',
                        fontSize: '0.84rem',
                        resize: 'vertical',
                      }}
                    />
                    <button type="submit" className="btn btn-sm btn-primary">
                      {t('Notiz speichern', 'Save note')}
                    </button>
                  </form>

                  {passageNotes.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.65rem',
                        fontSize: '0.83rem',
                      }}
                    >
                      {n.quote && (
                        <blockquote style={{ margin: '0 0 0.35rem', paddingInlineStart: '0.5rem', borderInlineStart: '2px solid var(--accent-gold)', color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                          „{n.quote}“
                        </blockquote>
                      )}
                      <div>{n.body}</div>
                    </div>
                  ))}

                  {passageHighlights.length > 0 && (
                    <div>
                      <div className="division-label" style={{ marginBottom: '0.35rem' }}>
                        {t('Markierungen auf dieser Seite', 'Highlights on this page')}
                      </div>
                      {passageHighlights.map((h) => (
                        <div
                          key={h.id}
                          style={{
                            background: `var(--hl-${h.color})`,
                            borderRadius: '4px',
                            padding: '0.45rem 0.6rem',
                            fontSize: '0.8rem',
                            marginBottom: '0.35rem',
                          }}
                        >
                          „{h.text}“
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
