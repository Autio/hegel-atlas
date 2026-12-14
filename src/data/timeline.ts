export interface TimelineStation {
  id: string;
  city: string;
  years: string;
  phaseDe: string;
  phaseEn: string;
  headlineDe: string;
  headlineEn: string;
  summaryDe: string;
  summaryEn: string;
  keyFigures: string[];
  works: Array<{ siglum: string; label: string; passageId: string }>;
  concepts: string[];
  mottoDe?: string;
}

export const HEGEL_TIMELINE: TimelineStation[] = [
  {
    id: 'stuttgart-tuebingen',
    city: 'Stuttgart & Tübingen',
    years: '1770–1793',
    phaseDe: 'Jugend & Tübinger Stift',
    phaseEn: 'Youth & Tübingen Seminary',
    headlineDe: 'Wohngemeinschaft mit Hölderlin und Schelling · Freiheitsbaum 1789',
    headlineEn: 'Roommates with Hölderlin & Schelling · French Revolution',
    summaryDe:
      'Am 27. August 1770 in Stuttgart geboren, teilt Hegel im Tübinger Stift ein Zimmer mit Friedrich Hölderlin und Friedrich Wilhelm Joseph Schelling. Die Französische Revolution elektrisiert das Trio („Reich Gottes“, „Vernunft und Freiheit“).',
    summaryEn:
      'Born in Stuttgart on August 27, 1770, Hegel shares a room at the Tübinger Stift with the poet Friedrich Hölderlin and the philosopher F. W. J. Schelling. The French Revolution becomes their lifelong watchword of freedom.',
    keyFigures: ['Friedrich Hölderlin', 'F. W. J. Schelling', 'Jean-Jacques Rousseau'],
    works: [{ siglum: 'PhG', label: 'Späteres Echo: Absolute Freiheit & Schrecken', passageId: 'phg-terror-1' }],
    concepts: ['freiheit', 'geist'],
    mottoDe: '„Reich Gottes!“ — Losung der Tübinger Freunde',
  },
  {
    id: 'bern-frankfurt',
    city: 'Bern & Frankfurt',
    years: '1793–1800',
    phaseDe: 'Hauslehrer & Frühe Theologische Schriften',
    phaseEn: 'Tutor & Early Theological Writings',
    headlineDe: 'Liebe, Leben und die Kritik bloßer Positivität',
    headlineEn: 'Love, Life, and the Critique of Dead Positivity',
    summaryDe:
      'Als Hauslehrer in Bern und (durch Hölderlins Vermittlung) in Frankfurt untersucht Hegel das Verhältnis von lebendiger Sittlichkeit, Kantischer Pflicht und religiöser Entfremdung. Erste Keime der Dialektik als „Verbindung der Verbindung und der Nichtverbindung“.',
    summaryEn:
      'Working as a private tutor in Bern and (through Hölderlin) in Frankfurt, Hegel contrasts living community against cold legalism and Kantian duty—forging early seeds of dialectic as the union of union and non-union.',
    keyFigures: ['Friedrich Hölderlin', 'Immanuel Kant', 'Lessing'],
    works: [{ siglum: 'Diff', label: 'Übergang zur Differenzschrift (1801)', passageId: 'diff-1' }],
    concepts: ['entfremdung', 'sittlichkeit', 'moralitaet'],
  },
  {
    id: 'jena',
    city: 'Jena',
    years: '1801–1807',
    phaseDe: 'Jenaer Durchbruch & Phänomenologie des Geistes',
    phaseEn: 'Jena Breakthrough & Phenomenology of Spirit',
    headlineDe: '„Den Kaiser — diese Weltseele — sah ich durch die Stadt zum Rekognoszieren hinausreiten“',
    headlineEn: 'Napoleon at the Battle of Jena · Completing the Phenomenology under Cannon Fire',
    summaryDe:
      'Hegel habilitiert sich in Jena, publiziert die Differenzschrift (1801) und Glauben und Wissen (1802) und vollendet in den Tagen der Schlacht bei Jena (Oktober 1806) sein bahnbrechendes Hauptwerk: die Phänomenologie des Geistes (1807).',
    summaryEn:
      'Hegel publishes the Difference Essay (1801) and Faith and Knowledge (1802), sees Napoleon ride through Jena (“the world-soul on horseback”), and finishes the Phenomenology of Spirit (1807) amid the Battle of Jena.',
    keyFigures: ['Napoleon Bonaparte', 'F. W. J. Schelling', 'J. W. von Goethe'],
    works: [
      { siglum: 'Diff', label: 'Differenzschrift (1801)', passageId: 'diff-1' },
      { siglum: 'PhG', label: 'Phänomenologie: Vorrede (§ 20)', passageId: 'phg-vor-1' },
      { siglum: 'PhG', label: 'Herrschaft und Knechtschaft (§ 178)', passageId: 'phg-hk-1' },
    ],
    concepts: ['anerkennung', 'negativitaet', 'absolutes-wissen', 'spekulativ'],
    mottoDe: '„Das Wahre ist das Ganze.“',
  },
  {
    id: 'nuernberg',
    city: 'Nürnberg',
    years: '1808–1816',
    phaseDe: 'Gymnasialrektorat & Wissenschaft der Logik',
    phaseEn: 'Gymnasium Rector & Science of Logic',
    headlineDe: 'Die Große Logik (Sein 1812 · Wesen 1813 · Begriff 1816)',
    headlineEn: 'The Science of Logic (Being 1812 · Essence 1813 · Concept 1816)',
    summaryDe:
      'Als Rektor des Ägidiengymnasiums in Nürnberg heiratet Hegel Marie von Tucher und verfaßt sein monumentalstes spekulatives Werk — die dreibändige Wissenschaft der Logik, die das gesamte Kategoriengefüge des reinen Denkens entfaltet.',
    summaryEn:
      'While serving as headmaster of the Nuremberg Gymnasium and marrying Marie von Tucher, Hegel writes his monumental three-volume Science of Logic, deriving the complete architecture of pure thought.',
    keyFigures: ['Marie von Tucher', 'Friedrich Immanuel Niethammer'],
    works: [
      { siglum: 'WdL', label: 'Sein – Nichts – Werden (1812/32)', passageId: 'wdl-snw-1' },
      { siglum: 'WdL', label: 'Der Widerspruch (1813)', passageId: 'wdl-wid-1' },
      { siglum: 'WdL', label: 'Die absolute Idee (1816)', passageId: 'wdl-idee-1' },
    ],
    concepts: ['sein-nichts-werden', 'aufhebung', 'widerspruch', 'begriff', 'unendlichkeit'],
  },
  {
    id: 'heidelberg',
    city: 'Heidelberg',
    years: '1816–1818',
    phaseDe: 'Rückkehr an die Universität & Erste Enzyklopädie',
    phaseEn: 'Return to University & First Encyclopedia',
    headlineDe: 'Heidelberger Enzyklopädie (1817): Das Gesamtsystem in Paragraphen',
    headlineEn: 'Heidelberg Encyclopedia (1817): The Complete System in Paragraphs',
    summaryDe:
      'Auf seinen ersten ordentlichen Lehrstuhl nach Heidelberg berufen, entwirft Hegel als Vorlesungsgrundriß die erste Auflage der Enzyklopädie der philosophischen Wissenschaften (Logik · Natur · Geist) und hält seine ersten Ästhetik- und Rechtsvorlesungen.',
    summaryEn:
      'Appointed to his first full professorship in Heidelberg, Hegel publishes the first edition of the Encyclopedia of the Philosophical Sciences (1817), uniting Logic, Nature, and Spirit in one systematic outline.',
    keyFigures: ['Friedrich Creuzer', 'Karl Daub'],
    works: [
      { siglum: 'Enz', label: 'Enzyklopädie § 15: Kreis von Kreisen', passageId: 'enz-15' },
      { siglum: 'Enz', label: 'Die drei Seiten des Logischen (§ 79–82)', passageId: 'enz-79' },
    ],
    concepts: ['idee', 'verstand', 'vernunft'],
  },
  {
    id: 'berlin',
    city: 'Berlin',
    years: '1818–1831',
    phaseDe: 'Berliner Lehrstuhl, Rechtsphilosophie & Große Vorlesungen',
    phaseEn: 'Berlin Chair, Philosophy of Right & Grand Lectures',
    headlineDe: 'Rechtsphilosophie (1820), Enzyklopädie (1827/30) & die großen Vorlesungszyklen',
    headlineEn: 'Philosophy of Right (1820), Mature Encyclopedia & Berlin Lecture Cycles',
    summaryDe:
      'Als Nachfolger Fichtes in Berlin wird Hegel zur prägenden philosophischen Gestalt Europas. Er veröffentlicht die Grundlinien der Philosophie des Rechts (1820/21), erweitert die Enzyklopädie (1827/1830), überarbeitet die Seinslogik (1832) und hält die weltberühmten Vorlesungen über Geschichte, Ästhetik, Religion und Geschichte der Philosophie. Er stirbt am 14. November 1831 in Berlin.',
    summaryEn:
      'Succeeding Fichte in Berlin, Hegel becomes Europe’s preeminent philosopher: publishing the Philosophy of Right (1820/21), revising the Encyclopedia (1827/1830) and Logic (1832), and delivering legendary lectures on History, Art, Religion, and the History of Philosophy until his death on November 14, 1831.',
    keyFigures: ['Eduard Gans', 'H. G. Hotho', 'K. L. Michelet', 'Leopold von Henning'],
    works: [
      { siglum: 'PR', label: 'Vorrede: Eule der Minerva (1820)', passageId: 'pr-vor-2' },
      { siglum: 'PR', label: 'Sittlichkeit & Staat (§ 142, § 257)', passageId: 'pr-142' },
      { siglum: 'VPG', label: 'List der Vernunft (1822–31)', passageId: 'vpg-2' },
      { siglum: 'VA', label: 'Sinnliches Scheinen der Idee', passageId: 'va-1' },
    ],
    concepts: ['wirklichkeit', 'sittlichkeit', 'list-der-vernunft', 'sinnliches-scheinen'],
    mottoDe: '„Die Eule der Minerva beginnt erst mit der einbrechenden Dämmerung ihren Flug.“',
  },
];
