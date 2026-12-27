import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { Topbar } from './components/navigation/Topbar';
import { LeftSidebar } from './components/navigation/LeftSidebar';
import { SearchPalette } from './components/navigation/SearchPalette';
import { GlobalAudioPlayer } from './components/audiobook/GlobalAudioPlayer';
import { TutorPanel } from './components/audiobook/TutorPanel';
import { AudioPlayerProvider } from './components/audiobook/AudioPlayerContext';
import { HomePage } from './pages/HomePage';
import { BookPage } from './pages/BookPage';
import { ReaderPage } from './pages/ReaderPage';
import { AudiobookPage } from './pages/AudiobookPage';
import { LecturePage } from './pages/LecturePage';
import { GraphPage } from './pages/GraphPage';
import { LabPage } from './pages/LabPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { useLibraryStore } from './stores/useLibraryStore';
import { useAudioStore } from './stores/useAudioStore';
import { useUiStore } from './stores/useUiStore';
import { useTheme } from './hooks/useTheme';

function Shell() {
  useTheme();
  const location = useLocation();
  const sidebarLeftOpen = useLibraryStore((s) => s.sidebarLeftOpen);
  const sidebarRightOpen = useLibraryStore((s) => s.sidebarRightOpen);
  const mobileNavOpen = useLibraryStore((s) => s.mobileNavOpen);
  const mobileRailOpen = useLibraryStore((s) => s.mobileRailOpen);
  const setMobileNavOpen = useLibraryStore((s) => s.setMobileNavOpen);
  const setMobileRailOpen = useLibraryStore((s) => s.setMobileRailOpen);
  const currentLecture = useAudioStore((s) => s.current);
  const openSearch = useUiStore((s) => s.openSearch);
  const closeSearch = useUiStore((s) => s.closeSearch);

  const isReader = location.pathname.startsWith('/read/');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const ui = useUiStore.getState();
        if (ui.searchOpen) ui.closeSearch(); else ui.openSearch();
      } else if (e.key === 'Escape') {
        const ui = useUiStore.getState();
        if (ui.searchOpen) ui.closeSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    // Close mobile drawers whenever navigation occurs.
    setMobileNavOpen(false);
    setMobileRailOpen(false);
  }, [location.pathname, location.search, setMobileNavOpen, setMobileRailOpen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const mainCls = [
    'app-main',
    sidebarLeftOpen ? 'with-left' : '',
    isReader && sidebarRightOpen ? 'with-right' : '',
    currentLecture ? 'has-player' : '',
  ].filter(Boolean).join(' ');

  const scrimOpen = mobileNavOpen || mobileRailOpen;

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
      <Topbar />
      <LeftSidebar />
      <main id="main-content" className={mainCls} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:bookId" element={<BookPage />} />
          <Route path="/read/:bookId/:chapterId" element={<ReaderPage />} />
          <Route path="/audiobook" element={<AudiobookPage />} />
          <Route path="/lecture/:bookId/:chapterId" element={<LecturePage />} />
          <Route path="/graph" element={<GraphPage />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="*" element={
            <div className="page narrow">
              <div className="empty-state">
                <div className="eyebrow" style={{ marginBottom: 8 }}>404</div>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, marginBottom: 8 }}>This page is not in the library.</h1>
                <p>Check the address, or return to the shelves.</p>
                <Link to="/" className="btn primary" style={{ marginTop: 14 }}>Back to the library</Link>
              </div>
            </div>
          } />
        </Routes>
      </main>
      {scrimOpen ? (
        <div
          className="drawer-scrim"
          onClick={() => { setMobileNavOpen(false); setMobileRailOpen(false); }}
          aria-hidden="true"
        />
      ) : null}
      <SearchPalette />
      <TutorPanel />
      <GlobalAudioPlayer />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AudioPlayerProvider>
        <Shell />
      </AudioPlayerProvider>
    </HashRouter>
  );
}
