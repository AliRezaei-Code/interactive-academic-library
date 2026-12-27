import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { searchIndex } from '../../engine/content/library';
import { useUiStore } from '../../stores/useUiStore';

interface Result {
  id: string;
  path: string;
  title: string;
  bookTitle: string;
  heading: string;
  text: string;
  kind: string;
  status?: string;
}

function scoreEntry(entry: Result, tokens: string[]): number {
  const title = entry.title.toLowerCase();
  const heading = entry.heading.toLowerCase();
  const text = entry.text.toLowerCase();
  const book = entry.bookTitle.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (!t) continue;
    if (title === t) score += 30;
    else if (title.startsWith(t)) score += 16;
    else if (title.includes(t)) score += 10;
    if (heading.includes(t)) score += 5;
    if (book.includes(t)) score += 3;
    if (text.includes(t)) score += 2;
    if (!(title.includes(t) || heading.includes(t) || text.includes(t) || book.includes(t))) return -1;
  }
  if (entry.kind === 'content') score += 4;
  if (entry.status === 'available') score += 1;
  return score;
}

function highlight(text: string, tokens: string[]) {
  const cleaned = tokens.filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (cleaned.length === 0) return text;
  const re = new RegExp(`(${cleaned.join('|')})`, 'ig');
  const parts = text.split(re);
  return parts.map((part, i) => (re.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>));
}

export function SearchPalette() {
  const open = useUiStore((s) => s.searchOpen);
  const closeSearch = useUiStore((s) => s.closeSearch);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const tokens = useMemo(() => query.toLowerCase().trim().split(/\s+/).filter(Boolean), [query]);
  const results = useMemo<Result[]>(() => {
    const pool = searchIndex as unknown as Result[];
    if (tokens.length === 0) {
      const featured = pool.filter((e) => e.kind === 'content');
      const seen = new Set<string>();
      return featured.filter((e) => {
        if (seen.has(e.path)) return false;
        seen.add(e.path);
        return true;
      }).slice(0, 8);
    }
    const scored: { entry: Result; score: number }[] = [];
    for (const entry of pool) {
      const s = scoreEntry(entry, tokens);
      if (s >= 0) scored.push({ entry, score: s });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 30).map((x) => x.entry);
  }, [tokens]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && results[active]) {
        e.preventDefault();
        navigate(results[active].path);
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, active, navigate, closeSearch]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) closeSearch(); }}>
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the library">
        <div className="search-input-row">
          <Search size={17} style={{ color: 'var(--muted)', flex: 'none' }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, concepts, equations, authors…"
            aria-label="Search query"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="btn ghost icon sm" onClick={closeSearch} aria-label="Close search"><X size={15} /></button>
        </div>
        <div className="search-results" ref={listRef}>
          {tokens.length === 0 ? (
            <div style={{ padding: '8px 10px 3px' }} className="eyebrow">Interactive chapters · start here</div>
          ) : null}
          {results.length === 0 ? (
            <div className="search-empty">
              No matches for “{query}”. Try a concept like <em>Lagrangian</em>, <em>qubit</em>, <em>entropy</em>, or an author name.
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={r.id}
                type="button"
                data-idx={i}
                className={`search-result${i === active ? ' active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => { navigate(r.path); closeSearch(); }}
              >
                <div className="top">
                  <span>{r.kind === 'content' ? 'Interactive chapter' : r.status === 'available' ? 'Curriculum · available' : 'Curriculum'}</span>
                  <span>·</span>
                  <span>{r.bookTitle}</span>
                  {r.heading && r.heading !== r.title ? (<><span>·</span><span>{r.heading}</span></>) : null}
                  <ArrowRight size={11} style={{ marginLeft: 'auto' }} />
                </div>
                <div className="title">{highlight(r.title, tokens)}</div>
                <div className="snippet">{highlight(r.text.slice(0, 200), tokens)}</div>
              </button>
            ))
          )}
        </div>
        <div className="search-foot">
          <span><kbd className="kbd">↑</kbd><kbd className="kbd">↓</kbd> navigate</span>
          <span><kbd className="kbd">↵</kbd> open</span>
          <span><kbd className="kbd">esc</kbd> close</span>
          <span style={{ marginLeft: 'auto' }}><CornerDownLeft size={11} /> {searchIndex.length.toLocaleString()} indexed entries</span>
        </div>
      </div>
    </div>
  );
}
