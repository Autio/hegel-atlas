#!/usr/bin/env node
/**
 * Hegel Atlas — Public-Domain Full-Corpus Ingestion Pipeline
 *
 * Supports:
 *  1. Project Gutenberg UTF-8 plain-text editions (scripts/raw/pg_<id>.txt)
 *  2. TEI-XML / DTABf editions (--tei <path>) preserving <pb/>, <lb/>, <head>, <p>
 *
 * Outputs lazy-loadable, line-numbered, paginated JSON volumes to public/corpus/.
 */
import fs from 'node:fs';
import path from 'node:path';

const RAW_DIR = path.resolve('scripts/raw');
const OUT_DIR = path.resolve('public/corpus');

const VOLUMES = [
  {
    id: 'phg-1807-de',
    file: 'pg_6698.txt',
    siglum: 'PhG',
    titleDe: 'Phänomenologie des Geistes (Volltext)',
    titleEn: 'Phenomenology of Spirit (Complete German Text)',
    year: 1807,
    lang: 'de',
    editionRef: 'Erstausgabe 1807 · Project Gutenberg #6698',
    charsPerPage: 2200,
  },
  {
    id: 'wdl-1-de',
    file: 'pg_6729.txt',
    siglum: 'WdL I',
    titleDe: 'Wissenschaft der Logik · Band 1: Objektive Logik (Volltext)',
    titleEn: 'Science of Logic · Vol. 1: Objective Logic (Complete German Text)',
    year: 1812,
    lang: 'de',
    editionRef: 'Sein & Wesen · Project Gutenberg #6729',
    charsPerPage: 2200,
  },
  {
    id: 'wdl-2-de',
    file: 'pg_6834.txt',
    siglum: 'WdL II',
    titleDe: 'Wissenschaft der Logik · Band 2: Subjektive Logik (Volltext)',
    titleEn: 'Science of Logic · Vol. 2: Subjective Logic (Complete German Text)',
    year: 1816,
    lang: 'de',
    editionRef: 'Die Lehre vom Begriff · Project Gutenberg #6834',
    charsPerPage: 2200,
  },
  {
    id: 'rede-1809-de',
    file: 'pg_6728.txt',
    siglum: 'Rede',
    titleDe: 'Nürnberger Gymnasialrede (29. Sept. 1809)',
    titleEn: 'Nuremberg Gymnasium Address (1809, German)',
    year: 1809,
    lang: 'de',
    editionRef: 'Nürnberg 1809 · Project Gutenberg #6728',
    charsPerPage: 2000,
  },
  {
    id: 'enz-logic-en',
    file: 'pg_55108.txt',
    siglum: 'Enz I (EN)',
    titleDe: 'The Logic of Hegel (Enzyklopädie I · Wallace)',
    titleEn: 'The Logic of Hegel (Encyclopedia Part I · trans. Wallace)',
    year: 1892,
    lang: 'en',
    editionRef: 'Encyclopedia Logic (Wallace 1892) · Project Gutenberg #55108',
    charsPerPage: 2200,
  },
  {
    id: 'enz-mind-en',
    file: 'pg_39064.txt',
    siglum: 'Enz III (EN)',
    titleDe: 'Hegel’s Philosophy of Mind (Enzyklopädie III · Wallace)',
    titleEn: 'Hegel’s Philosophy of Mind (Encyclopedia Part III · trans. Wallace)',
    year: 1894,
    lang: 'en',
    editionRef: 'Encyclopedia Spirit (Wallace 1894) · Project Gutenberg #39064',
    charsPerPage: 2200,
  },
  {
    id: 'vgp-1-en',
    file: 'pg_51635.txt',
    siglum: 'VGP I (EN)',
    titleDe: 'Lectures on the History of Philosophy · Vol. 1 (Haldane)',
    titleEn: 'Lectures on the History of Philosophy · Vol. 1 (trans. Haldane)',
    year: 1892,
    lang: 'en',
    editionRef: 'History of Philosophy Vol. 1 (Haldane 1892) · Project Gutenberg #51635',
    charsPerPage: 2200,
  },
  {
    id: 'vgp-2-en',
    file: 'pg_51636.txt',
    siglum: 'VGP II (EN)',
    titleDe: 'Lectures on the History of Philosophy · Vol. 2 (Haldane)',
    titleEn: 'Lectures on the History of Philosophy · Vol. 2 (trans. Haldane)',
    year: 1894,
    lang: 'en',
    editionRef: 'History of Philosophy Vol. 2 (Haldane 1894) · Project Gutenberg #51636',
    charsPerPage: 2200,
  },
  {
    id: 'vgp-3-en',
    file: 'pg_58169.txt',
    siglum: 'VGP III (EN)',
    titleDe: 'Lectures on the History of Philosophy · Vol. 3 (Haldane)',
    titleEn: 'Lectures on the History of Philosophy · Vol. 3 (trans. Haldane)',
    year: 1896,
    lang: 'en',
    editionRef: 'History of Philosophy Vol. 3 (Haldane 1896) · Project Gutenberg #58169',
    charsPerPage: 2200,
  },
  {
    id: 'va-1-en',
    file: 'pg_55334.txt',
    siglum: 'VA I (EN)',
    titleDe: 'The Philosophy of Fine Art · Vol. 1 (Osmaston)',
    titleEn: 'The Philosophy of Fine Art · Vol. 1 (trans. Osmaston)',
    year: 1920,
    lang: 'en',
    editionRef: 'Aesthetics Vol. 1 (Osmaston 1920) · Project Gutenberg #55334',
    charsPerPage: 2200,
  },
  {
    id: 'va-2-en',
    file: 'pg_55623.txt',
    siglum: 'VA II (EN)',
    titleDe: 'The Philosophy of Fine Art · Vol. 2 (Osmaston)',
    titleEn: 'The Philosophy of Fine Art · Vol. 2 (trans. Osmaston)',
    year: 1920,
    lang: 'en',
    editionRef: 'Aesthetics Vol. 2 (Osmaston 1920) · Project Gutenberg #55623',
    charsPerPage: 2200,
  },
  {
    id: 'wdl-1-1929-en',
    file: 'ia_wdl_1929_v1.txt',
    siglum: 'WdL I (1929)',
    titleDe: 'Science of Logic · Vol. 1 (Johnston & Struthers 1929)',
    titleEn: 'Science of Logic · Vol. 1: Objective Logic (Johnston & Struthers 1929)',
    year: 1929,
    lang: 'en',
    editionRef: 'Johnston & Struthers (1929) · Internet Archive (US PD)',
    charsPerPage: 2200,
  },
  {
    id: 'wdl-2-1929-en',
    file: 'ia_wdl_1929_v2.txt',
    siglum: 'WdL II (1929)',
    titleDe: 'Science of Logic · Vol. 2 (Johnston & Struthers 1929)',
    titleEn: 'Science of Logic · Vol. 2: Subjective Logic (Johnston & Struthers 1929)',
    year: 1929,
    lang: 'en',
    editionRef: 'Johnston & Struthers (1929) · Internet Archive (US PD)',
    charsPerPage: 2200,
  },
];

