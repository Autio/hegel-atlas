import React, { useEffect, useRef } from 'react';
import {
  BookOpen,
  BookMarked,
  Clock,
  Columns2,
  Compass,
  Database,
  FileText,
  Keyboard,
  Library,
  MessageSquareText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import type { ColorSchemeMode, RouteView, TypographyProfile } from '../types/hegel';

export const TopNav: React.FC = () => {
  const {
    view,
    navigate,
    uiLang,
    setUiLang,
    profile,
    setProfile,
    colorScheme,
    setColorScheme,
    readingLang,
    setReadingLang,
    notes,
    highlights,
    t,
  } = useAtlas();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const shortcutsRef = useRef<HTMLDialogElement | null>(null);

  // Global '?' shortcut for keyboard shortcuts modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (!isTyping && e.key === '?') {
        e.preventDefault();
        shortcutsRef.current?.showModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mandatory light-dismiss fallback for browsers without <dialog closedby="any"> (Safari)
  useEffect(() => {
    const dialogs = [dialogRef.current, shortcutsRef.current].filter(
      (d): d is HTMLDialogElement => Boolean(d)
    );
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const cleanups = dialogs.map((dialog) => {
      const onClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener('click', onClick);
      return () => dialog.removeEventListener('click', onClick);
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const navItems: Array<{ id: RouteView; labelDe: string; labelEn: string; icon: React.ReactNode }> = [
    { id: 'reader', labelDe: 'Text', labelEn: 'Text', icon: <BookOpen size={15} /> },
    { id: 'volumes', labelDe: 'Volltext (912k)', labelEn: 'Full Corpus', icon: <Database size={15} /> },
    { id: 'synoptic', labelDe: 'Synoptik', labelEn: 'Synoptic', icon: <Columns2 size={15} /> },
    { id: 'system', labelDe: 'System-Atlas', labelEn: 'System Atlas', icon: <Compass size={15} /> },
    { id: 'timeline', labelDe: 'Zeitleiste', labelEn: 'Timeline', icon: <Clock size={15} /> },
    { id: 'search', labelDe: 'Suche', labelEn: 'Search', icon: <Search size={15} /> },
    { id: 'lexicon', labelDe: 'Lexikon', labelEn: 'Lexicon', icon: <Library size={15} /> },
    { id: 'ask', labelDe: 'Fragen', labelEn: 'Ask', icon: <MessageSquareText size={15} /> },
    {
      id: 'notes',
      labelDe: `Notizen${notes.length + highlights.length > 0 ? ` (${notes.length + highlights.length})` : ''}`,
      labelEn: `Notes${notes.length + highlights.length > 0 ? ` (${notes.length + highlights.length})` : ''}`,
      icon: <BookMarked size={15} />,
    },
    { id: 'edition', labelDe: 'Edition', labelEn: 'Edition', icon: <FileText size={15} /> },
  ];

  return (
    <>
      <header className="topbar">
        <button
          type="button"
          className="brand-btn"
          onClick={() => navigate('home')}
          aria-label="Hegel Atlas Home"
        >
          <img src="/favicon.svg" alt="" className="brand-crest" />
          <span>Hegel Atlas</span>
        </button>

        <nav className="main-nav" aria-label={t('Hauptnavigation', 'Primary navigation')}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link${view === item.id ? ' active' : ''}`}
              onClick={() => navigate(item.id)}
              aria-current={view === item.id ? 'page' : undefined}
            >
              {item.icon}
              <span>{t(item.labelDe, item.labelEn)}</span>
            </button>
          ))}
        </nav>

        <div className="topbar-right">
          <div className="lang-toggle" role="group" aria-label={t('Sprache', 'UI Language')}>
            <button
              type="button"
              className={uiLang === 'de' ? 'active' : ''}
              onClick={() => setUiLang('de')}
            >
              DE
            </button>
            <button
              type="button"
              className={uiLang === 'en' ? 'active' : ''}
              onClick={() => setUiLang('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="chrome-pill-btn"
            onClick={() => shortcutsRef.current?.showModal()}
            title={t('Tastenkürzel (?)', 'Keyboard shortcuts (?)')}
            aria-label={t('Tastenkürzel anzeigen', 'Show keyboard shortcuts')}
          >
            <Keyboard size={15} />
          </button>

          <button
            type="button"
            className="chrome-pill-btn profile-aa"
            onClick={() => dialogRef.current?.showModal()}
            title={t('Darstellung & Typographie', 'Display & Typography')}
            aria-label={t('Darstellungseinstellungen öffnen', 'Open display settings')}
          >
            Aa
          </button>
        </div>
      </header>

      {/* Native light-dismiss modal dialog for Typography Profile & Color Scheme */}
      <dialog
        ref={dialogRef}
        className="atlas-dialog"
        aria-labelledby="display-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-header">
          <h2 id="display-dialog-title">
            <Sparkles size={17} style={{ verticalAlign: '-2px', marginInlineEnd: '0.4rem' }} />
            {t('Darstellung · Profile & Farbschema', 'Display · Profiles & Color Scheme')}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label={t('Schließen', 'Close')}
          >
            <X size={18} />
          </button>
        </div>

        <div className="dialog-body">
          <div>
            <div className="division-label" style={{ marginBottom: '0.5rem' }}>
              {t('Typographie-Profil', 'Typography Profile')}
            </div>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {(
                [
                  {
                    id: 'atlas',
                    titleDe: 'Atlas (Standard)',
                    titleEn: 'Atlas (Default)',
                    descDe: 'Literata-Serif, moderne Orthographie, Zeilennummern & rechter Apparat.',
                    descEn: 'Literata serif, modern orthography, marginal line numbers & right apparatus.',
                  },
                  {
                    id: 'historisch',
                    titleDe: 'Historisch (Fraktur & Lang-ſ)',
                    titleEn: 'Historical (Fraktur & Long-ſ)',
                    descDe: 'Historische Fraktur-Überschriften, Old Standard Antiqua, „Seyn“ & Lang-ſ.',
                    descEn: 'Historical Fraktur display, Old Standard Antiqua, historical “Seyn” & long-ſ.',
                  },
                  {
                    id: 'barrierefrei',
                    titleDe: 'Barrierefrei (Atkinson Hyperlegible)',
                    titleEn: 'Accessible (Atkinson Hyperlegible)',
                    descDe: 'Hoher Kontrast, maximal unterscheidbare Zeichenformen, großzügiger Zeilenabstand.',
                    descEn: 'High contrast, maximally distinct letterforms, generous line spacing.',
                  },
                ] as Array<{
                  id: TypographyProfile;
                  titleDe: string;
                  titleEn: string;
                  descDe: string;
                  descEn: string;
                }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`work-row-btn${profile === opt.id ? ' active-pill' : ''}`}
                  style={
                    profile === opt.id
                      ? { borderColor: 'var(--accent-gold)', background: 'var(--accent-gold-soft)' }
                      : undefined
                  }
                  onClick={() => setProfile(opt.id)}
                >
                  <span className="work-title">{t(opt.titleDe, opt.titleEn)}</span>
                  <span className="work-meta">{t(opt.descDe, opt.descEn)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="division-label" style={{ marginBottom: '0.5rem' }}>
              {t('Farbschema (Tag · Auto · Nacht)', 'Color Scheme (Day · System · Night)')}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {(
                [
                  { id: 'system', de: 'Auto (System)', en: 'System (Auto)' },
                  { id: 'light', de: 'Tag (Pergament)', en: 'Day (Parchment)' },
                  { id: 'dark', de: 'Nacht (Minerva)', en: 'Night (Minerva)' },
                ] as Array<{ id: ColorSchemeMode; de: string; en: string }>
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  className={`btn${colorScheme === mode.id ? ' active-pill' : ''}`}
                  onClick={() => setColorScheme(mode.id)}
                >
                  {t(mode.de, mode.en)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="division-label" style={{ marginBottom: '0.5rem' }}>
              {t('Lesemodus (Sprache im Text)', 'Reading Text Mode')}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <button
                type="button"
                className={`btn${readingLang === 'de' ? ' active-pill' : ''}`}
                onClick={() => setReadingLang('de')}
              >
                {t('Nur Deutsch', 'German Only')}
              </button>
              <button
                type="button"
                className={`btn${readingLang === 'parallel' ? ' active-pill' : ''}`}
                onClick={() => setReadingLang('parallel')}
              >
                {t('Parallel DE + EN', 'Parallel DE + EN')}
              </button>
              <button
                type="button"
                className={`btn${readingLang === 'en' ? ' active-pill' : ''}`}
                onClick={() => setReadingLang('en')}
              >
                {t('Nur Englisch', 'English Only')}
              </button>
            </div>
          </div>
        </div>
      </dialog>

      {/* Keyboard Shortcuts Modal */}
      <dialog
        ref={shortcutsRef}
        className="atlas-dialog"
        aria-labelledby="shortcuts-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-header">
          <h2 id="shortcuts-dialog-title">
            <Keyboard size={17} style={{ verticalAlign: '-2px', marginInlineEnd: '0.4rem' }} />
            {t('Tastenkürzel', 'Keyboard Shortcuts')}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => shortcutsRef.current?.close()}
            aria-label={t('Schließen', 'Close')}
          >
            <X size={18} />
          </button>
        </div>
        <div className="dialog-body" style={{ gap: '0.55rem' }}>
          {[
            { kbd: '⌘K / /', de: 'Omnibox (Suche & Zitationssprung) fokussieren', en: 'Focus Omnibox (Search & Citation Jump)' },
            { kbd: '← / →', de: 'Im Textleser: Vorherige / Nächste Passage', en: 'In Reader: Previous / Next passage' },
            { kbd: 'f', de: 'Im Textleser: Fokus-Modus umschalten', en: 'In Reader: Toggle distraction-free Focus mode' },
            { kbd: '?', de: 'Diese Tastenkürzel-Übersicht öffnen', en: 'Open this keyboard shortcuts reference' },
            { kbd: 'Esc', de: 'Dialog, Menü oder Satzauswahl schließen', en: 'Close dialog, drawer, or sentence selection' },
          ].map((row) => (
            <div
              key={row.kbd}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.45rem 0',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: '0.88rem',
              }}
            >
              <span>{t(row.de, row.en)}</span>
              <span className="omnibox-kbd" style={{ fontSize: '0.8rem', padding: '0.18rem 0.5rem' }}>
                {row.kbd}
              </span>
            </div>
          ))}
        </div>
      </dialog>
    </>
  );
};
