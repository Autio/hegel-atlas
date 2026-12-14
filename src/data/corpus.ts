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
