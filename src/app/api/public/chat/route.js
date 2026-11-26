import { NextResponse } from 'next/server';
import { getChatSystemPrompt, toPlainChatText } from '@/lib/chatKnowledge';

export const runtime = 'nodejs';

const MODEL = process.env.GROQ_CHAT_MODEL || 'qwen/qwen3.8-27b';
const MAX_MESSAGE_CHARS = 1200;
const MAX_HISTORY = 12;
const MAX_OUTPUT_TOKENS = 500;

const rateBuckets = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + RATE_LIMIT_WINDOW_MS;
  }
  bucket.count += 1;
  rateBuckets.set(ip, bucket);
  return bucket.count > RATE_LIMIT_MAX;
}

function normalizeMessages(input) {
  if (!Array.isArray(input)) return [];
  return input
    .slice(-MAX_HISTORY)
    .map((item) => {
      const role = item?.role === 'assistant' ? 'assistant' : 'user';
      const content = String(item?.content || '')
        .trim()
        .slice(0, MAX_MESSAGE_CHARS);
      return content ? { role, content } : null;
    })
    .filter(Boolean);
}

export async function POST(request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Chat is temporarily unavailable.' },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many messages. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const messages = normalizeMessages(body?.messages);
    const latest = messages[messages.length - 1];

    if (!latest || latest.role !== 'user') {
      return NextResponse.json({ error: 'Please send a message.' }, { status: 400 });
    }

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        max_tokens: MAX_OUTPUT_TOKENS,
        messages: [{ role: 'system', content: getChatSystemPrompt() }, ...messages],
      }),
    });

    const data = await groqRes.json().catch(() => null);

    if (!groqRes.ok) {
      console.error('[POST /api/public/chat] Groq error', groqRes.status, data);
      return NextResponse.json(
        { error: 'Sorry, I could not answer right now. Please try again or use the contact form.' },
        { status: 502 }
      );
    }

    const reply = toPlainChatText(data?.choices?.[0]?.message?.content || '');
    if (!reply) {
      return NextResponse.json(
        { error: 'Sorry, I could not generate a reply. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error('[POST /api/public/chat]', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
