import { knowledge, rules } from './_knowledge.js';

const hits = new Map(); // per-instance limit, enough to slow down casual abuse
const LIMIT = 20, WINDOW = 10 * 60 * 1000;
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < WINDOW);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

export async function POST(request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return json({ error: 'not_configured' }, 503);

  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== request.headers.get('host')) return json({ error: 'forbidden' }, 403);
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  if (limited(ip)) return json({ error: 'slow_down' }, 429);

  let messages;
  try { ({ messages } = await request.json()); } catch { return json({ error: 'bad_request' }, 400); }
  if (!Array.isArray(messages) || !messages.length) return json({ error: 'bad_request' }, 400);
  const history = messages.slice(-10)
    .filter(m => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 800) }));
  if (history.at(-1)?.role !== 'user') return json({ error: 'bad_request' }, 400);

  const models = [process.env.GROQ_MODEL, 'openai/gpt-oss-120b', 'llama-3.3-70b-versatile'].filter(Boolean);
  for (const model of models) {
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST', signal: AbortSignal.timeout(20000),
        headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify({ model, temperature: 0.4, max_completion_tokens: 900, messages: [{ role: 'system', content: rules + knowledge }, ...history] })
      });
      if (!r.ok) { console.error('groq', model, r.status); continue; }
      const text = (await r.json()).choices?.[0]?.message?.content?.trim();
      if (text) return json({ text });
    } catch (e) { console.error('groq', model, e.name); }
  }
  return json({ error: 'unavailable' }, 502);
}
