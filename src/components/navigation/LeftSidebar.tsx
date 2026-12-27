import { useEffect, useMemo, useState } from 'react';
import { Link, matchPath, useLocation } from 'react-router-dom';
import {
  BookOpen, Bookmark, Check, ChevronDown, ChevronRight, Compass, FlaskConical, Headphones, Library, Network, Play, Search, X,
} from 'lucide-react';
import {
  books, booksByGroup, getBook, getModule, getModulesForBook, moduleKey, modules,
} from '../../engine/content/library';
import type { BookManifest, ModuleRecord, TocNode } from '../../engine/content/types';
import { chapterProgressKey, useLibraryStore } from '../../stores/useLibraryStore';
import { formatTime } from '../../engine/audio/modes';

export function LeftSidebar() {
  const location = useLocation();
  const mobileNavOpen = useLibraryStore((s) => s.mobileNavOpen);
  const sidebarLeftOpen = useLibraryStore((s) => s.sidebarLeftOpen);
  const setMobileNavOpen = useLibraryStore((s) => s.setMobileNavOpen);
  const readMatch = matchPath({ path: '/read/:bookId/:chapterId', end: false }, location.pathname);
  const bookMatch = matchPath({ path: '/book/:bookId', end: false }, location.pathname);
  const bookId = readMatch?.params.bookId ?? bookMatch?.params.bookId;
  const activeChapterId = readMatch?.params.chapterId;

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname, location.search, setMobileNavOpen]);

  const cls = `sidebar${sidebarLeftOpen ? '' : ' collapsed'}${mobileNavOpen ? ' mobile-open' : ''}`;
  return (
    <aside className={cls} aria-label="Library navigation">
      <div className="sidebar-scroll">
        {bookId ? (
          <BookSidebarContent bookId={bookId} activeChapterId={activeChapterId} />
        ) : (
          <GlobalSidebarContent />
        )}
      </div>
    </aside>
  );
}

