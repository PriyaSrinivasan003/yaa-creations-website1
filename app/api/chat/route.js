// POST /api/chat: the site assistant. Streams plain text back.
// With an Anthropic credential (ANTHROPIC_API_KEY) it answers with Claude; without one, or if the call fails
// before any text arrives, it answers from lib/assistant.js so the chat always works.
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT, localAnswer } from '@/lib/assistant';

const MAX_TURNS = 16;
const MAX_CHARS = 1000;

// A small per-instance limit, enough to stop casual abuse of a public endpoint.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

/** Keeps only a well-formed, bounded conversation: alternating turns, starting and ending with the visitor. */
function clean(input) {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  const out = [];
  for (const m of msgs) {
    if (out.length && out[out.length - 1].role === m.role) out[out.length - 1] = m;
    else out.push(m);
  }
  return out.length && out[out.length - 1].role === 'user' ? out : null;
}

const encoder = new TextEncoder();
const textResponse = (body, mode, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Assistant-Mode': mode } });

let client = null;
function getClient() {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) return null;
  client ??= new Anthropic();
  return client;
}

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (limited(ip)) return textResponse('You are sending messages quickly. Please wait a minute and try again.', 'limit', 429);

  let messages;
  try {
    messages = clean((await request.json())?.messages);
  } catch {
    messages = null;
  }
  if (!messages) return textResponse('Please type a question.', 'error', 400);

  const question = messages[messages.length - 1].content;
  const anthropic = getClient();
  if (!anthropic) return textResponse(localAnswer(question), 'offline');

  const stream = new ReadableStream({
    async start(controller) {
      let sent = false;
      try {
        const reply = anthropic.beta.messages.stream({
          model: 'claude-opus-5-5',
          max_tokens: 4000,
          output_config: { effort: 'low' }, // short product Q&A: fast replies
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
          messages,
        }, { signal: request.signal });

        for await (const event of reply) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text));
            sent = true;
          }
        }
        const final = await reply.finalMessage();
        if (final.stop_reason === 'refusal' && !sent) {
          controller.enqueue(encoder.encode(`I can't help with that one. I'm happy to answer questions about our products and services, or you can reach the team at /contact.`));
        }
      } catch (error) {
        if (request.signal.aborted) return controller.close();
        if (error instanceof Anthropic.AuthenticationError) console.error('Assistant: the Anthropic credential was rejected.');
        else if (error instanceof Anthropic.RateLimitError) console.error('Assistant: rate limited by the Anthropic API.');
        else if (error instanceof Anthropic.APIError) console.error(`Assistant: API error ${error.status}: ${error.message}`);
        else console.error('Assistant:', error);
        // Before any text, answer offline instead; after, say the reply was cut short.
        controller.enqueue(encoder.encode(sent ? '\n\n(The reply was interrupted. Please ask again.)' : localAnswer(question)));
      }
      controller.close();
    },
  });

  return textResponse(stream, 'ai');
}
