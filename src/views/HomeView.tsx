import React, { useState } from 'react';
import { Columns2, Compass, Database, Library, MessageSquareText, RefreshCw } from 'lucide-react';
import { MOTTOS, WORKS } from '../data/corpus';
import { useAtlas } from '../context/AtlasContext';
import { Omnibox } from '../components/Omnibox';

export const HomeView: React.FC = () => {
  const { navigate, openPassage, openFullVolumePage, t } = useAtlas();
  const [mottoIdx, setMottoIdx] = useState(0);
  const motto = MOTTOS[mottoIdx];

  const divI = WORKS.filter((w) => w.division === 'I');
  const divII = WORKS.filter((w) => w.division === 'II');
  const divIII = WORKS.filter((w) => w.division === 'III');

  return (
    <main className="home-view">
      {/* Subtle Minerva Dusk / Dialectical Circle of Circles Backdrop */}
      <div className="home-backdrop" aria-hidden="true">
        <svg
          viewBox="0 0 1440 560"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <radialGradient id="minervaGlow" cx="50%" cy="28%" r="55%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.14" />
              <stop offset="60%" stopColor="var(--accent-prussian)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="560" fill="url(#minervaGlow)" />
          <g stroke="var(--accent-gold)" strokeOpacity="0.16" strokeWidth="1">
            <circle cx="720" cy="210" r="140" />
            <circle cx="720" cy="210" r="240" strokeDasharray="3 6" />
            <circle cx="720" cy="210" r="350" />
            <circle cx="580" cy="210" r="110" strokeOpacity="0.1" />
            <circle cx="860" cy="210" r="110" strokeOpacity="0.1" />
            <path d="M720 35 L872 298 L568 298 Z" strokeOpacity="0.14" />
            <line x1="120" y1="210" x2="1320" y2="210" strokeOpacity="0.08" />
            <line x1="720" y1="10" x2="720" y2="490" strokeOpacity="0.08" />
          </g>
        </svg>
      </div>

      <section className="home-hero">
        <div className="hero-crest-badge">
          <span>
            {t(
              '52°31′ N · BERLIN · 9 VOLLTEXT-BÄNDE · 4.268 SEITEN · 1.261.034 WÖRTER',
              '52°31′ N · BERLIN · 9 COMPLETE VOLUMES · 4,268 PAGES · 1,261,034 WORDS'
            )}
          </span>
        </div>

        <h1 className="hero-title">Hegel Atlas</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            type="button"
            className="hero-motto-card"
            onClick={() => openPassage(motto.passageId)}
            title={t('Im Text öffnen', 'Open in reader')}
          >
            <p className="hero-motto-quote" lang={t('de', 'en')}>
              „{t(motto.quoteDe, motto.quoteEn)}“
            </p>
            <span className="hero-motto-cite">{motto.citation}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMottoIdx((i) => (i + 1) % MOTTOS.length)}
            title={t('Nächstes Motto', 'Next motto')}
            aria-label={t('Nächstes Motto anzeigen', 'Show next motto')}
          >
            <RefreshCw size={15} />
          </button>
        </div>

        <Omnibox />

        <div className="hero-quick-chips">
          {[
            { label: 'GW 9:109 · Herrschaft & Knechtschaft', action: () => openPassage('phg-hk-1') },
            { label: 'Kant ↔ Hegel (AA 4:421 / PR)', action: () => navigate('synoptic', 'kant-hegel') },
            { label: 'WdL 1812 vs. 1832', action: () => navigate('synoptic', 'wdl-1812-1832') },
            { label: 'Enz § 88 Z · Werden', action: () => openPassage('enz-88-z') },
            { label: t('Zeitleiste 1770–1831', 'Timeline 1770–1831'), action: () => navigate('timeline') },
            { label: t('Aufhebung (Lexikon)', 'Aufhebung (Lexicon)'), action: () => navigate('lexicon', 'aufhebung') },
          ].map((chip) => (
            <button key={chip.label} type="button" className="chip-btn" onClick={chip.action}>
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      <div className="home-content">
        {/* Flagship Hegel-Specific Instruments (Beyond Kant Atlas) */}
        <section className="atlas-card" aria-labelledby="instruments-heading">
          <div className="section-heading-row">
            <h2 id="instruments-heading">
              {t('Hegels Systeme & Instrumente', 'Hegel’s Systems & Instruments')}
            </h2>
            <span className="section-sub">
              {t(
                '100 % offen · keine Anmeldung · GW + TWA + § Konkordanz',
                '100% open · no login walls · GW + TWA + § concordance'
              )}
            </span>
          </div>

          <div className="feature-cards-grid">
            <button
              type="button"
              className="feature-card"
              onClick={() => openFullVolumePage('phg-1807-de', 1)}
            >
              <span className="feature-badge gold">
                {t('4.268 SEITEN · 1.261.034 WÖRTER', '4,268 PAGES · 1,261,034 WORDS')}
              </span>
              <h3>
                <Database size={17} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
                {t('Ungekürzte Volltext-Bände', 'Unabridged Full-Text Volumes')}
              </h3>
              <p>
                {t(
                  'Blättern & durchsuchen Sie 9 vollständige gemeinfreie Ausgaben: Phänomenologie (1807), Große Logik I & II, Enzyklopädie & Geschichte der Philosophie I–III.',
                  'Read and search 9 complete public-domain volumes: Phenomenology (1807), Science of Logic I & II, Encyclopedia & History of Philosophy I–III.'
                )}
              </p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => navigate('synoptic', 'wdl-1812-1832')}
            >
              <span className="feature-badge terracotta">1812 ↔ 1832 · 1817 ↔ 1830</span>
              <h3>
                <Columns2 size={17} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
                {t('Synoptische Doppelseite', 'Synoptic Open-Book Diff')}
              </h3>
              <p>
                {t(
                  'Seinslogik 1812 vs. 1832, Heidelberger vs. Berliner Enzyklopädie (1817/1827/1830) und PhG vs. Enz mit Wort-Diff.',
                  'Science of Logic 1812 vs. 1832, Heidelberg vs. Berlin Encyclopedia (1817/1827/1830), and PhG vs. Enz with live word-diff.'
                )}
              </p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => navigate('system')}
            >
              <span className="feature-badge prussian">LOGIK · NATUR · GEIST</span>
              <h3>
                <Compass size={17} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
                {t('Dialektischer System-Atlas', 'Dialectical System Atlas')}
              </h3>
              <p>
                {t(
                  'Interaktiver Systemgraph aller Triaden (Unmittelbarkeit → Negation → Aufhebung) mit Pfadfinder zwischen beliebigen Begriffen.',
                  'Interactive graph of Hegel’s triads (Immediacy → Negation → Sublation) with shortest dialectical pathfinding.'
                )}
              </p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => navigate('lexicon', 'aufhebung')}
            >
              <span className="feature-badge gold">DE ↔ EN · 24 KERNBEGRIFFE</span>
              <h3>
                <Library size={17} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
                {t('Spekulatives Lexikon', 'Speculative Lexicon')}
              </h3>
              <p>
                {t(
                  'Hegels Grundbegriffe mit Übersetzer-Matrix (Miller, Pinkard, di Giovanni, Nisbet) und Werk-Häufigkeitsdiagrammen.',
                  'Core speculative terms with translator comparison matrix (Miller, Pinkard, di Giovanni, Nisbet) and corpus frequency charts.'
                )}
              </p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => navigate('ask')}
            >
              <span className="feature-badge sage">STELLENBASIERT · OFFLINE</span>
              <h3>
                <MessageSquareText size={17} style={{ verticalAlign: '-3px', marginInlineEnd: '0.4rem' }} />
                {t('Quellengestützte Fragen', 'Citation-Grounded Ask')}
              </h3>
              <p>
                {t(
                  'Stellen Sie Fragen zu Hegels Werk — Auskunft und Erörterung mit direkten Primärstellen und Klick-Zitaten.',
                  'Ask conceptual questions — concise or in-depth answers strictly grounded in retrieved primary passages.'
                )}
              </p>
            </button>
          </div>
        </section>

        {/* Werkausgabe / Divisions I–III */}
        <section className="atlas-card" aria-labelledby="volumes-heading">
          <div className="section-heading-row">
            <h2 id="volumes-heading">
              {t('Werkausgabe · Bände nach Abteilungen', 'Collected Works · Volumes by Division')}
            </h2>
            <span className="section-sub">
              {t(
                'Gesammelte Werke (GW) & Theorie-Werkausgabe (TWA 1–20) — Haupttext, Anmerkungen & Zusätze',
                'Gesammelte Werke (GW) & Suhrkamp TWA (1–20) — Main text, Remarks & Lecture Additions'
              )}
            </span>
          </div>

          <div className="divisions-grid">
            <div className="division-col">
              <div className="division-label">
                {t('I · Frühe & Jenaer Schriften (1801–1806)', 'I · Early & Jena Writings (1801–1806)')}
              </div>
              {divI.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.titleDe, w.titleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.6rem',
                  fontSize: '0.82rem',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {t(
                  'Tipp: Öffnen Sie jede Textstelle im Split-Modus („Daneben öffnen“), um Jenaer Erstfassungen direkt neben den Berliner Vorlesungen zu lesen.',
                  'Tip: Open any parallel reference in Split Mode (“Open beside”) to read Jena formulations side-by-side with mature Berlin lectures.'
                )}
              </div>
            </div>

            <div className="division-col">
              <div className="division-label">
                {t('II · Die vier Hauptwerke (1807–1832)', 'II · The Four Major Works (1807–1832)')}
              </div>
              {divII.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.titleDe, w.titleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
            </div>

            <div className="division-col">
              <div className="division-label">
                {t('III · Berliner Vorlesungen (1820–1831)', 'III · Berlin Lectures (1820–1831)')}
              </div>
              {divIII.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.titleDe, w.titleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