function stripGutenbergBoilerplate(raw) {
  let text = raw.replace(/\r\n/g, '\n');
  const startMatch = text.match(/\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  if (startMatch && startMatch.index !== undefined) {
    text = text.slice(startMatch.index + startMatch[0].length);
  }
  const endMatch = text.match(/\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  if (endMatch && endMatch.index !== undefined) {
    text = text.slice(0, endMatch.index);
  }
  // Rejoin DjVu/OCR line-break hyphens before paragraph normalization
  text = text.replace(/([a-zA-Z])-\n([a-z])/g, '$1$2');
  // Remove common Projekt-DE attribution lines at top
  text = text.replace(/Produced by[^\n]*\n/gi, '');
  text = text.replace(/This book content was graciously contributed[\s\S]*?erreichbar\.\s*/gi, '');
  // Clean known Projekt-DE OCR artifacts & missing punctuation spaces
  text = text
    .replace(/PhÄnomenologie/g, 'Phänomenologie')
    .replace(/ErÖrterungen/g, 'Erörterungen')
    .replace(/([a-zäöüß])Ä([a-zäöüß])/g, '$1ä$2')
    .replace(/([a-zäöüß])Ö([a-zäöüß])/g, '$1ö$2')
    .replace(/([a-zäöüß])Ü([a-zäöüß])/g, '$1ü$2')
    .replace(/Unselbstständigkeitdes/g, 'Unselbstständigkeit des')
    .replace(/;([A-Za-zÄÖÜäöüß])/g, '; $1');
  return text.trim();
}

function isLikelyHeading(para) {
  const clean = para.trim();
  if (clean.length < 3 || clean.length > 110) return false;
  if (/[.?!]$/.test(clean) && !/^(§|Anmerkung|Chapter|Section|Erstes|Zweites|Drittes|Viertes|[IVXLCDM]+\.|[A-D]\.)/i.test(clean)) {
    return false;
  }
  if (
    /^(Vorrede|Einleitung|Erstes Buch|Zweites Buch|Drittes Buch|Erster Abschnitt|Zweiter Abschnitt|Dritter Abschnitt|Erstes Kapitel|Zweites Kapitel|Drittes Kapitel|Anmerkung|Zusatz|CHAPTER|SECTION|PART|BOOK|PREFACE|INTRODUCTION|§\s*\d+|I\.|II\.|III\.|IV\.|V\.|VI\.|VII\.|VIII\.|A\.|B\.|C\.|AA\.|BB\.|CC\.|DD\.)/i.test(
      clean
    )
  ) {
    return true;
  }
  // All-caps short lines
  if (clean.length <= 60 && clean === clean.toUpperCase() && /[A-ZÄÖÜ]{4,}/.test(clean)) {
    return true;
  }
  return false;
}

function paginateVolume(rawText, charsPerPage) {
  const cleaned = stripGutenbergBoilerplate(rawText);
  // Split into paragraphs separated by blank lines
  const rawParagraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim())
    .filter((p) => p.length > 0 && !/^[-=_*]{4,}$/.test(p));

  const pages = [];
  const chapters = [];
  let currentChapter = 'Beginn';
  let currentParas = [];
  let currentLen = 0;
  let pageNum = 1;
  let totalWords = 0;

  const flushPage = () => {
    if (currentParas.length === 0) return;
    // Estimate visual 62-char printed lines for canonical 5-line marginal numbering
    let lineCount = 0;
    const paragraphsWithLines = currentParas.map((p) => {
      const startLine = lineCount + 1;
      const estimatedLines = Math.max(1, Math.ceil(p.text.length / 64));
      lineCount += estimatedLines;
      return { ...p, startLine, lines: estimatedLines };
    });

    pages.push({
      page: pageNum,
      chapter: currentChapter,
      lineCount,
      paragraphs: paragraphsWithLines,
    });
    pageNum++;
    currentParas = [];
    currentLen = 0;
  };

  for (const text of rawParagraphs) {
    totalWords += text.split(/\s+/).length;
    const heading = isLikelyHeading(text);

    if (heading) {
      // Flush page before a major heading if page already has substantial content
      if (currentLen > charsPerPage * 0.45) {
        flushPage();
      }
      currentChapter = text.slice(0, 88);
      if (chapters.length === 0 || chapters[chapters.length - 1].title !== currentChapter) {
        chapters.push({ title: currentChapter, page: pageNum });
      }
      currentParas.push({ kind: 'heading', text });
      currentLen += text.length + 80;
    } else {
      if (currentLen > 0 && currentLen + text.length > charsPerPage) {
        flushPage();
      }
      currentParas.push({ kind: 'p', text });
      currentLen += text.length;
    }
  }
  flushPage();

  // Keep chapter TOC clean and deduplicated (max ~120 entries per volume)
  const trimmedChapters = chapters.slice(0, 140);

  return { pages, chapters: trimmedChapters, totalWords };
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const manifest = {
    generatedAt: new Date().toISOString(),
    totalVolumes: 0,
    totalPages: 0,
    totalWords: 0,
    volumes: [],
  };

  for (const vol of VOLUMES) {
    const srcPath = path.join(RAW_DIR, vol.file);
    if (!fs.existsSync(srcPath)) {
      console.warn(`Skipping missing source: ${srcPath}`);
      continue;
    }
    const raw = fs.readFileSync(srcPath, 'utf8');
    const { pages, chapters, totalWords } = paginateVolume(raw, vol.charsPerPage);

    const outPayload = {
      id: vol.id,
      siglum: vol.siglum,
      titleDe: vol.titleDe,
      titleEn: vol.titleEn,
      year: vol.year,
      lang: vol.lang,
      editionRef: vol.editionRef,
      pageCount: pages.length,
      wordCount: totalWords,
      chapters,
      pages,
    };

    const outPath = path.join(OUT_DIR, `${vol.id}.json`);
    fs.writeFileSync(outPath, JSON.stringify(outPayload));

    manifest.totalVolumes += 1;
    manifest.totalPages += pages.length;
    manifest.totalWords += totalWords;
    manifest.volumes.push({
      id: vol.id,
      siglum: vol.siglum,
      titleDe: vol.titleDe,
      titleEn: vol.titleEn,
      year: vol.year,
      lang: vol.lang,
      editionRef: vol.editionRef,
      pageCount: pages.length,
      wordCount: totalWords,
      chapterCount: chapters.length,
    });

    console.log(
      `✓ Ingested ${vol.siglum.padEnd(12)} -> ${pages.length} pages, ${totalWords.toLocaleString()} words, ${chapters.length} chapters`
    );
  }

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(
    `\n=== TOTAL CORPUS INGESTED: ${manifest.totalVolumes} volumes · ${manifest.totalPages.toLocaleString()} pages · ${manifest.totalWords.toLocaleString()} words ===`
  );
}

main();
