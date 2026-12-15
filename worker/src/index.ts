/**
 * Hegel Atlas — Cloudflare Worker Edge API + Static Assets Host
 *
 * Provides:
 *  - POST /api/hit    : Cookie-free, GDPR-safe visitor & pageview counter in D1
 *  - GET  /api/stats  : Total & today's visitor / pageview counts
 *  - GET  /api/notes  : Fetch approved public scholarly notes for a canonical ref
 *  - POST /api/notes  : Submit a note (requires verified GitHub user token + moderation queue)
 */

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  DAILY_SALT?: string;
  GEMINI_API_KEY?: string;
  MAX_DAILY_AI_TOKENS?: string;
  MAX_IP_DAILY_ASKS?: string;
}

const MAX_NOTE_LEN = 1200;
const DEFAULT_MAX_DAILY_TOKENS = 250_000; // ~$0.05/day ceiling on Gemini Flash
const DEFAULT_MAX_IP_ASKS = 12;

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. Privacy-first visitor & pageview tracking (no cookies, no stored IPs)
    if (url.pathname === '/api/hit' && request.method === 'POST') {
      const day = new Date().toISOString().slice(0, 10);
      const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
      const ua = request.headers.get('user-agent') ?? '';
      const hash = await sha256Hex(`${day}:${env.DAILY_SALT ?? 'hegel-minerva'}:${ip}:${ua}`);

      const insertVisitor = await env.DB.prepare(
        'INSERT OR IGNORE INTO seen_visitors (day, visitor_hash) VALUES (?, ?)'
      )
        .bind(day, hash)
        .run();

      const isNewUnique = (insertVisitor.meta?.changes ?? 0) > 0 ? 1 : 0;

      await env.DB.prepare(
        `INSERT INTO daily_visits (day, pageviews, unique_hashes) VALUES (?, 1, ?)
         ON CONFLICT(day) DO UPDATE SET
           pageviews = pageviews + 1,
           unique_hashes = unique_hashes + excluded.unique_hashes`
      )
        .bind(day, isNewUnique)
        .run();

      return json({ ok: true });
    }

    if (url.pathname === '/api/stats' && request.method === 'GET') {
      const day = new Date().toISOString().slice(0, 10);
      const totals = await env.DB.prepare(
        'SELECT COALESCE(SUM(pageviews), 0) AS totalViews, COALESCE(SUM(unique_hashes), 0) AS totalVisitors FROM daily_visits'
      ).first<{ totalViews: number; totalVisitors: number }>();

      const today = await env.DB.prepare(
        'SELECT COALESCE(pageviews, 0) AS todayViews, COALESCE(unique_hashes, 0) AS todayVisitors FROM daily_visits WHERE day = ?'
      )
        .bind(day)
        .first<{ todayViews: number; todayVisitors: number }>();

      return json({
        totalViews: totals?.totalViews ?? 0,
        totalVisitors: totals?.totalVisitors ?? 0,
        todayViews: today?.todayViews ?? 0,
        todayVisitors: today?.todayVisitors ?? 0,
      });
    }

    // 2. Public Scholarly Notes (approved-only read; authenticated + moderated write)
    if (url.pathname === '/api/notes' && request.method === 'GET') {
      const ref = url.searchParams.get('ref')?.trim();
      const stmt = ref
        ? env.DB.prepare(
            `SELECT id, passage_ref, quote, body, author_handle, author_url, created_at
             FROM public_notes WHERE passage_ref = ? AND status = 'approved'
             ORDER BY created_at DESC LIMIT 50`
          ).bind(ref)
        : env.DB.prepare(
            `SELECT id, passage_ref, quote, body, author_handle, author_url, created_at
             FROM public_notes WHERE status = 'approved'
             ORDER BY created_at DESC LIMIT 50`
          );

      const { results } = await stmt.all();
      return json({ notes: results ?? [] });
    }

    if (url.pathname === '/api/notes' && request.method === 'POST') {
      // Verify GitHub OAuth Bearer token so anonymous bots/trolls cannot post
      const auth = request.headers.get('authorization');
      if (!auth?.startsWith('Bearer ')) {
        return json({ error: 'GitHub sign-in required to submit public scholarly notes.' }, 401);
      }

      const ghRes = await fetch('https://api.github.com/user', {
        headers: {
          authorization: auth,
          'user-agent': 'Hegel-Atlas-Worker',
          accept: 'application/vnd.github+json',
        },
      });
      if (!ghRes.ok) {
        return json({ error: 'Invalid or expired GitHub token.' }, 401);
      }
      const ghUser = (await ghRes.json()) as { login: string; html_url: string };

      const payload = (await request.json()) as {
        passageRef?: string;
        quote?: string;
        body?: string;
      };
      const passageRef = payload.passageRef?.trim() ?? '';
      const body = payload.body?.trim() ?? '';
      const quote = payload.quote?.trim().slice(0, 400) ?? null;

      if (!passageRef || body.length < 10 || body.length > MAX_NOTE_LEN) {
        return json({ error: `Note must be between 10 and ${MAX_NOTE_LEN} characters.` }, 400);
      }

      const id = crypto.randomUUID();
      await env.DB.prepare(
        `INSERT INTO public_notes (id, passage_ref, quote, body, author_handle, author_url, status)
         VALUES (?, ?, ?, ?, ?, ?, 'pending')`
      )
        .bind(id, passageRef, quote, body, ghUser.login, ghUser.html_url)
        .run();

      return json(
        {
          id,
          status: 'pending',
          message: 'Submitted for moderation review. Approved notes appear publicly.',
        },
        201
      );
    }

    // 3. Free-tier Citation-Grounded AI Ask with hard daily token budget & per-IP rate limit
    if (url.pathname === '/api/ask' && request.method === 'POST') {
      if (!env.GEMINI_API_KEY) {
        return json({ fallback: true, reason: 'Edge AI key not configured; use local retriever.' }, 503);
      }

      const day = new Date().toISOString().slice(0, 10);
      const maxDailyTokens = parseInt(env.MAX_DAILY_AI_TOKENS ?? '', 10) || DEFAULT_MAX_DAILY_TOKENS;
      const maxIpAsks = parseInt(env.MAX_IP_DAILY_ASKS ?? '', 10) || DEFAULT_MAX_IP_ASKS;

      const budgetRow = await env.DB.prepare(
        'SELECT tokens_used FROM daily_ai_budget WHERE day = ?'
      )
        .bind(day)
        .first<{ tokens_used: number }>();

      if ((budgetRow?.tokens_used ?? 0) >= maxDailyTokens) {
        return json(
          {
            fallback: true,
            reason: 'Daily free AI token budget reached. Falling back to instant local corpus synthesis.',
          },
          429
        );
      }

      const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
      const ipHash = await sha256Hex(`${day}:${env.DAILY_SALT ?? 'hegel-minerva'}:ask:${ip}`);
      const ipRow = await env.DB.prepare(
        'SELECT requests_count FROM daily_ai_ip_usage WHERE day = ? AND ip_hash = ?'
      )
        .bind(day, ipHash)
        .first<{ requests_count: number }>();

      if ((ipRow?.requests_count ?? 0) >= maxIpAsks) {
        return json(
          {
            fallback: true,
            reason: `Daily limit (${maxIpAsks} AI questions/day) reached. Local corpus search remains unlimited.`,
          },
          429
        );
      }

      const body = (await request.json()) as {
        question?: string;
        lang?: 'de' | 'en';
        mode?: 'auskunft' | 'eroerterung';
        passages?: Array<{ index: number; citation: string; text: string }>;
      };
      const question = (body.question ?? '').trim().slice(0, 400);
      const passages = (body.passages ?? []).slice(0, 5);
      if (!question || passages.length === 0) {
        return json({ error: 'Question and retrieved passages are required.' }, 400);
      }

      const systemPrompt =
        body.lang === 'de'
          ? 'Du bist der philologische Assistent von Hegel Atlas. Antworte präzise, klar und strikt gestützt auf die bereitgestellten Primärstellen. Zitiere jede Behauptung mit [1], [2] usw. Erfinde keine Zitate.'
          : 'You are the scholarly assistant for Hegel Atlas. Answer concisely and rigorously, strictly grounded in the provided primary Hegel passages. Cite every claim with [1], [2], etc. Never invent quotations.';

      const contextBlock = passages
        .map((p) => `[${p.index}] (${p.citation}):\n${p.text.slice(0, 900)}`)
        .join('\n\n');

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `Mode: ${body.mode === 'eroerterung' ? 'In-depth (3-4 short paragraphs)' : 'Concise (1-2 short paragraphs)'}\nQuestion: ${question}\n\nPrimary Passages:\n${contextBlock}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.2, maxOutputTokens: body.mode === 'eroerterung' ? 700 : 350 },
          }),
        }
      );

      if (!geminiRes.ok) {
        return json({ fallback: true, reason: `Upstream AI error (${geminiRes.status})` }, 502);
      }

      const geminiData = (await geminiRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        usageMetadata?: { totalTokenCount?: number };
      };
      const answer = geminiData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      const tokensUsed = geminiData.usageMetadata?.totalTokenCount ?? 900;

      await env.DB.prepare(
        `INSERT INTO daily_ai_budget (day, tokens_used, requests_count) VALUES (?, ?, 1)
         ON CONFLICT(day) DO UPDATE SET
           tokens_used = tokens_used + excluded.tokens_used,
           requests_count = requests_count + 1`
      )
        .bind(day, tokensUsed)
        .run();

      await env.DB.prepare(
        `INSERT INTO daily_ai_ip_usage (day, ip_hash, requests_count) VALUES (?, ?, 1)
         ON CONFLICT(day, ip_hash) DO UPDATE SET requests_count = requests_count + 1`
      )
        .bind(day, ipHash)
        .run();

      return json({
        answer,
        tokensUsed,
        remainingDailyBudget: Math.max(0, maxDailyTokens - ((budgetRow?.tokens_used ?? 0) + tokensUsed)),
      });
    }

    // Fall through to Vite SPA static assets + public/corpus/*.json
    return env.ASSETS.fetch(request);
  },
};
