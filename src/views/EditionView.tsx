import React, { useState } from 'react';
import { Check, Code2, Copy, FileText, Sparkles } from 'lucide-react';
import { PASSAGES } from '../data/corpus';
import { formatCitation, type CitationFormat } from '../engines/citationEngine';
import { useAtlas } from '../context/AtlasContext';

const TEI_SEGMENTS = [
  {
    id: 'pb',
    print: '[GW 9:109 · TWA 3:145]',
    xml: '<pb ed="GW" n="9:109"/><pb ed="TWA" n="3:145"/>',
    descDe: 'Kanonische Doppel-Paginierung: verankert jede Stelle gleichzeitig in den Gesammelten Werken (GW) und der Theorie-Werkausgabe (TWA).',
    descEn: 'Canonical dual pagination: anchors every passage simultaneously in Gesammelte Werke (GW) and Suhrkamp TWA.',
  },
  {
    id: 'term',
    print: 'Selbstbewußtsein',
    xml: '<term ref="#geist" norm="Selbstbewußtsein">Selbſtbewußtſeyn</term>',
    descDe: 'Semantische Begriffsauszeichnung mit historischer Erstausgaben-Orthographie und Verknüpfung ins Spekulative Lexikon.',
    descEn: 'Semantic term markup preserving first-edition orthography alongside normalized search lemma and Speculative Lexicon link.',
  },
  {
    id: 'hi',
    print: 'an und für sich',
    xml: '<hi rendition="#g">an und für ſich</hi>',
    descDe: 'Hegels originaler Sperrdruck (Hervorhebung) wird strukturtreu ausgezeichnet und profilabhängig als Sperrung oder Kursive dargestellt.',
    descEn: 'Hegel’s original letter-spaced emphasis (Sperrdruck) is preserved structurally and rendered according to the active typography profile.',
  },
  {
    id: 'zusatz',
    print: 'Zusatz (Vorlesungsnachschrift)',
    xml: '<note type="zusatz" resp="#henning" cert="high">…</note>',
    descDe: 'Klare philologische Trennung zwischen Hegels selbst publiziertem Haupttext/Anmerkungen und den postumen Vorlesungs-Zusätzen seiner Schüler.',
    descEn: 'Strict philological separation between Hegel’s own published main text/remarks and posthumous student lecture Additions (Zusätze).',
  },
];

