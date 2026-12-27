import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, matchPath } from 'react-router-dom';
import { Bot, Send, Sparkles, Trash2, X } from 'lucide-react';
import { useUiStore } from '../../stores/useUiStore';
import { useAudioStore } from '../../stores/useAudioStore';
import { getBook, getModule } from '../../engine/content/library';
import { getNarration } from '../../engine/content/narration';

interface Msg { role: 'user' | 'assistant'; content: string; model?: string }

export function TutorPanel() {
  const open = useUiStore((s) => s.tutorOpen);
  const setTutorOpen = useUiStore((s) => s.setTutorOpen);
  const location = useLocation();
  const audioKey = useAudioStore((s) => s.current);
  const segmentId = useAudioStore((s) => s.segmentId);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const context = useMemo(() => {
    const matches = [
      matchPath({ path: '/read/:bookId/:chapterId', end: false }, location.pathname),
      matchPath({ path: '/lecture/:bookId/:chapterId', end: false }, location.pathname),
    ].filter(Boolean);
    const m = matches[0];
    const bookId = m?.params.bookId;
    const chapterId = m?.params.chapterId;
    const mod = getModule(bookId, chapterId);
    const book = getBook(bookId);
    let lectureSegment: string | undefined;
    if (audioKey && segmentId) {
      const n = getNarration(audioKey.bookId, audioKey.chapterId);
      const seg = n?.segments.find((s) => s.id === segmentId);
      if (seg) lectureSegment = `${seg.title}: ${seg.text.slice(0, 260)}…`;
    }
    return {
      bookTitle: book?.title,
      chapterTitle: mod?.title,
      concepts: mod?.concepts.map((c) => c.label),
      equations: mod?.keyEquations.map((e) => e.latex),
      definitions: mod?.definitions.map((d) => ({ term: d.term, meaning: d.meaning })),
      lectureSegment,
    };
  }, [location.pathname, audioKey, segmentId]);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    fetch('/api/tutor/status')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('status failed'))))
      .then((d) => { if (alive) setConfigured(Boolean(d.configured)); })
      .catch(() => { if (alive) setConfigured(false); });
    return () => { alive = false; };
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setTutorOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setTutorOpen]);

  if (!open) return null;

  const ask = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })), context }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setConfigured(false);
        setError(data.error || `Tutor request failed (${res.status}).`);
        return;
      }
      setMessages([...next, { role: 'assistant', content: data.reply, model: data.model }]);
      setConfigured(true);
    } catch (e) {
      setConfigured(false);
      setError('Could not reach /api/tutor. Start the optional server with `DEEPSEEK_API_KEY=… node server/tutor-server.mjs` (see README). The core library works without it.');
      void e;
    } finally {
      setLoading(false);
    }
  };

  const suggestions = context.chapterTitle
    ? ['Why does this work?', 'Explain this more simply.', 'Show the formal derivation.', 'Give me another worked example.', 'How does this connect to neural networks?']
    : ['Explain the principle of least action from first principles.', 'What is the difference between a qubit and a classical bit?'];

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setTutorOpen(false); }}>
      <div className="dialog tutor-dialog" role="dialog" aria-modal="true" aria-label="Optional AI tutor" style={{ width: 'min(720px, 100%)', padding: 0, display: 'flex', flexDirection: 'column', maxHeight: '84vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Sparkles size={16} style={{ color: 'var(--accent)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600, lineHeight: 1.1 }}>AI study tutor <span className="chip amber" style={{ marginLeft: 6, height: 19 }}>optional</span></div>
              <div className="note-line" style={{ fontSize: 11 }}>Context: {context.chapterTitle ?? 'general library'} · AI-generated answers are supplementary, not reviewed textbook content.</div>
            </div>
          </div>
          <button type="button" className="btn ghost icon sm" onClick={() => setTutorOpen(false)} aria-label="Close tutor"><X size={15} /></button>
        </div>

        <div ref={listRef} style={{ flex: 1, overflowY: 'auto', padding: '14px 18px', display: 'grid', gap: 10, alignContent: 'start', minHeight: 220 }}>
          {messages.length === 0 ? (
            <div>
              <div className="note-line" style={{ marginBottom: 10 }}>
                {configured === false
                  ? 'The tutor proxy is not running or has no API key configured. The core library does not need it. To enable it locally, run the server with a server-side DeepSeek or OpenAI-compatible key:'
                  : 'Ask a focused question about this chapter. The tutor receives the chapter title, concepts, definitions and key equations as context, plus your recent conversation. It never receives API keys from the browser.'}
              </div>
              {configured === false ? (
                <pre style={{ margin: '8px 0 12px', padding: '9px 11px', border: '1px solid var(--line)', borderRadius: 3, background: 'var(--bg-elevated)', fontFamily: 'var(--font-mono)', fontSize: 11, overflowX: 'auto' }}>DEEPSEEK_API_KEY=sk-... node server/tutor-server.mjs{'\n'}# dev proxy: /api → http://127.0.0.1:8787</pre>
              ) : null}
              <div className="seg-row">
                {suggestions.map((s) => <button key={s} type="button" className="preset-btn" style={{ height: 28 }} onClick={() => ask(s)}>{s}</button>)}
              </div>
            </div>
          ) : null}
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
              {m.role === 'assistant' ? <span style={{ flex: 'none', width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--ink)', color: 'var(--bg)' }}><Bot size={14} /></span> : null}
              <div style={{ maxWidth: '85%', padding: '9px 12px', borderRadius: 4, border: '1px solid var(--line)', background: m.role === 'user' ? 'var(--accent-soft)' : 'var(--bg-elevated)', fontFamily: m.role === 'assistant' ? 'var(--font-serif)' : 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.6, whiteSpace: 'pre-wrap', color: 'var(--ink)' }}>
                {m.content}
                {m.role === 'assistant' ? <div className="note-line" style={{ fontSize: 10, marginTop: 6, fontFamily: 'var(--font-mono)' }}>AI-generated{m.model ? ` · ${m.model}` : ''} · may contain errors</div> : null}
              </div>
            </div>
          ))}
          {loading ? <div className="note-line" style={{ paddingLeft: 36 }}>Thinking…</div> : null}
        </div>

        {error ? <div className="error-line" style={{ margin: '0 18px 10px' }}>{error}</div> : null}

        <div style={{ padding: '10px 18px 14px', borderTop: '1px solid var(--line)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <textarea
            className="answer-textarea"
            style={{ minHeight: 46, flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13.5 }}
            placeholder="Ask about this chapter (Enter to send, Shift+Enter for newline)…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void ask(); } }}
            aria-label="Message to AI tutor"
          />
          <button type="button" className="btn primary" onClick={() => void ask()} disabled={loading || !input.trim()}><Send size={13} /> Send</button>
          {messages.length > 0 ? <button type="button" className="btn ghost icon" onClick={() => { setMessages([]); setError(null); }} title="Clear conversation" aria-label="Clear conversation"><Trash2 size={14} /></button> : null}
        </div>
      </div>
    </div>
  );
}
