#!/usr/bin/env node
/**
 * The Autio–Gemini Translation (2026) — Batch Translation CLI
 *
 * Translates pages from our public-domain German corpus (public/corpus/wdl-1-de.json,
 * wdl-2-de.json, phg-1807-de.json) into scholarly English with structured translator
 * annotations using the Gemini API.
 *
 * Usage:
 *   GEMINI_API_KEY=... node scripts/translate-autio-gemini.mjs --vol wdl-1-de --from 1 --to 5
 */
import fs from 'node:fs';
import path from 'node:path';

const GLOSSARY_CONSTITUTION = `
You are producing "The Autio–Gemini Translation (2026)" of G. W. F. Hegel.
Follow these strict terminological standards consistently:
- Sein / Seyn -> Being (capitalize when used as a logical category)
- Nichts -> Nothing
- Werden -> Becoming
- Dasein / Daseyn -> determinate being (annotate on first occurrence)
- Aufheben / Aufhebung -> sublate / sublation (never "abolish" alone)
- Begriff -> Concept (never "Notion")
- Vorstellung -> representation (never "imagination")
- Verstand -> understanding
- Vernunft -> reason
- Wirklichkeit -> actuality (distinguished from Existenz / existence)
- Schein -> semblance / shining-forth
- Bestimmtheit -> determinacy (prefer over archaic "determinateness")
- Trieb -> drive
- Sittlichkeit -> ethical life
- Geist -> Spirit

Return valid JSON matching:
{
  "page": <number>,
  "paragraphs": [{ "startLine": <number>, "en": "<translation>" }],
  "annotations": [
    {
      "marker": "AG 1",
      "germanTerm": "<term>",
      "rendering2026": "<your rendering>",
      "rationale": "<concise 1-2 sentence scholarly rationale>"
    }
  ]
}
`.trim();

function parseArgs(argv) {
  const args = { vol: 'wdl-1-de', from: 1, to: 3, model: 'gemini-2.5-pro' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--vol' && argv[i + 1]) args.vol = argv[++i];
    if (argv[i] === '--from' && argv[i + 1]) args.from = parseInt(argv[++i], 10);
    if (argv[i] === '--to' && argv[i + 1]) args.to = parseInt(argv[++i], 10);
    if (argv[i] === '--model' && argv[i + 1]) args.model = argv[++i];
  }
  return args;
}

async function translatePage(apiKey, model, volume, pageObj) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const prompt = [
    GLOSSARY_CONSTITUTION,
    '',
    `Source: ${volume.titleDe} (${volume.siglum}), Page ${pageObj.page}, Chapter: ${pageObj.chapter}`,
    'German paragraphs to translate:',
    JSON.stringify(pageObj.paragraphs.map((p) => ({ startLine: p.startLine, kind: p.kind, text: p.text }))),
  ].join('\n');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawJson) throw new Error('Empty response from Gemini API');
  return JSON.parse(rawJson);
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: Set GEMINI_API_KEY in your environment before running.');
    process.exit(1);
  }
  const { vol, from, to, model } = parseArgs(process.argv.slice(2));
  const volPath = path.resolve('public/corpus', `${vol}.json`);
  if (!fs.existsSync(volPath)) {
    console.error(`Volume not found: ${volPath}`);
    process.exit(1);
  }

  const volume = JSON.parse(fs.readFileSync(volPath, 'utf8'));
  const outDir = path.resolve('public/corpus/autio-gemini-2026', vol);
  fs.mkdirSync(outDir, { recursive: true });

  const start = Math.max(1, from);
  const end = Math.min(volume.pages.length, to);
  console.log(`Translating ${vol} pages ${start}–${end} using ${model} (Autio–Gemini 2026)...`);

  for (let p = start; p <= end; p++) {
    const pageObj = volume.pages[p - 1];
    const outFile = path.join(outDir, `p${String(p).padStart(4, '0')}.json`);
    if (fs.existsSync(outFile)) {
      console.log(`  ↷ Page ${p} already translated, skipping.`);
      continue;
    }
    const translated = await translatePage(apiKey, model, volume, pageObj);
    fs.writeFileSync(outFile, JSON.stringify(translated, null, 2));
    console.log(`  ✓ Translated page ${p} (${translated.annotations?.length ?? 0} annotations)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
