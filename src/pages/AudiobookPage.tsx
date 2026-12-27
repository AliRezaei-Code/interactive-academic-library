import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Headphones, ListMusic, Pause, Play, Plus, Search, X } from 'lucide-react';
import { getBook, getModule, modules as allModules } from '../engine/content/library';
import { getNarration, estimateLectureDuration } from '../engine/content/narration';
import { LISTENING_MODES, formatDurationWords, formatTime } from '../engine/audio/modes';
import { useAudioPlayer } from '../components/audiobook/AudioPlayerContext';
import { lectureKey, useAudioStore } from '../stores/useAudioStore';

export function AudiobookPage() {
  const player = useAudioPlayer();
  const current = useAudioStore((s) => s.current);
  const positions = useAudioStore((s) => s.positions);
  const recent = useAudioStore((s) => s.recent);
  const queue = useAudioStore((s) => s.queue);
  const enqueue = useAudioStore((s) => s.enqueue);
  const dequeue = useAudioStore((s) => s.dequeue);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'audio' | 'script'>('all');

  const lectures = useMemo(() => {
    return allModules
      .filter((m) => m.narration)
      .map((m) => {
        const narration = getNarration(m.bookId, m.id, m);
        const est = narration ? estimateLectureDuration(narration.segments) : 0;
        return { mod: m, book: getBook(m.bookId), narration, duration: m.audio?.available ? (m.audio.duration ?? est) : est, hasAudio: Boolean(m.audio?.available) };
      });
  }, []);

  const filtered = lectures.filter((l) => {
    if (filter === 'audio' && !l.hasAudio) return false;
    if (filter === 'script' && l.hasAudio) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return `${l.mod.title} ${l.mod.subtitle} ${l.book?.title ?? ''} ${l.book?.author ?? ''} ${l.book?.category ?? ''} ${l.narration?.description ?? ''}`.toLowerCase().includes(q);
  });

  const totalAudioSec = lectures.reduce((s, l) => s + l.duration, 0);
  const withAudio = lectures.filter((l) => l.hasAudio).length;
  const totalSegments = lectures.reduce((s, l) => s + (l.narration?.segments.length ?? 0), 0);
  const recentValid = recent.map((r) => ({ ...r, mod: getModule(r.bookId, r.chapterId), book: getBook(r.bookId) })).filter((r) => r.mod?.narration).slice(0, 4);
  const groups = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const l of filtered) {
      const key = l.book?.shortTitle || l.mod.bookId;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(l);
    }
    return [...map.entries()];
  }, [filtered]);

  const play = (bookId: string, chapterId: string) => {
    const st = useAudioStore.getState();
    const same = st.current?.bookId === bookId && st.current?.chapterId === chapterId;
    if (same) player.togglePlay();
    else player.playLecture(bookId, chapterId, { autoplay: true });
  };

  return (
    <div className="page">
      <section className="audio-hero">
        <div>
          <div className="page-kicker">
            <span className="chip accent"><Headphones size={11} /> Theoria Lectures</span>
            <span className="eyebrow">Listen away from the screen</span>
          </div>
          <h1>University lectures,<br />not read-aloud text.</h1>
          <p>
            Every interactive chapter has a dedicated spoken lecture: conversational explanations, anticipated questions, worked numbers, misconceptions, and the research connection — all written for the ear, then synchronized with equations and live visualizations when you return to the screen.
          </p>
        </div>
        <div className="audio-stats" aria-label="Audiobook statistics">
          <div className="audio-stat"><div className="num">{lectures.length}</div><div className="lbl">Lectures</div></div>
          <div className="audio-stat"><div className="num">{formatDurationWords(totalAudioSec)}</div><div className="lbl">{withAudio > 0 ? 'Total duration' : 'Estimated duration'}</div></div>
          <div className="audio-stat"><div className="num">{withAudio}<span style={{ color: 'var(--faint)', fontSize: 18 }}>/{lectures.length}</span></div><div className="lbl">Generated MP3s</div></div>
          <div className="audio-stat"><div className="num">{totalSegments}</div><div className="lbl">Narrated segments</div></div>
        </div>
      </section>

      {recentValid.length > 0 ? (
        <section aria-label="Continue listening" style={{ marginTop: 24 }}>
          <div className="section-heading" style={{ marginTop: 0 }}>
            <div><div className="eyebrow">Pick up where you left off</div><h2>Continue listening</h2></div>
          </div>
          <div className="book-grid">
            {recentValid.map(({ mod, book, bookId, chapterId }) => {
              if (!mod || !book) return null;
              const pos = positions[lectureKey(bookId, chapterId)];
              const isCur = current?.bookId === bookId && current?.chapterId === chapterId;
              const pct = pos && mod.audio?.duration ? Math.min(100, (pos.time / mod.audio.duration) * 100) : 0;
              return (
                <div key={`${bookId}/${chapterId}`} className="book-card" style={{ minHeight: 190 }}>
                  <div className="top"><span className="code">{book.code}</span><span className="cat">{isCur ? 'NOW LOADED' : 'RECENT'}</span></div>
                  <h3>{mod.title}</h3>
                  <div className="author">{book.shortTitle}</div>
                  <div className="bar" style={{ height: 2, background: 'var(--surface-2)', marginTop: 12 }}><span style={{ display: 'block', height: '100%', width: `${pct}%`, background: 'var(--accent)' }} /></div>
                  <div className="foot">
                    <span>{pos ? `Resume at ${formatTime(pos.time)}` : 'Not started'}</span>
                    <button type="button" className="btn sm primary" onClick={() => player.playLecture(bookId, chapterId, { autoplay: true })}>{isCur && player.playing ? <Pause size={12} /> : <Play size={12} />} {isCur && player.playing ? 'Pause' : 'Resume'}</button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <div className="section-heading">
        <div>
          <div className="eyebrow">Lecture library</div>
          <h2>All lectures &amp; playlists</h2>
        </div>
        <div className="seg-row">
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: 9, top: 9, color: 'var(--muted)' }} />
            <input className="text-input" style={{ paddingLeft: 27, height: 30, width: 200, fontFamily: 'var(--font-ui)' }} placeholder="Search lectures…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search lectures" />
          </div>
          <div className="seg-control">
            <button type="button" className={`seg-btn${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button type="button" className={`seg-btn${filter === 'audio' ? ' active' : ''}`} onClick={() => setFilter('audio')}>Generated audio</button>
            <button type="button" className={`seg-btn${filter === 'script' ? ' active' : ''}`} onClick={() => setFilter('script')}>Browser voice</button>
          </div>
        </div>
      </div>

      {groups.length === 0 ? <div className="empty-state">No lectures match your filter.</div> : null}
      {groups.map(([bookTitle, list]) => (
        <section key={bookTitle} style={{ marginBottom: 24 }}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>{bookTitle} · {list.length} lecture{list.length === 1 ? '' : 's'}</div>
          <div className="lecture-list">
            {list.map(({ mod, book, narration, duration, hasAudio }) => {
              const key = lectureKey(mod.bookId, mod.id);
              const isCur = current?.bookId === mod.bookId && current?.chapterId === mod.id;
              const isPlaying = isCur && player.playing;
              const inQueue = queue.some((q) => lectureKey(q.bookId, q.chapterId) === key);
              const pos = positions[key];
              return (
                <div key={key} className={`lecture-card${isCur ? ' current' : ''}`}>
                  <button type="button" className={`lecture-play${isCur ? '' : ' secondary'}`} onClick={() => play(mod.bookId, mod.id)} aria-label={`${isPlaying ? 'Pause' : 'Play'} ${mod.title}`}>
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  <div style={{ minWidth: 0 }}>
                    <div className="lc-book">{book?.code} · {mod.chapterLabel}</div>
                    <div className="lc-title"><Link to={`/lecture/${mod.bookId}/${mod.id}`}>{mod.title}</Link></div>
                    <div className="lc-meta">
                      <span><Clock size={11} style={{ display: 'inline', verticalAlign: -1 }} /> {formatDurationWords(duration)}</span>
                      <span>{narration?.segments.length ?? 0} segments</span>
                      <span className={`chip ${hasAudio ? 'green' : 'amber'}`} style={{ height: 19 }}>{hasAudio ? 'Generated MP3' : 'Browser voice'}</span>
                      {pos && pos.time > 1 ? <span>saved at {formatTime(pos.time)}</span> : null}
                    </div>
                    <div className="note-line" style={{ marginTop: 5 }}>{mod.subtitle}</div>
                  </div>
                  <div className="lc-side">
                    {!inQueue ? <button type="button" className="btn sm ghost" onClick={() => enqueue(mod.bookId, mod.id)} title="Add to queue"><Plus size={13} /></button> : <span className="chip">Queued</span>}
                    <Link to={`/lecture/${mod.bookId}/${mod.id}`} className="btn sm">Open lecture <BookOpen size={12} /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div className="section-heading">
        <div><div className="eyebrow">Listening modes</div><h2>One lecture, six ways to listen</h2></div>
      </div>
      <div className="feature-row">
        {LISTENING_MODES.slice(0, 3).map((m) => (
          <div className="feature" key={m.id}><div className="idx">{m.short.toUpperCase()}</div><h3>{m.label}</h3><p>{m.description}</p></div>
        ))}
      </div>
      <div className="feature-row" style={{ marginTop: 4 }}>
        {LISTENING_MODES.slice(3).map((m) => (
          <div className="feature" key={m.id}><div className="idx">{m.short.toUpperCase()}</div><h3>{m.label}</h3><p>{m.description}</p></div>
        ))}
      </div>

      <div className="section-heading">
        <div><div className="eyebrow">Playback queue</div><h2>{queue.length > 0 ? `${queue.length} lecture${queue.length === 1 ? '' : 's'} queued` : 'The full shelf is your fallback queue'}</h2></div>
        {queue.length > 0 ? <button type="button" className="btn sm ghost" onClick={() => useAudioStore.getState().setQueue([])}>Clear queue</button> : null}
      </div>
      <p className="note-line" style={{ marginBottom: 10 }}>
        Lectures auto-advance through your queue; if the queue is empty they continue to the next lecture on the shelf. The global player stays with you while you read chapters, and all progress is stored locally.
      </p>
      {queue.length > 0 ? (
        <div className="lecture-list">
          {queue.map((q, i) => {
            const m = getModule(q.bookId, q.chapterId); const b = getBook(q.bookId);
            if (!m) return null;
            return (
              <div key={`${q.bookId}/${q.chapterId}`} className="lecture-card" style={{ padding: '9px 12px' }}>
                <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{String(i + 1).padStart(2, '0')}</span>
                <div><div className="lc-book">{b?.shortTitle}</div><div className="lc-title" style={{ fontSize: 16 }}>{m.title}</div></div>
                <div className="lc-side">
                  <button type="button" className="btn sm ghost" onClick={() => dequeue(i)} aria-label="Remove from queue"><X size={13} /></button>
                  <button type="button" className="btn sm" onClick={() => player.playLecture(q.bookId, q.chapterId, { autoplay: true })}><Play size={12} /> Play</button>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="footer-note">
        <span>Theoria Lectures · narration scripts and generated audio are original teaching material. Playback uses the Media Session API where supported.</span>
        <span className="mono"><ListMusic size={12} style={{ display: 'inline', verticalAlign: -2 }} /> {lectures.length} lectures · {formatDurationWords(totalAudioSec)}</span>
      </div>
    </div>
  );
}
