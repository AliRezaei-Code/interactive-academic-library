import { Link, matchPath, useLocation } from 'react-router-dom';
import { ChevronRight, Headphones, Menu, Moon, PanelLeft, Search, Sparkles, Sun } from 'lucide-react';
import { getBook, getModule } from '../../engine/content/library';
import { useLibraryStore } from '../../stores/useLibraryStore';
import { useUiStore } from '../../stores/useUiStore';
import { useTheme } from '../../hooks/useTheme';

export function Topbar() {
  const location = useLocation();
  const { resolved, toggleTheme } = useTheme();
  const openSearch = useUiStore((s) => s.openSearch);
  const setTutorOpen = useUiStore((s) => s.setTutorOpen);
  const toggleSidebarLeft = useLibraryStore((s) => s.toggleSidebarLeft);
  const setMobileNavOpen = useLibraryStore((s) => s.setMobileNavOpen);
  const setMobileRailOpen = useLibraryStore((s) => s.setMobileRailOpen);

  const readMatch = matchPath({ path: '/read/:bookId/:chapterId', end: false }, location.pathname);
  const bookMatch = matchPath({ path: '/book/:bookId', end: true }, location.pathname);
  const lectureMatch = matchPath({ path: '/lecture/:bookId/:chapterId', end: true }, location.pathname);
  const bookId = readMatch?.params.bookId ?? bookMatch?.params.bookId ?? lectureMatch?.params.bookId;
  const book = getBook(bookId);
  const mod = readMatch ? getModule(readMatch.params.bookId, readMatch.params.chapterId) : undefined;

  let crumbs: React.ReactNode = null;
  if (mod && book) {
    crumbs = (
      <>
        <Link to={`/book/${book.id}`}>{book.shortTitle || book.title}</Link>
        <ChevronRight size={12} className="sep" />
        <span className="current">{mod.title}</span>
      </>
    );
  } else if (book) {
    crumbs = (
      <>
        <Link to="/">Library</Link>
        <ChevronRight size={12} className="sep" />
        <span className="current">{book.title}</span>
      </>
    );
  } else if (lectureMatch) {
    const lec = getModule(lectureMatch.params.bookId, lectureMatch.params.chapterId);
    crumbs = (
      <>
        <Link to="/audiobook">Audiobooks</Link>
        <ChevronRight size={12} className="sep" />
        <span className="current">{lec?.title ?? 'Lecture'}</span>
      </>
    );
  } else if (location.pathname === '/audiobook') {
    crumbs = <span className="current">Audiobooks &amp; Lectures</span>;
  } else if (location.pathname === '/graph') {
    crumbs = <span className="current">Concept Graph</span>;
  } else if (location.pathname === '/lab') {
    crumbs = <span className="current">Widget Lab</span>;
  } else if (location.pathname === '/bookmarks') {
    crumbs = <span className="current">Bookmarks &amp; Notes</span>;
  }

  const handleMobileNav = () => {
    setMobileNavOpen(true);
    setMobileRailOpen(false);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button type="button" className="btn ghost icon sidebar-toggle desktop-only" onClick={toggleSidebarLeft} aria-label="Toggle navigation sidebar" title="Toggle sidebar">
          <PanelLeft size={17} />
        </button>
        <button type="button" className="btn ghost icon mobile-only" onClick={handleMobileNav} aria-label="Open navigation menu" title="Menu">
          <Menu size={18} />
        </button>
        <Link to="/" className="brand" aria-label="Theoria home">
          <span className="brand-mark" aria-hidden="true">Θ</span>
          <span className="brand-name">THEORIA</span>
          <span className="brand-sub">Interactive Library</span>
        </Link>
        {crumbs ? (
          <nav className="topbar-crumbs" aria-label="Breadcrumb">
            {crumbs}
          </nav>
        ) : null}
      </div>
      <div className="topbar-right">
        <button type="button" className="search-trigger" onClick={openSearch} aria-label="Search the library (Ctrl+K)">
          <Search size={14} />
          <span className="grow">Search the library…</span>
          <kbd className="kbd">⌘K</kbd>
        </button>
        <button type="button" className="ai-pill desktop-only" onClick={() => setTutorOpen(true)} title="Optional AI tutor (requires server-side API key)"><Sparkles size={12} /><span>AI tutor</span></button>
        <Link to="/audiobook" className="btn ghost icon" title="Audiobooks &amp; lectures" aria-label="Audiobooks and lectures">
          <Headphones size={17} />
        </Link>
        <button type="button" className="btn ghost icon" onClick={toggleTheme} title={`Switch to ${resolved === 'dark' ? 'light' : 'dark'} theme`} aria-label="Toggle color theme">
          {resolved === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}
