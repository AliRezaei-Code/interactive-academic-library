import { Link } from 'react-router-dom';
import { Bookmark, Check, Clock, Headphones, MessageSquareText, Trash2 } from 'lucide-react';
import { getBook, getModule, modules as allModules } from '../engine/content/library';
import { chapterProgressKey, useLibraryStore } from '../stores/useLibraryStore';
import { useAudioStore } from '../stores/useAudioStore';
import { formatTime } from '../engine/audio/modes';

export function BookmarksPage() {
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const removeBookmark = useLibraryStore((s) => s.removeBookmark);
  const notes = useLibraryStore((s) => s.notes);
  const progress = useLibraryStore((s) => s.progress);
  const audioBookmarks = useAudioStore((s) => s.bookmarks);
  const removeAudioBookmark = useAudioStore((s) => s.removeAudioBookmark);
  const positions = useAudioStore((s) => s.positions);

  const noteEntries = Object.entries(notes).filter(([, text]) => text.trim().length > 0);
  const completed = allModules.filter((m) => progress[chapterProgressKey(m.bookId, m.id)]?.completed);
  const inProgress = allModules.filter((m) => {
    const p = progress[chapterProgressKey(m.bookId, m.id)];
    return p && !p.completed && p.scroll > 0.02;
  }).sort((a, b) => (progress[chapterProgressKey(b.bookId, b.id)]?.lastReadAt ?? 0) - (progress[chapterProgressKey(a.bookId, a.id)]?.lastReadAt ?? 0));

  return (
    <div className="page" style={{ maxWidth: 1080 }}>
      <div className="page-kicker"><span className="chip accent">Personal study record</span><span className="eyebrow">Stored only in this browser</span></div>
      <h1 className="page-title">Bookmarks, notes &amp; progress</h1>
      <p className="page-sub">Everything here lives in <span className="mono">localStorage</span> — no account, no server, no telemetry. Clearing site data resets it.</p>

      <div className="section-heading"><div><div className="eyebrow">Reading</div><h2>In progress &amp; completed</h2></div><span className="link-quiet">{inProgress.length} in progress · {completed.length} completed</span></div>
      {inProgress.length === 0 && completed.length === 0 ? (
        <div className="empty-state">No reading progress yet. Open a chapter and your place will be saved automatically.</div>
      ) : (
        <div className="book-grid">
          {[...inProgress, ...completed].map((m) => {
            const p = progress[chapterProgressKey(m.bookId, m.id)];
            const b = getBook(m.bookId);
            if (!p) return null;
            return (
              <Link key={`${m.bookId}/${m.id}`} to={`/read/${m.bookId}/${m.id}`} state={{ restore: true }} className="book-card" style={{ minHeight: 170 }}>
                <div className="top"><span className="code">{b?.code}</span><span className="cat">{p.completed ? 'COMPLETED' : `${Math.round(p.scroll * 100)}% READ`}</span></div>
                <h3>{m.title}</h3>
                <div className="author">{b?.shortTitle}</div>
                <div className="foot"><span className="status available"><span className={`dot${p.completed ? ' green' : ' accent'}`} /> {p.completed ? 'Done' : 'Continue reading'}</span><span>→</span></div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="section-heading"><div><div className="eyebrow">Reading bookmarks</div><h2>Saved chapters</h2></div><span className="link-quiet">{bookmarks.length} saved</span></div>
      {bookmarks.length === 0 ? <div className="empty-state">No chapter bookmarks yet. Use the Bookmark button in the reading toolbar.</div> : (
        <div className="lecture-list">
          {bookmarks.map((b) => {
            const mod = getModule(b.bookId, b.chapterId);
            const book = getBook(b.bookId);
            return (
              <div key={b.id} className="lecture-card" style={{ padding: '10px 14px' }}>
                <Bookmark size={17} style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="lc-book">{book?.shortTitle} · {new Date(b.createdAt).toLocaleDateString()}</div>
                  <div className="lc-title" style={{ fontSize: 17 }}>{mod ? <Link to={`/read/${b.bookId}/${b.chapterId}`}>{b.title}</Link> : b.title}</div>
                  {b.note ? <div className="note-line">{b.note}</div> : null}
                </div>
                <div className="lc-side">
                  {mod ? <Link to={`/read/${b.bookId}/${b.chapterId}`} className="btn sm">Open</Link> : null}
                  <button type="button" className="btn ghost icon sm" onClick={() => removeBookmark(b.id)} aria-label="Remove bookmark"><Trash2 size={13} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="section-heading"><div><div className="eyebrow">Lecture bookmarks</div><h2>Saved timestamps</h2></div><span className="link-quiet">{audioBookmarks.length} saved</span></div>
      {audioBookmarks.length === 0 ? <div className="empty-state">No lecture timestamps yet. Use the bookmark button in the audio player or a lecture page.</div> : (
        <div className="lecture-list">
          {audioBookmarks.map((b) => {
            const book = getBook(b.bookId); const mod = getModule(b.bookId, b.chapterId);
            return (
              <div key={b.id} className="lecture-card" style={{ padding: '10px 14px' }}>
                <Headphones size={17} style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="lc-book">{book?.shortTitle} · {formatTime(b.time)}</div>
                  <div className="lc-title" style={{ fontSize: 17 }}><Link to={`/lecture/${b.bookId}/${b.chapterId}`}>{mod?.title ?? b.chapterId}</Link></div>
                  <div className="note-line">{b.label}</div>
                </div>
                <div className="lc-side">
                  <Link to={`/lecture/${b.bookId}/${b.chapterId}`} className="btn sm">Open lecture</Link>
                  <button type="button" className="btn ghost icon sm" onClick={() => removeAudioBookmark(b.id)} aria-label="Remove lecture bookmark"><Trash2 size={13} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="section-heading"><div><div className="eyebrow">Personal notes</div><h2>Margin notes</h2></div><span className="link-quiet">{noteEntries.length} chapters annotated</span></div>
      {noteEntries.length === 0 ? <div className="empty-state">No notes yet. The right sidebar of every chapter has a local-only notes box.</div> : (
        <div className="lecture-list">
          {noteEntries.map(([key, text]) => {
            const [bookId, chapterId] = key.split('/');
            const mod = getModule(bookId, chapterId); const book = getBook(bookId);
            return (
              <div key={key} className="lecture-card" style={{ padding: '12px 14px', alignItems: 'start' }}>
                <MessageSquareText size={17} style={{ color: 'var(--accent)', marginTop: 2 }} />
                <div>
                  <div className="lc-book">{book?.shortTitle}</div>
                  <div className="lc-title" style={{ fontSize: 17 }}><Link to={`/read/${bookId}/${chapterId}`}>{mod?.title ?? chapterId}</Link></div>
                  <div className="note-line" style={{ marginTop: 6, whiteSpace: 'pre-wrap' }}>{text}</div>
                </div>
                <div className="lc-side">{mod ? <Link to={`/read/${bookId}/${chapterId}`} className="btn sm">Open chapter</Link> : null}</div>
              </div>
            );
          })}
        </div>
      )}

      <div className="section-heading"><div><div className="eyebrow">Exercise mastery</div><h2>Solved exercises</h2></div></div>
      <SolvedExercises />
      <div className="footer-note"><span>Theoria · progress and notes are device-local. Use the same browser profile to keep them.</span><span className="mono"><Clock size={11} style={{ display: 'inline', verticalAlign: -1 }} /> {Object.keys(positions).length} lectures with saved position</span></div>
    </div>
  );
}

function SolvedExercises() {
  const exercises = useLibraryStore((s) => s.exercises);
  const entries = Object.entries(exercises).filter(([, e]) => e.solved);
  if (entries.length === 0) return <div className="empty-state">No solved exercises recorded yet. Submit an answer inside any chapter to track mastery.</div>;
  return (
    <div className="lecture-list">
      {entries.map(([id, e]) => {
        const book = getBook(e.bookId); const mod = getModule(e.bookId, e.chapterId);
        return (
          <div key={id} className="lecture-card" style={{ padding: '9px 14px' }}>
            <Check size={16} style={{ color: 'var(--green)' }} />
            <div>
              <div className="lc-book">{book?.shortTitle} · Exercise {id}</div>
              <div className="lc-title" style={{ fontSize: 16 }}><Link to={`/read/${e.bookId}/${e.chapterId}`}>{mod?.title}</Link></div>
              <div className="note-line">{e.attempts} attempt{e.attempts === 1 ? '' : 's'} · {e.hintsUsed} hint{e.hintsUsed === 1 ? '' : 's'} used{e.selfReported ? ' · self-assessed' : ''}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
