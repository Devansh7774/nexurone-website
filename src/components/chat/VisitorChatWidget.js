'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Send, X } from 'lucide-react';

const SUGGESTIONS = [
  'What does Nexuron do?',
  'Which services do you offer?',
  'How can I contact you?',
];

const WELCOME =
  'Hi, I am the Nexuron assistant. Ask about our services, engagement models, or how to get in touch.';

const LINK_PATTERN =
  /(https?:\/\/[^\s<>"'`]+)|(mailto:[^\s<>"'`]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

function trimTrailingPunctuation(value) {
  return value.replace(/[),.!?;:]+$/g, '');
}

function getSitePath(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (
      host === 'nexurontechnologies.com' ||
      host === 'localhost' ||
      host.endsWith('.localhost')
    ) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || '/';
    }
  } catch {
    return null;
  }
  return null;
}

function renderMessageContent(content, isUser) {
  const text = String(content || '');
  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    const raw = match[0];
    const cleaned = trimTrailingPunctuation(raw);
    const trailing = raw.slice(cleaned.length);
    const start = match.index;

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const linkClass = isUser
      ? 'underline underline-offset-2 break-all text-white hover:text-white/90'
      : 'underline underline-offset-2 break-all text-[#0072ff] hover:text-[#0066e6]';

    if (match[3] || cleaned.toLowerCase().startsWith('mailto:')) {
      const email = cleaned.toLowerCase().startsWith('mailto:')
        ? cleaned.slice('mailto:'.length)
        : cleaned;
      nodes.push(
        <a key={`link-${key++}`} href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
      );
    } else {
      const sitePath = getSitePath(cleaned);
      if (sitePath) {
        nodes.push(
          <Link key={`link-${key++}`} href={sitePath} className={linkClass}>
            {cleaned}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={`link-${key++}`}
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {cleaned}
          </a>
        );
      }
    }

    if (trailing) nodes.push(trailing);
    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length ? nodes : text;
}

export default function VisitorChatWidget() {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME }]);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  // Synchronous lock: `pending` state alone can miss rapid Enter/click races.
  const pendingRef = useRef(false);
  const messagesRef = useRef(messages);
  const requestIdRef = useRef(0);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current;
    if (node) node.scrollTop = node.scrollHeight;
    inputRef.current?.focus();
  }, [open, messages, pending]);

  async function sendMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text || pendingRef.current) return;

    pendingRef.current = true;
    const requestId = ++requestIdRef.current;
    setPending(true);
    setInput('');
    setError('');

    const nextMessages = [...messagesRef.current, { role: 'user', content: text }];
    messagesRef.current = nextMessages;
    setMessages(nextMessages);

    try {
      const res = await fetch('/api/public/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.filter((m) => m.role === 'user' || m.role === 'assistant'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong.');
      }
      // Ignore stale responses if a newer send already replaced this turn.
      if (requestId !== requestIdRef.current) return;
      setMessages((prev) => {
        const updated = [...prev, { role: 'assistant', content: data.reply }];
        messagesRef.current = updated;
        return updated;
      });
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setError(err?.message || 'Something went wrong.');
    } finally {
      if (requestId === requestIdRef.current) {
        pendingRef.current = false;
        setPending(false);
      }
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    void sendMessage(input);
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <section
          id={panelId}
          aria-label="Nexuron chat assistant"
          className="pointer-events-auto flex h-[min(32rem,calc(100vh-6.5rem))] w-[min(22.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]"
        >
          <header className="flex items-start justify-between gap-3 nexuron-brand-gradient px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold tracking-wide">Nexuron Assistant</p>
              <p className="mt-0.5 text-xs text-white/90">Ask about our platform and services</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1.5 text-white/90 transition hover:bg-white/15 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-3">
            {messages.map((message, index) => {
              const isUser = message.role === 'user';
              return (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-br-md bg-[#0072ff] text-white'
                        : 'rounded-bl-md border border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    {renderMessageContent(message.content, isUser)}
                  </div>
                </div>
              );
            })}

            {pending ? (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500">
                  Typing…
                </div>
              </div>
            ) : null}

            {!pending && messages.length <= 2 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={pending}
                    onClick={() => void sendMessage(suggestion)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition hover:border-[#0072ff]/hover:text-[#0072ff] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form onSubmit={onSubmit} className="border-t border-slate-200 bg-white p-3">
            {error ? <p className="mb-2 text-xs text-red-600">{error}</p> : null}
            <div className="flex items-end gap-2">
              <label className="sr-only" htmlFor={`${panelId}-input`}>
                Message
              </label>
              <textarea
                id={`${panelId}-input`}
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    event.stopPropagation();
                    if (pendingRef.current) return;
                    void sendMessage(event.currentTarget.value);
                  }
                }}
                placeholder="Ask about Nexuron…"
                className="max-h-28 min-h-[2.5rem] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-[#0072ff] focus:bg-white focus:ring-2 focus:ring-[#0072ff]/30"
                disabled={pending}
              />
              <button
                type="submit"
                disabled={pending || !input.trim()}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0072ff] text-white transition hover:bg-[#0066e6] disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="pointer-events-auto inline-flex h-14 w-14 items-center justify-center rounded-full nexuron-brand-gradient text-white shadow-[0_12px_30px_rgba(0,114,255,0.45)] transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#0072ff] focus:ring-offset-2"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? 'Close Nexuron chat' : 'Open Nexuron chat'}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
