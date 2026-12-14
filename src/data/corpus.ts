import { PASSAGES_PART_1 } from './passagesPart1';
import { PASSAGES_PART_2 } from './passagesPart2';
import { PASSAGES_PART_3 } from './passagesPart3';
import { WORKS, WORKS_BY_ID } from './works';
import type { Passage } from '../types/hegel';

export { WORKS, WORKS_BY_ID };

export const PASSAGES: Passage[] = [...PASSAGES_PART_1, ...PASSAGES_PART_2, ...PASSAGES_PART_3];

export const PASSAGES_BY_ID: Record<string, Passage> = Object.fromEntries(
  PASSAGES.map((p) => [p.id, p])
);

export interface Motto {
  quoteDe: string;
  quoteEn: string;
  citation: string;
  passageId: string;
}

export const MOTTOS: Motto[] = [
  {
    quoteDe: 'Die Eule der Minerva beginnt erst mit der einbrechenden Dämmerung ihren Flug.',
    quoteEn: 'The owl of Minerva begins its flight only with the falling of dusk.',
    citation: 'PR Vorrede · GW 14,1:16 · TWA 7:28',
    passageId: 'pr-vor-2',
  },
  {
    quoteDe: 'Das Wahre ist das Ganze. Das Ganze aber ist nur das durch seine Entwicklung sich vollendende Wesen.',
    quoteEn: 'The true is the whole. Yet the whole is nothing other than the essence completing itself through its development.',
    citation: 'PhG Vorrede · GW 9:19 · TWA 3:24',
    passageId: 'phg-vor-1',
  },
  {
    quoteDe: 'Ich, das Wir, und Wir, das Ich ist.',
    quoteEn: 'I that is We, and We that is I.',
    citation: 'PhG § 178 · GW 9:109 · TWA 3:145',
    passageId: 'phg-hk-1',
  },
  {
    quoteDe: 'Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig.',
    quoteEn: 'What is rational is actual; and what is actual is rational.',
    citation: 'PR Vorrede · GW 14,1:14 · TWA 7:24',
    passageId: 'pr-vor-1',
  },
  {
    quoteDe: 'Das Bekannte überhaupt ist darum, weil es bekannt ist, nicht erkannt.',
    quoteEn: 'What is familiar is not for that reason genuinely known.',
    citation: 'PhG Vorrede · GW 9:27 · TWA 3:35',
    passageId: 'phg-vor-3',
  },
  {
    quoteDe: 'Es kommt alles darauf an, das Wahre nicht als Substanz, sondern ebensosehr als Subjekt aufzufassen.',
    quoteEn: 'Everything depends on grasping and expressing the true not merely as substance, but equally as subject.',
    citation: 'PhG Vorrede · GW 9:18 · TWA 3:22',
    passageId: 'phg-vor-2',
  },
  {
    quoteDe: 'Die Arbeit ist gehemmte Begierde, aufgehaltenes Verschwinden, oder sie bildet.',
    quoteEn: 'Labor is desire held in check, fleetingness staved off; it forms and shapes.',
    citation: 'PhG § 195 · GW 9:115 · TWA 3:153',
    passageId: 'phg-hk-4',
  },
  {
    quoteDe: 'Die Wunden des Geistes heilen, ohne daß Narben bleiben.',
    quoteEn: 'The wounds of Spirit heal, and leave no scars behind.',
    citation: 'PhG § 669 · GW 9:360 · TWA 3:492',
    passageId: 'phg-seele-1',
  },
  {
    quoteDe: 'Sein, reines Sein, — ohne alle weitere Bestimmung. Es ist in der Tat Nichts.',
    quoteEn: 'Being, pure Being — without any further determination. It is in fact Nothing.',
    citation: 'WdL I · GW 21:68 · TWA 5:82',
    passageId: 'wdl-snw-1',
  },
  {
    quoteDe: 'Was sich aufhebt, wird dadurch nicht zu Nichts; das Aufgehobene ist ein Vermitteltes.',
    quoteEn: 'What sublates itself does not turn into bare nothing; what is sublated is mediated.',
    citation: 'WdL I · GW 21:94 · TWA 5:114',
    passageId: 'wdl-aufh-1',
  },
  {
    quoteDe: 'Alle Dinge sind an sich selbst widersprechend.',
    quoteEn: 'All things are in themselves contradictory.',
    citation: 'WdL II · GW 11:286 · TWA 6:74',
    passageId: 'wdl-wid-1',
  },
  {
    quoteDe: 'Das Bild der wahrhaften Unendlichkeit, der in sich zurückgebogenen, wird der Kreis.',
    quoteEn: 'The image of true infinity, bent back into itself, is the circle.',
    citation: 'WdL I · GW 21:136 · TWA 5:164',
    passageId: 'wdl-unend-1',
  },
  {
    quoteDe: 'Das Ganze der Philosophie stellt sich daher als ein Kreis von Kreisen dar.',
    quoteEn: 'The whole of philosophy presents itself as a circle of circles.',
    citation: 'Enz § 15 · GW 20:56 · TWA 8:60',
    passageId: 'enz-15',
  },
  {
    quoteDe: 'Die Logik ist die Darstellung Gottes, wie er in seinem ewigen Wesen vor der Erschaffung der Natur ist.',
    quoteEn: 'Logic is the exposition of God as he is in his eternal essence before the creation of nature.',
    citation: 'WdL Einl. · GW 21:34 · TWA 5:44',
    passageId: 'enz-24-z',
  },
  {
    quoteDe: 'Erkennen wollen, ehe man erkenne, ist wie schwimmen zu lernen, ehe man sich ins Wasser wage.',
    quoteEn: 'Wanting to know before knowing is like resolving to learn to swim before entering the water.',
    citation: 'Enz § 10 A · GW 20:51 · TWA 8:54',
    passageId: 'vgp-2',
  },
  {
    quoteDe: 'Das Rechtsgebot ist daher: sei eine Person und respektiere die anderen als Personen.',
    quoteEn: 'The commandment of right is therefore: be a person and respect others as persons.',
    citation: 'PR § 36 · GW 14,1:51 · TWA 7:95',
    passageId: 'pr-36',
  },
  {
    quoteDe: 'So ist auch die Philosophie ihre Zeit in Gedanken erfaßt. Hic Rhodus, hic saltus.',
    quoteEn: 'Philosophy too is its own time apprehended in thoughts. Hic Rhodus, hic saltus.',
    citation: 'PR Vorrede · GW 14,1:15 · TWA 7:26',
    passageId: 'pr-vor-1',
  },
  {
    quoteDe: 'Bei dem Übermaße des Reichtums ist die bürgerliche Gesellschaft nicht reich genug, der Armut zu steuern.',
    quoteEn: 'Despite an excess of wealth, civil society is not rich enough to check the excess of poverty.',
    citation: 'PR § 245 · GW 14,1:193 · TWA 7:390',
    passageId: 'pr-243',
  },
  {
    quoteDe: 'Die Weltgeschichte ist das Weltgericht.',
    quoteEn: 'World history is the world’s court of judgment.',
    citation: 'PR § 340 · GW 14,1:273 · TWA 7:503',
    passageId: 'pr-340',
  },
  {
    quoteDe: 'Nichts Großes in der Welt ist ohne Leidenschaft vollbracht worden.',
    quoteEn: 'Nothing great in the world has ever been accomplished without passion.',
    citation: 'VPG Einl. · GW 18:165 · TWA 12:38',
    passageId: 'vpg-2',
  },
  {
    quoteDe: 'Die Weltgeschichte ist der Fortschritt im Bewußtsein der Freiheit.',
    quoteEn: 'World history is the progress in the consciousness of freedom.',
    citation: 'VPG Einl. · GW 18:141 · TWA 12:32',
    passageId: 'vpg-1',
  },
  {
    quoteDe: 'Das Schöne bestimmt sich als das sinnliche Scheinen der Idee.',
    quoteEn: 'Beauty defines itself as the sensuous shining of the Idea.',
    citation: 'VA I · GW 28,1:320 · TWA 13:151',
    passageId: 'va-1',
  },
  {
    quoteDe: 'Die Kunst ist nach der Seite ihrer höchsten Bestimmung für uns ein Vergangenes.',
    quoteEn: 'Art, considered in its highest vocation, is and remains for us a thing of the past.',
    citation: 'VA I · GW 28,1:222 · TWA 13:25',
    passageId: 'va-2',
  },
  {
    quoteDe: 'Es ist kein Satz des Heraklit, den ich nicht in meine Logik aufgenommen.',
    quoteEn: 'There is not a single proposition of Heraclitus that I have not taken up into my Logic.',
    citation: 'VGP I · GW 30,1:145 · TWA 18:320',
    passageId: 'vgp-1',
  },
];

export function getPassageSection(passage: Passage) {
  const work = WORKS_BY_ID[passage.workId];
  return work?.sections.find((s) => s.id === passage.sectionId);
}

export function getAdjacentPassages(passageId: string): { prev?: Passage; next?: Passage } {
  const idx = PASSAGES.findIndex((p) => p.id === passageId);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? PASSAGES[idx - 1] : undefined,
    next: idx < PASSAGES.length - 1 ? PASSAGES[idx + 1] : undefined,
  };
}
