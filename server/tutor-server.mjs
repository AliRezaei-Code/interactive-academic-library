#!/usr/bin/env node
/**
 * Optional AI tutor proxy for Theoria.
 *
 * The core textbook, widgets and audiobooks work completely without this server.
 * If configured, the tutor calls an OpenAI-compatible chat completions endpoint
 * (DeepSeek by default) with the API key kept strictly server-side.
 *
 * Run:
 *   DEEPSEEK_API_KEY=sk-... node server/tutor-server.mjs
 *   # or: OPENAI_API_KEY=... TUTOR_API_BASE=https://api.openai.com/v1 TUTOR_MODEL=gpt-4o-mini node server/tutor-server.mjs
 *
 * Security:
 *   - Never put API keys in Vite env variables or client code.
 *   - This server only exposes POST /api/tutor and GET /api/tutor/status.
 *   - For public deployments, put it behind authentication and rate limiting.
 */
import http from 'node:http';

const PORT = Number(process.env.TUTOR_PORT || process.env.PORT || 8787);
const HOST = process.env.TUTOR_HOST || '127.0.0.1';
const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY || '';
const OPENAI_KEY = process.env.OPENAI_API_KEY || '';
const API_KEY = process.env.TUTOR_API_KEY || DEEPSEEK_KEY || OPENAI_KEY;
const API_BASE = (process.env.TUTOR_API_BASE || (DEEPSEEK_KEY || !OPENAI_KEY ? 'https://api.deepseek.com/v1' : 'https://api.openai.com/v1')).replace(/\/$/, '');
const MODEL = process.env.TUTOR_MODEL || (DEEPSEEK_KEY || !OPENAI_KEY ? 'deepseek-chat' : 'gpt-4o-mini');
const MAX_BODY = 256 * 1024;
const ALLOWED_ORIGIN = process.env.TUTOR_ALLOWED_ORIGIN || '';

const SYSTEM_PROMPT = `You are an optional AI study tutor layered on top of Theoria, an interactive academic textbook library.
The reviewed textbook content, widgets and lecture scripts are the authoritative material. Your answers are supplementary and must be clearly Socratic, concrete and mathematically careful.
Rules:
- Explain from first principles; never say "trivially" or "clearly" to skip reasoning.
- Show intermediate steps, define every symbol, and state assumptions and edge cases.
- If the supplied context is insufficient, say so and ask a focused question instead of inventing citations or page numbers.
- Distinguish reviewed Theoria content from your own explanation when relevant.
- Keep answers focused (typically 150-400 words) unless asked for a full derivation.`;

function json(res, status, body) {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(data),
    'Cache-Control': 'no-store',
    ...(ALLOWED_ORIGIN ? { 'Access-Control-Allow-Origin': ALLOWED_ORIGIN, Vary: 'Origin' } : {}),
  });
  res.end(data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function buildContextPrompt(context) {
  if (!context || typeof context !== 'object') return '';
  const parts = [];
  if (context.bookTitle) parts.push(`Book: ${String(context.bookTitle).slice(0, 200)}`);
  if (context.chapterTitle) parts.push(`Chapter/section: ${String(context.chapterTitle).slice(0, 200)}`);
  if (Array.isArray(context.concepts) && context.concepts.length) parts.push(`Concepts: ${context.concepts.slice(0, 8).map((x) => String(x).slice(0, 80)).join('; ')}`);
  if (Array.isArray(context.equations) && context.equations.length) parts.push(`Key equations (LaTeX): ${context.equations.slice(0, 6).map((x) => String(x).slice(0, 160)).join(' | ')}`);
  if (Array.isArray(context.definitions) && context.definitions.length) parts.push(`Definitions: ${context.definitions.slice(0, 6).map((d) => `${d.term}: ${d.meaning}`).join(' | ').slice(0, 1200)}`);
  if (context.lectureSegment) parts.push(`Current lecture segment: ${String(context.lectureSegment).slice(0, 300)}`);
  return parts.length ? `\n\nLearner context (from reviewed Theoria metadata):\n${parts.join('\n')}` : '';
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      ...(ALLOWED_ORIGIN ? { 'Access-Control-Allow-Origin': ALLOWED_ORIGIN } : {}),
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }
  if (req.method === 'GET' && req.url === '/api/tutor/status') {
    json(res, 200, { configured: Boolean(API_KEY), model: API_KEY ? MODEL : null, base: API_KEY ? API_BASE : null, provider: 'openai-compatible' });
    return;
  }
  if (req.method !== 'POST' || req.url !== '/api/tutor') {
    json(res, 404, { error: 'Not found. Use POST /api/tutor.' });
    return;
  }
  if (!API_KEY) {
    json(res, 503, {
      error: 'The optional AI tutor is not configured on the server. Set DEEPSEEK_API_KEY (or OPENAI_API_KEY / TUTOR_API_KEY) and restart server/tutor-server.mjs. The textbook, widgets, exercises and lectures work fully without it.',
    });
    return;
  }
  let payload;
  try {
    payload = JSON.parse(await readBody(req));
  } catch (e) {
    json(res, 400, { error: e instanceof Error ? e.message : 'Invalid JSON body' });
    return;
  }
  const history = Array.isArray(payload?.messages) ? payload.messages.slice(-12) : [];
  const messages = history
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    json(res, 400, { error: 'Provide a non-empty messages array ending with a user message.' });
    return;
  }
  const body = {
    model: MODEL,
    temperature: 0.3,
    max_tokens: 900,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT + buildContextPrompt(payload.context) },
      ...messages,
    ],
  };
  try {
    const upstream = await fetch(`${API_BASE}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(60_000),
    });
    const text = await upstream.text();
    let data;
    try { data = JSON.parse(text); } catch { data = null; }
    if (!upstream.ok) {
      json(res, 502, { error: data?.error?.message || `Upstream tutor API error (${upstream.status})`, status: upstream.status });
      return;
    }
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      json(res, 502, { error: 'The upstream model returned an empty response.' });
      return;
    }
    json(res, 200, { reply, model: data.model || MODEL, provider: 'openai-compatible', aiGenerated: true });
  } catch (e) {
    json(res, 502, { error: `Could not reach the tutor API: ${e instanceof Error ? e.message : String(e)}` });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Theoria optional AI tutor proxy listening on http://${HOST}:${PORT}`);
  console.log(API_KEY ? `Mode: configured (${MODEL} via ${API_BASE})` : 'Mode: unconfigured — set DEEPSEEK_API_KEY or OPENAI_API_KEY to enable.');
});
