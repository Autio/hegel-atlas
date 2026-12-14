export type UILang = 'de' | 'en';
export type ReadingLang = 'de' | 'en' | 'parallel';
export type TypographyProfile = 'historisch' | 'atlas' | 'barrierefrei';
export type ColorSchemeMode = 'system' | 'light' | 'dark';

export type WorkDivision = 'I' | 'II' | 'III';
export type HegelPeriod = 'frankfurt' | 'jena' | 'nuernberg' | 'heidelberg' | 'berlin';
export type TextLayer = 'haupttext' | 'anmerkung' | 'zusatz' | 'vorrede';

export type RouteView =
  | 'home'
  | 'reader'
  | 'volumes'
  | 'autio-gemini'
  | 'synoptic'
  | 'system'
  | 'timeline'
  | 'search'
  | 'lexicon'
  | 'ask'
  | 'notes'
  | 'edition';

export interface EditionRef {
  /** Gesammelte Werke, e.g. "GW 9:109" */
  gw: string;
  /** Suhrkamp Theorie-Werkausgabe, e.g. "TWA 3:145" */
  twa: string;
  /** Paragraph / Section number, e.g. "§ 178" or "M § 178" */
  paragraph?: string;
  /** Line range within canonical page */
  lines?: string;
  /** Edition year of witness */
  year: number;
}

export interface ApparatusNote {
  id: string;
  kind: 'lesart' | 'erlaeuterung' | 'verweis' | 'zusatz-quelle';
  label: string;
  lemma?: string;
  textDe: string;
  textEn: string;
  witness?: string;
  targetPassageId?: string;
}

export interface ParallelRef {
  targetPassageId: string;
  relation: 'aufhebung' | 'vorstufe' | 'parallele' | 'kontrast' | 'maschinell';
  noteDe: string;
  noteEn: string;
  similarity?: number;
}

export interface Passage {
  id: string;
  workId: string;
  sectionId: string;
  titleDe: string;
  titleEn: string;
  layer: TextLayer;
  ref: EditionRef;
  /** Canonical line start number for marginalia */
  lineStart: number;
  /** German primary text (modern orthography, optionally transformed for historical Fraktur/long-s) */
  textDe: string;
  /** Historical spelling variant if notable (e.g. Seyn, Bewußtseyn) */
  historicalDe?: string;
  /** Scholarly English translation */
  textEn: string;
  /** Key concepts appearing in this passage (lexicon IDs) */
  concepts: string[];
  /** Editorial apparatus */
  apparatus?: ApparatusNote[];
  /** Parallel passages across the Hegel corpus */
  parallels?: ParallelRef[];
  /** Optional witness attribution for Zusätze / Lectures */
  witness?: string;
}

export interface Section {
  id: string;
  workId: string;
  titleDe: string;
  titleEn: string;
  breadcrumbDe: string;
  breadcrumbEn: string;
  refLabel: string;
  passageIds: string[];
}

export interface Work {
  id: string;
  siglum: string;
  division: WorkDivision;
  twaVol: string;
  gwVol: string;
  year: number;
  yearLabel: string;
  period: HegelPeriod;
  titleDe: string;
  titleEn: string;
  shortTitleDe: string;
  shortTitleEn: string;
  place: string;
  descriptionDe: string;
  descriptionEn: string;
  /** Accent color token key */
  accent: string;
  sections: Section[];
}

export interface SynopticColumn {
  editionLabel: string;
  year: string;
  ref: string;
  accent: 'terracotta' | 'prussian' | 'gold';
  textDe: string;
  textEn: string;
  layerNote?: string;
}

export interface SynopticUnit {
  id: string;
  datasetId:
    | 'wdl-1812-1832'
    | 'enz-1817-1827-1830'
    | 'herrschaft-knechtschaft'
    | 'kant-hegel'
    | 'autio-gemini-2026';
  titleDe: string;
  titleEn: string;
  commentaryDe: string;
  commentaryEn: string;
  linkedPassageId: string;
  columns: SynopticColumn[];
}

export interface SystemNode {
  id: string;
  domain: 'logik' | 'natur' | 'geist' | 'phaenomenologie';
  level: 1 | 2 | 3;
  x: number;
  y: number;
  labelDe: string;
  labelEn: string;
  ref: string;
  passageId?: string;
  lexiconId?: string;
  triad: {
    moment1De: string;
    moment1En: string;
    moment2De: string;
    moment2En: string;
    moment3De: string;
    moment3En: string;
  };
  summaryDe: string;
  summaryEn: string;
  nextIds: string[];
  prevIds: string[];
}

export interface TranslationComparison {
  translator: string;
  work: string;
  rendering: string;
  note?: string;
}

export interface LexiconEntry {
  id: string;
  termDe: string;
  termEn: string;
  variants: string[];
  category: 'logik' | 'geist' | 'methode' | 'recht' | 'aesthetik';
  shortDefDe: string;
  shortDefEn: string;
  speculativeDe: string;
  speculativeEn: string;
  distinctionDe: string;
  distinctionEn: string;
  translations: TranslationComparison[];
  relatedIds: string[];
  keyPassageIds: string[];
}

export interface ReaderTab {
  id: string;
  passageId: string;
  workId: string;
}

export type HighlightColor = 'gold' | 'prussian' | 'terracotta' | 'sage';

export interface UserHighlight {
  id: string;
  passageId: string;
  sentenceIndex: number;
  text: string;
  citation: string;
  color: HighlightColor;
  createdAt: number;
}

export interface UserNote {
  id: string;
  passageId: string;
  citation: string;
  quote?: string;
  body: string;
  tags: string[];
  createdAt: number;
}

export interface UserBookmark {
  passageId: string;
  citation: string;
  title: string;
  createdAt: number;
}

export interface SearchQueryOptions {
  query: string;
  workIds: string[];
  layers: TextLayer[];
  periods: HegelPeriod[];
  yearMin: number;
  yearMax: number;
  langScope: 'de' | 'en' | 'both';
  normalizeSpelling: boolean;
  caseSensitive: boolean;
  mustInclude?: string;
  exactPhrase?: string;
  anyOf?: string;
  exclude?: string;
  nearTerm?: string;
  nearDistance?: number;
  displayMode: 'kwic' | 'line' | 'sentence' | 'paragraph';
  sortBy: 'edition' | 'year' | 'relevance';
}