export const EditionView: React.FC = () => {
  const { profile, setProfile, showToast, t } = useAtlas();
  const [activeTeiId, setActiveTeiId] = useState<string>('pb');
  const [selectedPassageId, setSelectedPassageId] = useState<string>('pr-vor-2');
  const [citeFormat, setCiteFormat] = useState<CitationFormat>('footnote-de');

  const activeTei = TEI_SEGMENTS.find((s) => s.id === activeTeiId) ?? TEI_SEGMENTS[0];
  const samplePassage = PASSAGES.find((p) => p.id === selectedPassageId) ?? PASSAGES[0];
  const generatedCitation = formatCitation(samplePassage, citeFormat);

  return (
    <main className="synoptic-view">
      <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <h1 style={{ fontSize: '1.6rem', margin: 0 }}>
          <FileText size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
          {t('Die Edition · Prinzipien, TEI-XML & Zitierwerkzeug', 'The Edition · Principles, TEI-XML & Citation Tool')}
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-secondary)', maxWidth: '68ch', lineHeight: 1.65 }}>
          {t(
            'Hegel Atlas verbindet zeilengenaue Philologie mit den besonderen Anforderungen des hegelschen Systems: Mehrfachauflagen (WdL 1812/1832, Enzyklopädie 1817/1827/1830), die klare Unterscheidung von Haupttext, Anmerkung und Vorlesungs-Zusatz sowie eine interaktive Kartographie dialektischer Übergänge.',
            'Hegel Atlas unites line-accurate digital philology with the distinctive demands of Hegel’s system: multi-edition synoptic comparison (Logic 1812/1832, Encyclopedia 1817/1827/1830), transparent separation of Main Text, Remarks, and student lecture Additions, and interactive mapping of dialectical transitions.'
          )}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))', gap: '0.75rem', marginTop: '0.3rem' }}>
          {[
            {
              de: '100 % offen ohne Anmeldung',
              en: '100% open with zero login walls',
            },
            {
              de: 'Doppelte Konkordanz: GW + TWA + §',
              en: 'Dual concordance: GW + TWA + §',
            },
            {
              de: 'Klare Kennzeichnung von Zusätzen (Z)',
              en: 'Clear attribution of student Zusätze (Z)',
            },
            {
              de: '3 Typographie-Profile inkl. Barrierefreiheit',
              en: '3 Typography profiles incl. Hyperlegible',
            },
          ].map((pledge) => (
            <div
              key={pledge.de}
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.65rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.86rem',
                fontWeight: 600,
              }}
            >
              <Check size={15} style={{ color: 'var(--accent-sage)', flexShrink: 0 }} />
              <span>{t(pledge.de, pledge.en)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Print vs. TEI-XML Inspector (inspired by Kant Atlas /edition) */}
      <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>
          <Code2 size={18} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
          {t('Interaktiver Druck-vs.-TEI-XML-Inspektor', 'Interactive Print-vs.-TEI-XML Inspector')}
        </h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {TEI_SEGMENTS.map((seg) => (
            <button
              key={seg.id}
              type="button"
              className={`btn btn-sm${activeTeiId === seg.id ? ' active-pill' : ''}`}
              onClick={() => setActiveTeiId(seg.id)}
              onMouseEnter={() => setActiveTeiId(seg.id)}
            >
              {seg.print}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'var(--bg-sheet)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '1rem' }}>
            <div className="division-label" style={{ marginBottom: '0.35rem' }}>
              {t('Lesedarstellung', 'Rendered Reading View')}
            </div>
            <div style={{ fontFamily: 'var(--font-reading)', fontSize: '1.1rem' }}>{activeTei.print}</div>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {t(activeTei.descDe, activeTei.descEn)}
            </p>
          </div>
          <div style={{ background: 'var(--bg-chrome)', color: '#e6edf8', borderRadius: 'var(--radius-sm)', padding: '1rem' }}>
            <div className="division-label" style={{ marginBottom: '0.35rem', color: '#d8ad56' }}>
              TEI P5 / DTABf Auszeichnung
            </div>
            <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.84rem', whiteSpace: 'pre-wrap' }}>
              {activeTei.xml}
            </pre>
          </div>
        </div>
      </section>

      {/* Live 3-Profile Switcher + 4-Format Citation Generator */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(20rem, 1fr))', gap: '1.1rem' }}>
        <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>
            <Sparkles size={17} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} />
            {t('Live-Profilumschalter', 'Live Typography Profiles')}
          </h2>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(['atlas', 'historisch', 'barrierefrei'] as const).map((p) => (
              <button
                key={p}
                type="button"
                className={`btn btn-sm${profile === p ? ' active-pill' : ''}`}
                onClick={() => setProfile(p)}
              >
                {p === 'atlas' ? 'Atlas' : p === 'historisch' ? 'Historisch (Fraktur)' : 'Barrierefrei'}
              </button>
            ))}
          </div>
          <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: 'var(--reading-size)', lineHeight: 'var(--reading-leading)', background: 'var(--bg-sheet)', padding: '0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            „Die Eule der Minerva beginnt erst mit der einbrechenden Dämmerung ihren Flug.“
          </p>
        </section>

        <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>
            {t('4-Formate Zitiergenerator', '4-Format Citation Generator')}
          </h2>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <select
              value={selectedPassageId}
              onChange={(e) => setSelectedPassageId(e.target.value)}
              style={{
                flex: 1,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.35rem 0.55rem',
                fontSize: '0.84rem',
              }}
            >
              {PASSAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.ref.gw} — {p.titleDe}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {(['intext', 'footnote-de', 'footnote-en', 'bibtex'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                className={`btn btn-sm${citeFormat === fmt ? ' active-pill' : ''}`}
                onClick={() => setCiteFormat(fmt)}
              >
                {fmt}
              </button>
            ))}
          </div>
          <pre
            style={{
              margin: 0,
              padding: '0.7rem',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              whiteSpace: 'pre-wrap',
            }}
          >
            {generatedCitation}
          </pre>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            style={{ alignSelf: 'flex-start' }}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(generatedCitation);
              } catch {}
              showToast(t('Zitation in Zwischenablage kopiert', 'Citation copied to clipboard'));
            }}
          >
            <Copy size={13} />
            {t('Kopieren', 'Copy')}
          </button>
        </section>
      </div>

      {/* Colophon, Sources & Attribution */}
      <section className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>
          {t('Kolophon, Quellen & Lizenzen', 'Colophon, Sources & Licenses')}
        </h2>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
          {t(
            'Alle Volltext-Ausgaben (9 Bände · 4.268 Seiten · 1.261.034 Wörter) stammen aus gemeinfreien historischen Ausgaben über Project Gutenberg und Projekt-DE (G. W. F. Hegel 1807–1832; englische Übersetzungen von William Wallace 1892/1894 und E. S. Haldane 1892–1896). Die parallelen englischen Kurzübertragungen im kuratierten Atlas-Modus sind eigenständige Übertragungen von Hegel Atlas.',
            'All 9 unabridged full-text volumes (4,268 pages · 1,261,034 words) are ingested from public-domain editions via Project Gutenberg and Projekt-DE (G. W. F. Hegel 1807–1832; historical English translations by William Wallace 1892/1894 and E. S. Haldane 1892–1896). Curated parallel English renderings are original Hegel Atlas translations.'
          )}
        </p>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
          {t(
            'Typographie: Literata, Old Standard TT, UnifrakturMaguntia, Atkinson Hyperlegible Next, Source Sans 3 und IBM Plex Mono (SIL OFL 1.1). Inspiriert von Kant Atlas. Verwandte Projekte: ',
            'Typography: Literata, Old Standard TT, UnifrakturMaguntia, Atkinson Hyperlegible Next, Source Sans 3, and IBM Plex Mono (SIL OFL 1.1). Inspired by Kant Atlas. Companion projects: '
          )}
          <a href="https://autio.github.io/projects/scienceoflogic/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }}>
            Hegel Wheel (Logic) ↗
          </a>
          {' · '}
          <a href="https://autio.github.io/projects/phenomenologyofspirit/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }}>
            Phenomenology Diagram ↗
          </a>
          {' · '}
          <a href="https://autio.github.io/projects/encyclopaediadiagram/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }}>
            Encyclopedia Diagram ↗
          </a>
        </p>
      </section>
    </main>
  );
};
