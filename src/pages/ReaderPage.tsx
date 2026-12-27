import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import {
  ArrowLeft, ArrowRight, Bookmark, BookOpen, Check, ChevronLeft, ChevronRight, Clock, Headphones, Info, Lightbulb,
  ListTree, PanelRight, Play, Scale, Telescope, X,
} from 'lucide-react';
import {
  getAdjacentModules, getBook, getModule, hasChapterMdx, loadChapterComponent, moduleKey, modules as allModules,
} from '../engine/content/library';
import { mdxComponents } from '../components/education/mdxComponents';
import { RightRail, type OutlineItem } from '../components/navigation/RightRail';
import { chapterProgressKey, useLibraryStore } from '../stores/useLibraryStore';
import { formatDurationWords } from '../engine/audio/modes';
import type { ReadingMode } from '../engine/content/types';

const MODES: { id: ReadingMode; label: string; icon: typeof Lightbulb; title: string }[] = [
  { id: 'intuition', label: 'Intuition', icon: Lightbulb, title: 'Plain-language explanations, visualisations and examples' },
  { id: 'rigor', label: 'Rigour', icon: Scale, title: 'Formal definitions, complete derivations and proofs' },
  { id: 'research', label: 'Research', icon: Telescope, title: 'Modern applications, computational implementations and research connections' },
  { id: 'complete', label: 'Complete', icon: BookOpen, title: 'Everything: intuition, rigour and research together' },
];