function GlobalSidebarContent() {
  const progress = useLibraryStore((s) => s.progress);
  const lastRead = useLibraryStore((s) => s.lastRead);
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const lastModule = lastRead ? getModule(lastRead.bookId, lastRead.chapterId) : undefined;
  const lastBook = lastRead ? getBook(lastRead.bookId) : undefined;
  const lastProgress = lastRead ? progress[chapterProgressKey(lastRead.bookId, lastRead.chapterId)] : undefined;
  const groups = booksByGroup();
  const audioCount = modules.filter((m) => m.audio?.available).length;

  return (
    <>
      {lastModule && lastBook ? (
        <div className="sidebar-block">
          <div className="sidebar-label"><span className="eyebrow">Continue</span></div>
          <Link to={`/read/${lastBook.id}/${lastModule.id}`} className="continue-card">
            <div className="eyebrow">{lastBook.shortTitle}</div>
            <div className="title">{lastModule.title}</div>
            <div className="meta">{lastProgress?.completed ? 'Completed' : lastProgress ? `${Math.round(lastProgress.scroll * 100)}% read` : 'Not started'}</div>
            <div className="bar"><span style={{ width: `${Math.round((lastProgress?.scroll ?? 0) * 100)}%` }} /></div>
          </Link>
        </div>
      ) : null}
      <div className="sidebar-block">
        <div className="sidebar-label"><span className="eyebrow">Study</span></div>
        <nav className="nav-list" aria-label="Primary">
          <Link to="/" className="nav-item"><Library size={15} />Library<span className="count">{books.length}</span></Link>
          <Link to="/audiobook" className="nav-item"><Headphones size={15} />Audiobooks<span className="count">{audioCount || modules.length}</span></Link>
          <Link to="/graph" className="nav-item"><Network size={15} />Concept graph</Link>
          <Link to="/lab" className="nav-item"><FlaskConical size={15} />Widget lab</Link>
          <Link to="/bookmarks" className="nav-item"><Bookmark size={15} />Bookmarks<span className="count">{bookmarks.length || ''}</span></Link>
        </nav>
      </div>
      <div className="sidebar-divider" />
      <div className="sidebar-block">
        <div className="sidebar-label"><span className="eyebrow">Shelves</span><span className="eyebrow">{books.length} works</span></div>
        {groups.map(({ group, books: list }) => (
          <div key={group} style={{ marginBottom: 14 }}>
            <div className="eyebrow" style={{ padding: '4px 8px 6px', color: 'var(--faint)' }}>{group}</div>
            <div className="nav-list">
              {list.map((b) => (
                <Link key={b.id} to={`/book/${b.id}`} className="nav-item" title={b.title}>
                  <span className={`dot${b.implementedModules.length ? ' green' : ''}`} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.shortTitle || b.title}</span>
                  <span className="count">{b.stats.pages ?? '—'}p</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function BookSidebarContent({ bookId, activeChapterId }: { bookId: string; activeChapterId?: string }) {
  const book = getBook(bookId);
  const mods = getModulesForBook(bookId);
  const progress = useLibraryStore((s) => s.progress);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!book) return;
    const initial: Record<string, boolean> = {};
    for (const ch of book.toc) {
      if (ch.moduleId || ch.children?.some((c) => c.moduleId)) initial[ch.id] = true;
    }
    if (activeChapterId) {
      const mod = getModule(bookId, activeChapterId);
      const covered = new Set(mod?.coveredNodeIds ?? []);
      for (const ch of book.toc) {
        if (covered.has(ch.id) || ch.children?.some((c) => covered.has(c.id))) initial[ch.id] = true;
      }
    }
    setOpenChapters(initial);
  }, [bookId, activeChapterId, book]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return booksByGroup()
      .map(({ group, books: list }) => ({
        group,
        books: q ? list.filter((b) => `${b.title} ${b.author} ${b.category} ${b.code}`.toLowerCase().includes(q)) : list,
      }))
      .filter((g) => g.books.length > 0);
  }, [query]);

  if (!book) return null;

  const toggle = (id: string) => setOpenChapters((s) => ({ ...s, [id]: !s[id] }));

  return (
    <>
      <div className="sidebar-block">
        <div className="sidebar-label"><span className="eyebrow">Current textbook</span></div>
        <div className="book-picker">
          <button type="button" className="book-picker-btn" onClick={() => setPickerOpen((v) => !v)} aria-expanded={pickerOpen} aria-haspopup="listbox">
            <span style={{ minWidth: 0, flex: 1 }}>
              <span className="code">{book.code} · {book.category.toUpperCase()}</span>
              <div className="name">{book.shortTitle || book.title}</div>
              <div className="sub">{book.author}</div>
            </span>
            <ChevronDown size={15} className="chev" />
          </button>
          {pickerOpen ? (
            <>
              <div className="popover-backdrop" onClick={() => setPickerOpen(false)} />
              <div className="book-menu" role="listbox" aria-label="Choose a textbook">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Search size={14} style={{ color: 'var(--muted)', flex: 'none' }} />
                  <input autoFocus placeholder={`Search ${books.length} works…`} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Filter textbooks" />
                  <button type="button" className="btn icon sm ghost" onClick={() => setPickerOpen(false)} aria-label="Close book picker"><X size={14} /></button>
                </div>
                {groups.map(({ group, books: list }) => (
                  <div key={group}>
                    <div className="group-label eyebrow">{group}</div>
                    {list.map((b) => (
                      <Link key={b.id} to={`/book/${b.id}`} onClick={() => setPickerOpen(false)} role="option" aria-selected={b.id === bookId}>
                        <span className="code">{b.code}</span>
                        <span className="name">{b.shortTitle || b.title}</span>
                        <span className={`dot${b.implementedModules.length ? ' green' : ''}`} title={b.implementedModules.length ? 'Interactive chapters available' : 'Catalogued only'} />
                      </Link>
                    ))}
                  </div>
                ))}
                {groups.length === 0 ? <div className="search-empty">No textbook matches “{query}”.</div> : null}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {mods.length > 0 ? (
        <div className="sidebar-block">
          <div className="sidebar-label"><span className="eyebrow">Interactive chapters</span><span className="eyebrow">{mods.length}</span></div>
          <div className="module-links">
            {mods.map((m) => (
              <ModuleSidebarLink key={m.id} mod={m} book={book} active={m.id === activeChapterId} progress={progress[chapterProgressKey(m.bookId, m.id)]} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="sidebar-divider" />
      <div className="sidebar-block">
        <div className="sidebar-label">
          <span className="eyebrow">Contents</span>
          <span className="eyebrow">{book.stats.totalNodes} entries</span>
        </div>
        <div className="toc-tree">
          {book.toc.map((ch) => (
            <TocGroup key={ch.id} book={book} node={ch} open={Boolean(openChapters[ch.id])} onToggle={() => toggle(ch.id)} activeChapterId={activeChapterId} />
          ))}
        </div>
        <Link to={`/book/${book.id}`} className="btn sm" style={{ width: '100%', marginTop: 12 }}>
          <BookOpen size={13} /> Book overview &amp; coverage
        </Link>
      </div>
    </>
  );
}

function ModuleSidebarLink({ mod, book, active, progress }: { mod: ModuleRecord; book: BookManifest; active: boolean; progress?: { scroll: number; completed: boolean } }) {
  const completed = progress?.completed;
  return (
    <Link to={`/read/${book.id}/${mod.id}`} className={`module-link${active ? ' active' : ''}`}>
      <span className="num">{completed ? <Check size={12} /> : String(book.implementedModules.indexOf(mod.id) + 1).padStart(2, '0')}</span>
      <span style={{ minWidth: 0 }}>
        <div className="name">{mod.title}</div>
        <div className="sub">
          {mod.chapterLabel.replace(/^Chapter\s+/i, 'Ch. ').replace(/\s·\s.*$/, '')} · {mod.estimatedMinutes} min
          {mod.audio?.available ? ' · audio' : mod.narration ? ' · lecture' : ''}
        </div>
      </span>
    </Link>
  );
}

function TocGroup({ book, node, open, onToggle, activeChapterId }: { book: BookManifest; node: TocNode; open: boolean; onToggle: () => void; activeChapterId?: string }) {
  const hasChildren = node.children && node.children.length > 0;
  const readTo = node.moduleId ? `/read/${book.id}/${node.moduleId}` : undefined;
  const hasCovered = Boolean(node.moduleId || node.children?.some((c) => c.moduleId || c.children?.some((g) => g.moduleId)));
  return (
    <div className={`toc-group${open ? ' open' : ''}`}>
      <button type="button" className="toc-group-head" onClick={hasChildren ? onToggle : undefined} aria-expanded={hasChildren ? open : undefined}>
        <span className="num">{node.number ?? '·'}</span>
        <span className="name">{node.title}</span>
        {hasCovered ? <span className={`dot state${node.moduleId ? ' accent' : ' green'}`} title="Interactive material available" /> : null}
        {hasChildren ? <ChevronRight size={13} className="chev" /> : null}
      </button>
      {!hasChildren && readTo ? (
        <div className="toc-children">
          <Link to={readTo} className="toc-child covered">
            <span className="dot accent" /><span>Open interactive chapter</span>
          </Link>
        </div>
      ) : null}
      {hasChildren && open ? (
        <div className="toc-children">
          {node.moduleId ? (
            <Link to={`/read/${book.id}/${node.moduleId}`} className="toc-child covered" style={{ fontWeight: 600 }}>
              <Play size={11} /><span>Open chapter reader</span>
            </Link>
          ) : null}
          {node.children.map((child) => (
            <TocChild key={child.id} book={book} node={child} activeChapterId={activeChapterId} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function TocChild({ book, node, activeChapterId }: { book: BookManifest; node: TocNode; activeChapterId?: string }) {
  const readTo = node.moduleId ? `/read/${book.id}/${node.moduleId}` : `/book/${book.id}?entry=${encodeURIComponent(node.id)}`;
  return (
    <>
      <Link to={readTo} className={`toc-child${node.moduleId ? ' covered' : ''}`}>
        {node.moduleId ? <span className={`dot${node.moduleId === activeChapterId ? ' accent' : ' green'}`} /> : <span className="dot" style={{ opacity: 0.45 }} />}
        <span className="num">{node.number ?? ''}</span>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.title}</span>
        {node.page ? <span className="pg">p.{node.page}</span> : null}
      </Link>
      {node.children?.map((sub) => (
        <TocChild key={sub.id} book={book} node={sub} activeChapterId={activeChapterId} />
      ))}
    </>
  );
}
