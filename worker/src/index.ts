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
}

const MAX_NOTE_LEN = 1200;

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

    // Fall through to Vite SPA static assets + public/corpus/*.json
    return env.ASSETS.fetch(request);
  },
};
