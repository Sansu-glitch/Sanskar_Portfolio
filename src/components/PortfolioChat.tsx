import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import './PortfolioChat.css';

type Message = { role: 'user' | 'assistant'; text: string };

const questions = [
  'What are Sanskar’s technical skills?',
  'Tell me about his projects.',
  'What is his work experience?',
  'What is his educational background?',
];
const api = ((import.meta as ImportMeta & { env: { VITE_API_URL?: string } }).env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      field.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: 'nearest' });
  }, [open, messages, busy, error]);

  useEffect(() => () => pending.current?.abort(), []);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  async function send(question: string) {
    const text = question.trim();
    if (!text || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError('');
    setInput('');
    setMessages(previous => [...previous, { role: 'user', text }]);
    const timeout = window.setTimeout(() => controller.abort(), 65000);
    try {
      const response = await fetch(api + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(typeof data.detail === 'string' ? data.detail : 'Assistant unavailable.');
      }
      const data = await response.json();
      if (typeof data.answer !== 'string') throw new Error('Unexpected server response.');
      setMessages(previous => [...previous, { role: 'assistant', text: data.answer }]);
    } catch (e) {
      setError(e instanceof Error && e.name === 'AbortError'
        ? 'Request timed out. Please try again.'
        : 'Could not get an answer. ' + (e instanceof Error ? e.message : 'Please try again.'));
      setInput(text);
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === controller) pending.current = null;
      setBusy(false);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void send(input);
  }

  return createPortal(
    <aside className="portfolio-ai" aria-label="Portfolio AI assistant">
      {open && (
        <section className="portfolio-ai-panel" role="region" aria-label="Ask Sanskar AI"
          onKeyDown={e => { if (e.key === 'Escape') close(); }}>
          <header className="portfolio-ai-header">
            <div className="portfolio-ai-avatar" aria-hidden="true">S</div>
            <div className="portfolio-ai-heading"><strong>Ask Sanskar AI</strong><span>Portfolio assistant</span></div>
            <button type="button" className="portfolio-ai-close" aria-label="Close chat" onClick={close}>×</button>
          </header>
          <div className="portfolio-ai-messages" role="log" aria-live="polite" data-lenis-prevent>
            <p className="portfolio-ai-message assistant">Hi! I'm Sanskar's AI assistant. Ask me about his skills, projects, education or experience.</p>
            {!messages.length && <div className="portfolio-ai-suggestions">
              {questions.map(q => <button type="button" key={q} onClick={() => void send(q)} disabled={busy}>{q}</button>)}
            </div>}
            {messages.map((message, i) => <p key={i} className={'portfolio-ai-message ' + message.role}>{message.text}</p>)}
            {busy && <p className="portfolio-ai-message assistant">Thinking…</p>}
            {error && <p className="portfolio-ai-error" role="alert">{error}</p>}
            <div ref={end} />
          </div>
          <form className="portfolio-ai-form" onSubmit={submit}>
            <input ref={field} value={input} onChange={e => setInput(e.target.value)}
              placeholder="Ask about Sanskar…" aria-label="Your question" maxLength={1000} />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send question">Send</button>
          </form>
          <p className="portfolio-ai-note">AI answers are based on the resume and may contain errors.</p>
        </section>
      )}
      <button ref={toggle} type="button" className="portfolio-ai-launcher" aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.2-4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 11h6M12 8v6"/>
        </svg>
        {open ? 'Close AI' : 'Ask AI'}
      </button>
    </aside>, document.body,
  );
}
