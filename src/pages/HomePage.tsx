import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Headphones, Play, Sparkles } from 'lucide-react';
import { books, booksByGroup, getBook, getModule, getModulesForBook, modules } from '../engine/content/library';
import type { BookManifest, ModuleRecord } from '../engine/content/types';
import { chapterProgressKey, useLibraryStore } from '../stores/useLibraryStore';
import { formatDurationWords } from '../engine/audio/modes';

export function HomePage() {
  const navigate = useNavigate();
  const lastRead = useLibraryStore((s) => s.lastRead);
  const progress = useLibraryStore((s) => s.progress);
  const [shelf, setShelf] = useState<string>('available');
  const [groupFilter, setGroupFilter] = useState<string>('all');

  const lastModule = lastRead ? getModule(lastRead.bookId, lastRead.chapterId) : undefined;
  const lastBook = lastRead ? getBook(lastRead.bookId) : undefined;
  const lastProgress = lastRead ? progress[chapterProgressKey(lastRead.bookId, lastRead.chapterId)] : undefined;
  const firstModule = modules.find((m) => m.audio?.available) ?? modules[0];

  const totals = useMemo(() => {
    const pages = books.reduce((s, b) => s + (b.stats.pages ?? 0), 0);
    const tocNodes = books.reduce((s, b) => s + b.stats.totalNodes, 0);
    const audioMinutes = modules.reduce((s, m) => s + (m.audio?.duration ?? 0), 0) / 60;
    const narrationMinutes = modules.reduce((s, m) => s + (m.narration?.estimatedMinutes ?? 0), 0);
    return { pages, tocNodes, audioMinutes, narrationMinutes };
  }, []);

  const groups = booksByGroup();
  const shelved = useMemo(() => {
    let list: BookManifest[] = shelf === 'available' ? books.filter((b) => b.implementedModules.length > 0) : shelf === 'all' ? books : books.filter((b) => b.group === shelf);
    if (groupFilter !== 'all' && shelf !== 'all') list = list.filter((b) => b.group === groupFilter);
    return list;
  }, [shelf, groupFilter]);

  const featuredModules = useMemo(() => {
    const preferred = ['least-action', 'quantum-circuits', 'reversible-computation', 'mapping-argument', 'vector-analysis', 'quantum-behavior'];
    return [...modules].sort((a, b) => {
      const ia = preferred.indexOf(a.id);
      const ib = preferred.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    }).slice(0, 6);
  }, []);

  return (
    <div className="page">
      <section className="home-hero">
        <div>
          <div className="page-kicker">
            <span className="chip accent">Interactive academic library</span>
            <span className="eyebrow">Vol. I · {new Date().getFullYear()}</span>
          </div>
          <h1>Read deeply.<br /><em>Play</em> with the mathematics.</h1>
          <p className="lede">
            A private university library built around first-principles explanations, real interactive mathematics, and lecture-style audio.
            Every chapter begins with the problem that made the idea necessary — then lets you move the parameters and watch the consequences.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn primary" onClick={() => {
              if (lastModule) navigate(`/read/${lastModule.bookId}/${lastModule.id}`, { state: { restore: true } });
              else if (firstModule) navigate(`/read/${firstModule.bookId}/${firstModule.id}`);
            }}>
              <Play size={14} /> {lastModule ? 'Continue reading' : 'Start with a chapter'}
            </button>
            <button type="button" className="btn" onClick={() => document.getElementById('library')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              <BookOpen size={14} /> Explore the library
            </button>
            <Link to="/audiobook" className="btn ghost"><Headphones size={14} /> Audiobooks</Link>
          </div>
        </div>
        <div className="hero-stats" aria-label="Library statistics">
          <div className="hero-stat"><div className="num">{books.length}</div><div className="lbl">Works catalogued</div></div>
          <div className="hero-stat"><div className="num">{totals.pages.toLocaleString()}</div><div className="lbl">Source pages mapped</div></div>
          <div className="hero-stat"><div className="num">{modules.length}</div><div className="lbl">Interactive chapters</div></div>
          <div className="hero-stat"><div className="num">{totals.audioMinutes > 0 ? formatDurationWords(totals.audioMinutes * 60) : `${totals.narrationMinutes} min`}</div><div className="lbl">{totals.audioMinutes > 0 ? 'Generated lecture audio' : 'Lecture narration scripted'}</div></div>
        </div>
      </section>

      <section className="continue-strip" aria-label="Continue learning">
        {lastModule && lastBook ? (
          <Link to={`/read/${lastBook.id}/${lastModule.id}`} state={{ restore: true }} className="continue-panel">
            <div>
              <div className="eyebrow">Continue reading · {lastBook.shortTitle}</div>
              <div className="cp-title">{lastModule.title}</div>
              <div className="cp-sub">{lastModule.chapterLabel} · {lastModule.estimatedMinutes} min read</div>
            </div>
            <div className="cp-foot">
              <span>{lastProgress?.completed ? 'Completed — revisit' : lastProgress ? `${Math.round(lastProgress.scroll * 100)}% read` : 'Saved in this browser'}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--ink)' }}>Resume <ArrowRight size={13} /></span>
            </div>
          </Link>
        ) : (
          <div className="continue-panel">
            <div>
              <div className="eyebrow">Begin with the reference chapter</div>
              <div className="cp-title">The Principle of Least Action</div>
              <div className="cp-sub">Landau &amp; Lifshitz, Mechanics · Chapter I, §§1–5 · interactive derivation + narration</div>
            </div>
            <div className="cp-foot">
              <Link to="/read/landau-mechanics/least-action" className="btn primary sm">Start reading <ArrowRight size={13} /></Link>
            </div>
          </div>
        )}
        {firstModule ? (
          <div className="continue-panel" style={{ cursor: 'default' }}>
            <div>
              <div className="eyebrow">Lecture mode · {firstModule.bookId.replace(/-/g, ' ')}</div>
              <div className="cp-title">{firstModule.title}</div>
              <div className="cp-sub">
                {firstModule.audio?.available
                  ? `${formatDurationWords(firstModule.audio.duration ?? 0)} narrated lecture · synchronized transcript and visuals`
                  : firstModule.narration
                    ? `${firstModule.narration.estimatedMinutes} min narration script · browser voice or generate audio locally`
                    : 'Narration script in progress'}
              </div>
            </div>
            <div className="cp-foot">
              <Link to={`/lecture/${firstModule.bookId}/${firstModule.id}`} className="btn sm"><Headphones size={13} /> Open lecture</Link>
            </div>
          </div>
        ) : null}
      </section>

      <div className="section-heading">
        <div>
          <div className="eyebrow">Reference chapters</div>
          <h2>Deep, interactive, mathematically honest</h2>
        </div>
        <Link to="/graph" className="link-quiet inline-flex items-center gap-1">Concept graph <ArrowUpRight size={12} /></Link>
      </div>
      <div className="book-grid">
        {featuredModules.map((m) => {
          const b = getBook(m.bookId);
          if (!b) return null;
          const p = progress[chapterProgressKey(m.bookId, m.id)];
          return (
            <Link key={`${m.bookId}/${m.id}`} to={`/read/${m.bookId}/${m.id}`} className="book-card" style={{ minHeight: 236 }}>
              <div className="top">
                <span className="code">{b.code} · CH. {m.chapterLabel.replace(/^Chapter\s+/i, '').split('·')[0].trim()}</span>
                <span className="cat">{m.estimatedMinutes} MIN</span>
              </div>
              <h3>{m.title}</h3>
              <div className="author">{b.author}</div>
              <p className="desc">{m.subtitle}</p>
              <div className="foot">
                <span className="status available"><span className={`dot${p?.completed ? ' green' : ' accent'}`} /> {p?.completed ? 'Completed' : `${m.widgets.length} interactive elements`}</span>
                <span className="arrow"><ArrowRight size={15} /></span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="section-heading" id="library">
        <div>
          <div className="eyebrow">The shelves</div>
          <h2>The complete library</h2>
        </div>
        <div className="shelf-tabs" role="tablist" aria-label="Filter shelf">
          <button type="button" className={`shelf-tab${shelf === 'available' ? ' active' : ''}`} onClick={() => setShelf('available')}>With chapters</button>
          <button type="button" className={`shelf-tab${shelf === 'all' ? ' active' : ''}`} onClick={() => setShelf('all')}>All works</button>
          {groups.map((g) => (
            <button key={g.group} type="button" className={`shelf-tab${shelf === g.group ? ' active' : ''}`} onClick={() => setShelf(g.group)}>{g.group}</button>
          ))}
        </div>
      </div>
      {shelf !== 'all' && shelf !== 'available' ? (
        <div className="audio-filter-row" style={{ marginTop: 0 }}>
          <span className="eyebrow">Narrow by group</span>
          <div className="preset-row">
            <button type="button" className={`preset-btn${groupFilter === 'all' ? ' active' : ''}`} onClick={() => setGroupFilter('all')}>All</button>
            {groups.map((g) => (
              <button key={g.group} type="button" className={`preset-btn${groupFilter === g.group ? ' active' : ''}`} onClick={() => setGroupFilter(g.group)}>{g.group}</button>
            ))}
          </div>
        </div>
      ) : null}
      <div className="book-grid">
        {shelved.map((b) => <BookCard key={b.id} book={b} />)}
      </div>
      {shelved.length === 0 ? <div className="empty-state">No works in this shelf yet.</div> : null}

      <div className="section-heading">
        <div>
          <div className="eyebrow">Learning design</div>
          <h2>Three ways into every idea</h2>
        </div>
      </div>
      <div className="feature-row">
        <div className="feature">
          <div className="idx">01 / MODES</div>
          <h3>Intuition, rigour, research</h3>
          <p>Each chapter carries three layers of explanation. Switch modes without losing your place: start with the picture, return for the derivation, then follow the idea into modern research.</p>
        </div>
        <div className="feature">
          <div className="idx">02 / PLAY</div>
          <h3>Real mathematics, not mock-ups</h3>
          <p>Every slider is wired to a tested numerical engine — matrix decompositions, Lorentz boosts, wave functions, quantum circuits, Landauer erasure and more. If an input is invalid, the widget explains why.</p>
        </div>
        <div className="feature">
          <div className="idx">03 / LISTEN</div>
          <h3>A lecture, not text-to-speech</h3>
          <p>Dedicated narration scripts teach each chapter conversationally for listening away from the screen, synchronized with equations and the live visualizations when you return.</p>
        </div>
      </div>

      <div className="footer-note">
        <span>Theoria · a reusable interactive textbook platform. Content is original educational exposition; source PDFs are catalogued for structure only.</span>
        <span className="mono">{books.length} works · {modules.length} chapters implemented · {totals.tocNodes.toLocaleString()} curriculum nodes mapped</span>
      </div>
    </div>
  );
}

function BookCard({ book }: { book: BookManifest }) {
  const progress = useLibraryStore((s) => s.progress);
  const mods = getModulesForBook(book.id);
  const completed = mods.filter((m) => progress[chapterProgressKey(book.id, m.id)]?.completed).length;
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <div className="top">
        <span className="code">{book.code}</span>
        <span className="cat">{book.category.toUpperCase()}</span>
      </div>
      <h3>{book.title}</h3>
      <div className="author">{book.author} · {book.edition}</div>
      <p className="desc">{book.description}</p>
      <div className="foot">
        {mods.length > 0 ? (
          <span className="status available"><span className="dot green" /> {completed}/{mods.length} chapters complete · {mods.length} interactive</span>
        ) : (
          <span className="status"><span className="dot" /> Catalogued · {book.stats.totalNodes} TOC entries</span>
        )}
        <span className="arrow"><ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}