export function ReaderPage() {
  const { bookId, chapterId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const book = getBook(bookId);
  const mod = getModule(bookId, chapterId);
  const key = bookId && chapterId ? chapterProgressKey(bookId, chapterId) : '';

  const readingMode = useLibraryStore((s) => s.readingMode);
  const setReadingMode = useLibraryStore((s) => s.setReadingMode);
  const progress = useLibraryStore((s) => s.progress);
  const updateProgress = useLibraryStore((s) => s.updateProgress);
  const markVisited = useLibraryStore((s) => s.markVisited);
  const toggleCompleted = useLibraryStore((s) => s.toggleCompleted);
  const addBookmark = useLibraryStore((s) => s.addBookmark);
  const sidebarRightOpen = useLibraryStore((s) => s.sidebarRightOpen);
  const toggleSidebarRight = useLibraryStore((s) => s.toggleSidebarRight);
  const setMobileRailOpen = useLibraryStore((s) => s.setMobileRailOpen);
  const mobileRailOpen = useLibraryStore((s) => s.mobileRailOpen);

  const [Content, setContent] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const articleRef = useRef<HTMLDivElement>(null);
  const lastSavedRef = useRef(0);
  const restoredRef = useRef<string | null>(null);
  const savedScrollRef = useRef(0);
  const restoreRef = useRef(false);

  const prevNext = useMemo(() => {
    const idx = allModules.findIndex((m) => m.bookId === bookId && m.id === chapterId);
    return { prev: idx > 0 ? allModules[idx - 1] : undefined, next: idx >= 0 && idx < allModules.length - 1 ? allModules[idx + 1] : undefined };
  }, [bookId, chapterId]);

  const sameBookAdj = bookId && chapterId ? getAdjacentModules(bookId, chapterId) : {};

  // Load MDX chapter
  useEffect(() => {
    let alive = true;
    setContent(null);
    setLoadError(null);
    setOutline([]);
    setActiveHeading(null);
    if (!bookId || !chapterId || !hasChapterMdx(bookId, chapterId)) {
      setLoadError('No chapter content is registered for this route.');
      return;
    }
    loadChapterComponent(bookId, chapterId)
      .then((m) => { if (alive) setContent(() => m.default); })
      .catch((e) => { if (alive) setLoadError(e instanceof Error ? e.message : 'Could not load chapter'); });
    return () => { alive = false; };
  }, [bookId, chapterId]);

  // On chapter change: remember visit & decide whether to resume the saved position.
  // Resume when explicitly requested (Continue reading) or when returning to the same
  // chapter (reload / revisit), so reading progress survives refreshes.
  useEffect(() => {
    if (!bookId || !chapterId) return;
    const prevLastRead = useLibraryStore.getState().lastRead;
    const explicitRestore = Boolean((location.state as { restore?: boolean } | null)?.restore);
    const sameChapter = prevLastRead?.bookId === bookId && prevLastRead?.chapterId === chapterId;
    const saved = progress[key]?.scroll ?? 0;
    const shouldRestore = explicitRestore || (sameChapter && saved > 0.02);
    restoreRef.current = shouldRestore;
    if (shouldRestore) {
      savedScrollRef.current = saved;
    } else {
      savedScrollRef.current = 0;
      window.scrollTo(0, 0);
    }
    markVisited(bookId, chapterId);
    restoredRef.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, chapterId, key]);

  // Restore scroll once content renders.
  useEffect(() => {
    if (!Content || !bookId || !chapterId) return;
    if (!restoreRef.current) return;
    if (restoredRef.current === key) return;
    restoredRef.current = key;
    const saved = savedScrollRef.current;
    window.setTimeout(() => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.round(saved * max));
      if ((location.state as { restore?: boolean } | null)?.restore) navigate(location.pathname, { replace: true, state: null });
    }, 90);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Content, key]);

  // Collect headings after render / mode changes
  const collectOutline = useCallback(() => {
    const article = articleRef.current;
    if (!article) return;
    const hs = Array.from(article.querySelectorAll<HTMLElement>('h2[id], h3[id]')).map((el) => ({
      id: el.id,
      text: el.textContent?.replace(/^#\s*/, '').trim() ?? '',
      level: Number(el.tagName.slice(1)),
    }));
    setOutline(hs);
  }, []);

  useEffect(() => {
    if (!Content) return;
    collectOutline();
    const timers = [window.setTimeout(collectOutline, 60), window.setTimeout(collectOutline, 400)];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [Content, readingMode, collectOutline]);

  // Scroll spy + reading progress persistence
  useEffect(() => {
    if (!Content) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, window.scrollY / max));
        setScrollPct(ratio);
        // active heading
        const article = articleRef.current;
        if (article) {
          const headings = Array.from(article.querySelectorAll<HTMLElement>('h2[id], h3[id]'));
          let active: string | null = null;
          for (const h of headings) {
            if (h.getBoundingClientRect().top <= 150) active = h.id; else break;
          }
          setActiveHeading(active ?? headings[0]?.id ?? null);
        }
        const now = Date.now();
        if (now - lastSavedRef.current > 450) {
          lastSavedRef.current = now;
          if (key) updateProgress(key, ratio);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      // save on unmount
      if (key) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        updateProgress(key, Math.max(0, Math.min(1, window.scrollY / max)));
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Content, key, outline.length]);

  const changeMode = (mode: ReadingMode) => {
    if (mode === readingMode) return;
    const y = window.scrollY;
    setReadingMode(mode);
    // Preserve approximate reading position across layout changes.
    requestAnimationFrame(() => requestAnimationFrame(() => { window.scrollTo(0, y); }));
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileRailOpen(false);
  };

  const handleBookmark = () => {
    if (!book || !mod) return;
    const heading = outline.find((h) => h.id === activeHeading);
    addBookmark({
      kind: 'chapter', bookId: book.id, chapterId: mod.id, title: mod.title, bookTitle: book.shortTitle || book.title,
      anchor: activeHeading ?? undefined, note: heading ? `at “${heading.text}”` : undefined,
    });
  };

  if (!book || !mod) {
    return (
      <div className="page narrow">
        <div className="empty-state">
          <p>That chapter does not exist or has not been implemented.</p>
          <Link to="/" className="btn primary" style={{ marginTop: 14 }}>Back to the library</Link>
        </div>
      </div>
    );
  }

  const prog = progress[key];
  const completed = Boolean(prog?.completed);
  const noteKey = moduleKey(book.id, mod.id);
  const pct = prog ? Math.max(scrollPct, 0) : scrollPct;

  return (
    <>
      <div className="reader-wrap">
        <header className="reader-head">
          <div className="reader-crumbs">
            <Link to="/">Library</Link>
            <span className="sep">/</span>
            <Link to={`/book/${book.id}`}>{book.shortTitle || book.title}</Link>
            <span className="sep">/</span>
            <span>{mod.chapterLabel}</span>
          </div>
          <div className="page-kicker">
            <span className="chip accent">{mod.chapterLabel}</span>
            <span className="chip">{mod.pageRefs}</span>
            {mod.narration ? (
              <Link to={`/lecture/${book.id}/${mod.id}`} className="chip green"><Headphones size={11} /> {mod.audio?.available ? formatDurationWords(mod.audio.duration ?? 0) : 'Lecture'}</Link>
            ) : null}
          </div>
          <h1 className="reader-title">{mod.title}</h1>
          <p className="reader-subtitle">{mod.subtitle}</p>
          <div className="reader-meta">
            <span className="chip"><Clock size={11} /> {mod.estimatedMinutes} min read</span>
            <span className="chip">{mod.difficulty}</span>
            <span className="chip"><span className="dot green" /> {mod.status.replace(/-/g, ' ')}</span>
            {prog?.completed ? <span className="chip green"><Check size={11} /> Completed</span> : null}
          </div>

          <div className="objectives">
            <h2>What you will be able to do</h2>
            <ul>
              {mod.objectives.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </header>

        <div className="reader-toolbar" role="toolbar" aria-label="Reading controls">
          <div className="mode-switch" role="group" aria-label="Reading mode">
            {MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button key={m.id} type="button" className={readingMode === m.id ? 'active' : ''} onClick={() => changeMode(m.id)} title={m.title} aria-pressed={readingMode === m.id}>
                  <Icon size={11} /> <span>{m.label}</span>
                </button>
              );
            })}
          </div>
          <div className="reader-progress" aria-label={`Reading progress ${Math.round(pct * 100)} percent`}>
            <div className="track"><span style={{ width: `${Math.round(pct * 100)}%` }} /></div>
            <span className="pct">{Math.round(pct * 100)}%</span>
          </div>
          <button type="button" className="toolbar-btn" onClick={handleBookmark} title="Bookmark this chapter"><Bookmark size={13} /><span className="desktop-only">Bookmark</span></button>
          {mod.narration ? (
            <Link to={`/lecture/${book.id}/${mod.id}`} className="toolbar-btn" title="Open the lecture"><Headphones size={13} /><span className="desktop-only">Listen</span></Link>
          ) : null}
          <button type="button" className="btn ghost icon sm desktop-only" onClick={toggleSidebarRight} title={sidebarRightOpen ? 'Collapse reference panel' : 'Open reference panel'} aria-label="Toggle reference panel">
            {sidebarRightOpen ? <PanelRight size={15} /> : <ListTree size={15} />}
          </button>
          <button type="button" className="btn ghost icon sm rail-mobile-bar" onClick={() => setMobileRailOpen(true)} title="Open outline &amp; definitions" aria-label="Open outline and definitions">
            <ListTree size={15} />
          </button>
        </div>

        {loadError ? (
          <div className="status-card">
            <div className="eyebrow">Content error</div>
            <h1>This chapter could not be loaded.</h1>
            <p>{loadError}</p>
          </div>
        ) : !Content ? (
          <div className="reader-loading" aria-live="polite" style={{ padding: '40px 0', color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
            Loading chapter…
          </div>
        ) : (
          <article ref={articleRef}>
            <MDXProvider components={mdxComponents as never}>
              <div className="prose">
                <Content />
              </div>
            </MDXProvider>
          </article>
        )}

        {Content ? (
          <>
            <div className="chapter-source">
              <strong>Source alignment.</strong> This chapter is an original explanation keyed to {book.author}, <em>{book.title}</em> ({book.edition}), {mod.pageRefs}. It follows the source structure and notation conventions but does not reproduce textbook prose. All numerical widgets are computed live by the Theoria mathematics engine.
            </div>

            <div className="reader-end-actions">
              <button type="button" className={`btn ${completed ? '' : 'primary'}`} onClick={() => toggleCompleted(key)}>
                {completed ? <Check size={14} /> : <BookOpen size={14} />} {completed ? 'Completed — click to reopen' : 'Mark chapter complete'}
              </button>
              {mod.narration ? <Link to={`/lecture/${book.id}/${mod.id}`} className="btn"><Headphones size={14} /> Listen to the lecture</Link> : null}
              <Link to={`/book/${book.id}`} className="btn ghost">Book overview &amp; coverage</Link>
            </div>
            <div className="reading-note">Progress, notes, exercise attempts and bookmarks are saved automatically in this browser.</div>

            <nav className="reader-footer" aria-label="Chapter navigation">
              {prevNext.prev ? (
                <Link to={`/read/${prevNext.prev.bookId}/${prevNext.prev.id}`} className="btn ghost" style={{ justifySelf: 'start', height: 'auto', padding: '8px 10px', textAlign: 'left', whiteSpace: 'normal' }}>
                  <ChevronLeft size={16} />
                  <span><span className="eyebrow" style={{ display: 'block' }}>Previous</span>{prevNext.prev.title}</span>
                </Link>
              ) : <span />}
              <span className="eyebrow">{book.code} · {mod.chapterLabel}</span>
              {prevNext.next ? (
                <Link to={`/read/${prevNext.next.bookId}/${prevNext.next.id}`} className="btn next-btn" style={{ height: 'auto', padding: '8px 10px', textAlign: 'right', whiteSpace: 'normal' }}>
                  <span><span className="eyebrow" style={{ display: 'block' }}>Next chapter</span>{prevNext.next.title}</span>
                  <ChevronRight size={16} />
                </Link>
              ) : <span />}
            </nav>
            {sameBookAdj.next ? (
              <div className="note-line" style={{ textAlign: 'center', marginTop: 10 }}>
                More in {book.shortTitle}: <Link to={`/read/${sameBookAdj.next.bookId}/${sameBookAdj.next.id}`} style={{ textDecoration: 'underline' }}>{sameBookAdj.next.title}</Link>
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      <RightRail
        module={mod}
        outline={outline}
        activeHeading={activeHeading}
        onHeadingClick={scrollToHeading}
        noteKey={noteKey}
        onCloseMobile={() => setMobileRailOpen(false)}
      />
    </>
  );
}
