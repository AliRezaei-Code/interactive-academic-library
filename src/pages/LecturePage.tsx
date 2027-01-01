import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bookmark, BookOpen, Check, ChevronRight, Clock, Download, Headphones, ListPlus, Pause, Play, Radio, Search, Volume2, X,
} from 'lucide-react';
import { getBook, getModule } from '../engine/content/library';
import { estimateLectureDuration, estimateSegmentDuration, getNarration } from '../engine/content/narration';
import { LISTENING_MODES, formatDurationWords, formatTime, modeLabel } from '../engine/audio/modes';
import { useAudioPlayer } from '../components/audiobook/AudioPlayerContext';
import { lectureKey, useAudioStore } from '../stores/useAudioStore';
import { WIDGET_REGISTRY } from '../components/visualizations/widgetRegistry';
import { Tex } from '../components/mathematics/Tex';
import { RichText } from '../components/mathematics/RichText';
import type { NarrationSegment } from '../engine/content/types';

type ViewMode = 'both' | 'transcript' | 'audio';

const TRACK_LABEL: Record<string, string> = {
  opening: 'Opening', intuition: 'Intuition', rigor: 'Rigour', example: 'Example', misconception: 'Misconception',
  research: 'Research', recall: 'Active recall', synthesis: 'Synthesis', revision: 'Revision',
};

export function LecturePage() {
  const { bookId, chapterId } = useParams();
  const book = getBook(bookId);
  const mod = getModule(bookId, chapterId);
  const narration = bookId && chapterId ? getNarration(bookId, chapterId, mod) : undefined;
  const player = useAudioPlayer();
  const current = useAudioStore((s) => s.current);
  const mode = useAudioStore((s) => s.mode);
  const setMode = useAudioStore((s) => s.setMode);
  const segmentIdInStore = useAudioStore((s) => s.segmentId);
  const autoFollow = useAudioStore((s) => s.autoFollowVisual);
  const setAutoFollow = useAudioStore((s) => s.setAutoFollowVisual);
  const audioBookmarks = useAudioStore((s) => s.bookmarks);
  const addAudioBookmark = useAudioStore((s) => s.addAudioBookmark);
  const removeAudioBookmark = useAudioStore((s) => s.removeAudioBookmark);
  const queue = useAudioStore((s) => s.queue);
  const enqueue = useAudioStore((s) => s.enqueue);
  const currentTime = useAudioStore((s) => s.currentTime);
  const duration = useAudioStore((s) => s.duration);

  const [view, setView] = useState<ViewMode>('both');
  const [query, setQuery] = useState('');
  const [openControl, setOpenControl] = useState<{ segId: string; key: string } | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const transcriptRef = useRef<HTMLDivElement>(null);

  // Make this lecture the active player lecture (paused) when opened directly.
  useEffect(() => {
    if (!bookId || !chapterId || !narration) return;
    const st = useAudioStore.getState();
    if (!st.current || st.current.bookId !== bookId || st.current.chapterId !== chapterId) {
      player.playLecture(bookId, chapterId, { autoplay: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, chapterId, narration?.lectureId]);

  useEffect(() => {
    if (!player.recallPauseUntil) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [player.recallPauseUntil]);

  const queueIds = useMemo(() => new Set(player.queueSegments.map((s) => s.id)), [player.queueSegments]);
  const active = player.activeSegment;
  const activeId = active?.id ?? null;

  useEffect(() => {
    if (autoFollow && active?.id) setPinnedId(active.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.id, autoFollow]);
  useEffect(() => {
    if (!pinnedId && active?.id) setPinnedId(active.id);
  }, [active?.id, pinnedId]);

  // Auto-scroll transcript to active segment
  useEffect(() => {
    if (!activeId || view === 'audio' || !transcriptRef.current) return;
    const container = transcriptRef.current;
    const el = container.querySelector<HTMLElement>(`[data-seg-id="${activeId}"]`);
    if (!el) return;
    const top = el.offsetTop - container.offsetTop - 72;
    container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [activeId, view]);

  const fullSegments = narration?.segments ?? [];
  const timestamps = mod?.audio?.available ? mod.audio.timestamps?.segments : undefined;

  const estTimes = useMemo(() => {
    const map = new Map<string, { start: number; duration: number }>();
    let acc = 0;
    for (const s of fullSegments) {
      const d = timestamps?.find((x) => x.id === s.id)?.duration ?? estimateSegmentDuration(s);
      const start = timestamps?.find((x) => x.id === s.id)?.start ?? acc;
      map.set(s.id, { start, duration: d });
      acc += timestamps ? 0 : d;
    }
    return map;
  }, [fullSegments, timestamps]);

  if (!book || !mod || !narration) {
    return (
      <div className="page narrow">
        <div className="empty-state">
          <p>This lecture has not been written yet.</p>
          <p style={{ marginTop: 8 }}>Audiobook lectures are written alongside their chapters — never as placeholder audio.</p>
          <Link to="/audiobook" className="btn primary" style={{ marginTop: 14 }}>Browse available lectures</Link>
        </div>
      </div>
    );
  }

  const pinnedSeg = narration.segments.find((s) => s.id === pinnedId) ?? active;
  const Widget = pinnedSeg?.widget ? WIDGET_REGISTRY[pinnedSeg.widget] : undefined;
  const hasAudio = player.hasAudio;
  const isCurrent = current?.bookId === book.id && current?.chapterId === mod.id;
  const key = lectureKey(book.id, mod.id);
  const inQueue = queue.some((q) => lectureKey(q.bookId, q.chapterId) === key);
  const lectureBookmarks = audioBookmarks.filter((b) => b.bookId === book.id && b.chapterId === mod.id).sort((a, b) => a.time - b.time);
  const mp3Href = mod.audio?.mp3Url ? `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}${mod.audio.mp3Url}` : undefined;
  const recallRemain = player.recallPauseUntil ? Math.max(0, Math.ceil((player.recallPauseUntil - now) / 1000)) : 0;
  const activeEst = active ? estTimes.get(active.id) : undefined;
  const filtered = fullSegments.filter((s) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return `${s.title} ${s.text} ${s.equation ?? ''}`.toLowerCase().includes(q);
  });
  const modeInfo = LISTENING_MODES.find((m) => m.id === mode)!;

  const addBookmarkNow = () => {
    addAudioBookmark({ bookId: book.id, chapterId: mod.id, time: isCurrent ? currentTime : 0, segmentId: active?.id, label: active?.title ?? mod.title });
  };

  const renderControlPanel = (seg: NarrationSegment, controlKey: string) => {
    if (controlKey === 'notation') {
      return (
        <div>
          {seg.equation ? <div style={{ marginBottom: 8 }}><Tex display>{seg.equation}</Tex></div> : null}
          {mod.definitions.slice(0, 4).map((d) => (
            <div key={d.term} className="lecture-def">
              <div className="lecture-def-head">
                <strong>{d.term}</strong>
                {d.symbol ? <span className="lecture-def-sym"><Tex>{d.symbol}</Tex></span> : null}
              </div>
              <RichText text={d.meaning} />
            </div>
          ))}
        </div>
      );
    }
    if (controlKey === 'prereq') {
      return (
        <ul style={{ paddingLeft: 18, margin: 0 }}>
          {mod.prerequisites.map((p) => <li key={p.label} style={{ marginBottom: 4 }}>{p.label}</li>)}
        </ul>
      );
    }
    if (controlKey === 'ai') {
      const text = seg.controls?.ai ?? mod.researchConnections.join(' ');
      return <RichText text={text} />;
    }
    const text = controlKey === 'why' ? seg.controls?.why : controlKey === 'proof' ? seg.controls?.proof : seg.controls?.example;
    return text ? <RichText text={text} /> : null;
  };

  const controlButtons = (seg: NarrationSegment) => {
    const buttons: { key: string; label: string }[] = [];
    if (seg.controls?.why) buttons.push({ key: 'why', label: 'Why does this work?' });
    if (seg.controls?.proof) buttons.push({ key: 'proof', label: 'Show proof' });
    if (seg.controls?.example) buttons.push({ key: 'example', label: 'Show example' });
    buttons.push({ key: 'notation', label: 'Explain notation' });
    if (seg.controls?.ai || mod.researchConnections.length > 0) buttons.push({ key: 'ai', label: 'AI & research connection' });
    buttons.push({ key: 'prereq', label: 'Review prerequisites' });
    return (
      <div className="segment-controls">
        {buttons.map((b) => (
          <button
            key={b.key}
            type="button"
            className={`segment-control-btn${openControl?.segId === seg.id && openControl.key === b.key ? ' on' : ''}`}
            onClick={() => setOpenControl(openControl?.segId === seg.id && openControl.key === b.key ? null : { segId: seg.id, key: b.key })}
          >
            {b.label}
          </button>
        ))}
        <Link to={`/read/${book.id}/${mod.id}`} className="segment-control-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Open full chapter <ChevronRight size={10} /></Link>
      </div>
    );
  };

  return (
    <div className="page" style={{ paddingBottom: 40 }}>
      <header style={{ paddingBottom: 8 }}>
        <div className="reader-crumbs">
          <Link to="/audiobook">Audiobooks</Link>
          <span className="sep">/</span>
          <Link to={`/book/${book.id}`}>{book.shortTitle || book.title}</Link>
          <span className="sep">/</span>
          <span>{mod.chapterLabel}</span>
        </div>
        <div className="page-kicker">
          <span className="chip accent"><Headphones size={11} /> University lecture</span>
          <span className="chip">{mod.chapterLabel}</span>
          <span className={`chip ${hasAudio ? 'green' : 'amber'}`}>{hasAudio ? `Generated audio · ${formatDurationWords(mod.audio?.duration ?? 0)}` : `Narration script · ~${mod.narration?.estimatedMinutes ?? 1} min spoken`}</span>
          <span className="chip">{mod.estimatedMinutes} min read</span>
        </div>
        <h1 className="page-title" style={{ fontSize: 'clamp(30px, 4.6vw, 52px)' }}>{mod.title}</h1>
        <p className="page-sub">{narration.description ?? mod.subtitle}</p>
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={() => { if (!isCurrent) player.playLecture(book.id, mod.id, { autoplay: true }); else player.togglePlay(); }}>
            {isCurrent && player.playing ? <Pause size={14} /> : <Play size={14} />} {isCurrent && player.playing ? 'Pause lecture' : isCurrent && currentTime > 0.5 ? 'Resume lecture' : 'Play lecture'}
          </button>
          {hasAudio && mp3Href ? (
            <a href={mp3Href} download={`${book.id}-${mod.id}.mp3`} className="btn"><Download size={14} /> Download MP3</a>
          ) : null}
          {!inQueue ? <button type="button" className="btn" onClick={() => enqueue(book.id, mod.id)}><ListPlus size={14} /> Add to queue</button> : null}
          <button type="button" className="btn" onClick={addBookmarkNow}><Bookmark size={14} /> Bookmark timestamp</button>
          <Link to={`/read/${book.id}/${mod.id}`} className="btn ghost"><BookOpen size={14} /> Read the chapter</Link>
        </div>
        {!hasAudio ? (
          <div className="lecture-notice" style={{ marginTop: 16 }}>
            <Volume2 size={15} style={{ flex: 'none', marginTop: 1 }} />
            <div>
              <strong>Browser-voice lecture.</strong> This lecture has a complete narration script but no generated MP3 in this build. Playback uses your browser&apos;s Speech Synthesis API; downloadable audio can be produced locally with <span className="mono">python3 scripts/generate_audio.py --lecture {book.id}/{mod.id}</span> (Piper TTS). Generated audio adds precise timestamps and offline MP3 downloads.
            </div>
          </div>
        ) : null}
      </header>

      <div className="section-heading" style={{ marginTop: 22 }}>
        <div>
          <div className="eyebrow">Listening mode</div>
          <h2 style={{ fontSize: 20 }}>Choose how you want to be taught</h2>
        </div>
        <div className="seg-row">
          <span className="eyebrow">View</span>
          <div className="seg-control">
            {([['both', 'Transcript + visuals'], ['transcript', 'Transcript'], ['audio', 'Audio only']] as [ViewMode, string][]).map(([v, l]) => (
              <button key={v} type="button" className={`seg-btn${view === v ? ' active' : ''}`} onClick={() => setView(v)}>{l}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="mode-pills" role="group" aria-label="Listening mode">
        {LISTENING_MODES.map((m) => (
          <button key={m.id} type="button" className={`mode-pill${mode === m.id ? ' active' : ''}`} onClick={() => setMode(m.id)} aria-pressed={mode === m.id}>{m.label}</button>
        ))}
      </div>
      <p className="mode-description">
        {modeInfo.description} · {player.queueSegments.length} segment{player.queueSegments.length === 1 ? '' : 's'} in this mode{player.queueSegments.length > 0 ? ` · ${formatDurationWords(estimateLectureDuration(player.queueSegments))} estimated` : ''}.
      </p>
      {player.queueSegments.length === 0 ? (
        <div className="warn-line" style={{ marginBottom: 16 }}>This lecture has no segments tagged for “{modeLabel(mode)}”. Choose <strong>Complete lecture</strong> or another mode to listen.</div>
      ) : null}

      {view === 'audio' ? (
        <div className="viz-frame" style={{ padding: '34px 24px', textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 12 }}>
          <div className="player-cover" style={{ width: 72, height: 72, fontSize: 30 }}>{book.code.split('-').pop()?.slice(-2)}</div>
          <div className="eyebrow">{book.shortTitle} · {mod.chapterLabel}</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 520, maxWidth: 620 }}>{mod.title}</h2>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--muted)', fontStyle: 'italic', maxWidth: 620 }}>{active?.title ?? 'Ready to play'}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <button type="button" className="btn primary" onClick={player.togglePlay} style={{ height: 44, padding: '0 22px' }}>{player.playing ? <Pause size={16} /> : <Play size={16} />} {player.playing ? 'Pause' : 'Play'}</button>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{formatTime(currentTime)} / {formatTime(duration || (activeEst ? estimateLectureDuration(fullSegments) : 0))}</span>
          </div>
          {active?.equation ? <div style={{ marginTop: 6, overflowX: 'auto', maxWidth: '100%' }}><Tex display>{active.equation}</Tex></div> : null}
          <p className="note-line" style={{ maxWidth: 560, marginTop: 4 }}>
            Audio-only mode is designed to be understood with your eyes closed: every symbol and equation is spoken in words. Return to <button type="button" className="btn ghost sm" onClick={() => setView('both')}>Transcript + visuals</button> when you want to read along and manipulate the simulation.
          </p>
        </div>
      ) : (
        <div className={`lecture-page${view === 'transcript' ? ' single' : ''}`} style={view === 'transcript' ? { gridTemplateColumns: '1fr' } : undefined}>
          <section className="transcript" aria-label="Lecture transcript">
            <div className="transcript-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="eyebrow" style={{ color: 'var(--ink)' }}>Transcript</span>
                <span className="chip">{filtered.length} / {fullSegments.length} segments</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={13} style={{ position: 'absolute', left: 9, top: 9, color: 'var(--muted)' }} />
                  <input className="text-input" style={{ paddingLeft: 27, height: 30, width: 190, fontFamily: 'var(--font-ui)' }} placeholder="Search transcript…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search transcript" />
                </div>
              </div>
            </div>
            <div className="transcript-body" ref={transcriptRef}>
              {filtered.length === 0 ? <div className="search-empty">No segment matches “{query}”.</div> : null}
              {filtered.map((seg) => {
                const isActive = active?.id === seg.id;
                const inMode = queueIds.has(seg.id);
                const ts = timestamps?.find((x) => x.id === seg.id);
                const est = estTimes.get(seg.id);
                const startSec = ts?.start ?? est?.start ?? 0;
                const durSec = ts?.duration ?? est?.duration ?? 0;
                const isQuestion = seg.track === 'recall' && Boolean(seg.recall);
                return (
                  <div key={seg.id} data-seg-id={seg.id} className={`segment${isActive ? ' active' : ''}${!inMode ? ' dimmed' : ''}`}>
                    <div className="segment-head">
                      <span className="track">{TRACK_LABEL[seg.track] ?? seg.track}</span>
                      <span>{formatTime(startSec)} · {Math.max(1, Math.round(durSec))}s</span>
                      <span className="stamp">{inMode ? 'in queue' : `not in ${modeLabel(mode).toLowerCase()}`}</span>
                      <button type="button" className="btn ghost icon sm" style={{ width: 24, height: 24 }} onClick={() => player.playSegment(seg.id)} title="Play from this segment" aria-label={`Play from segment ${seg.title}`}>
                        {isActive && player.playing ? <Pause size={11} /> : <Play size={11} />}
                      </button>
                    </div>
                    <div className="segment-title">{seg.title}</div>
                    <div className="segment-text">{isQuestion ? seg.recall?.question : seg.text}</div>
                    {isQuestion && seg.recall ? (
                      <div className="note-line" style={{ marginTop: 6, fontStyle: 'italic' }}>
                        <strong>Model answer:</strong> {seg.recall.answer}
                      </div>
                    ) : null}
                    {seg.equation ? <div className="segment-eq"><Tex display>{seg.equation}</Tex></div> : null}
                    {isActive && isQuestion && recallRemain > 0 ? (
                      <div className="segment-pause" role="status"><Clock size={11} /> Active recall pause · think for {recallRemain}s — press play to continue</div>
                    ) : null}
                    {controlButtons(seg)}
                    {openControl?.segId === seg.id ? (
                      <div className="segment-extra" role="region" aria-label="Additional explanation">
                        {renderControlPanel(seg, openControl.key)}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {view === 'both' ? (
            <aside className="lecture-side" aria-label="Synchronized visuals and details">
              <div className="side-card">
                <div className="side-card-head">
                  <span className="eyebrow">Synchronized visual</span>
                  {autoFollow ? (
                    <span className="chip green"><Radio size={10} /> Auto-follow on</span>
                  ) : (
                    <button type="button" className="btn sm" onClick={() => setAutoFollow(true)}><Radio size={12} /> Resume sync</button>
                  )}
                </div>
                <div
                  className="side-card-body"
                  onPointerDownCapture={() => { if (autoFollow) setAutoFollow(false); }}
                  title={autoFollow ? 'Interact with the widget to pin it; the lecture will no longer switch it.' : 'Visual pinned — click Resume sync to follow the lecture again.'}
                >
                  {pinnedSeg?.title ? (
                    <div className="note-line" style={{ marginBottom: 8 }}>
                      <strong>{pinnedSeg.title}</strong>{pinnedSeg.id !== active?.id ? ' · pinned while you explore' : ''}
                    </div>
                  ) : null}
                  {Widget ? (
                    <Widget />
                  ) : pinnedSeg?.equation ? (
                    <div className="formula-line"><Tex display>{pinnedSeg.equation}</Tex></div>
                  ) : (
                    <div className="viz-frame" style={{ padding: 16 }}>
                      <div className="eyebrow" style={{ marginBottom: 6 }}>Now explaining</div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600 }}>{pinnedSeg?.title ?? 'Lecture'}</div>
                      <div className="note-line" style={{ marginTop: 6 }}>Listen on: this segment develops the idea in words. The full interactive lab for this chapter is embedded in the reading view.</div>
                    </div>
                  )}
                  <div className="note-line" style={{ marginTop: 8, fontSize: 11 }}>
                    Auto-follow switches visuals when the lecture moves on. Touching the widget pins it so your parameters are never overwritten.
                  </div>
                </div>
              </div>

              <div className="side-card">
                <div className="side-card-head"><span className="eyebrow">Now speaking</span><span className="chip">{active ? TRACK_LABEL[active.track] : '—'}</span></div>
                <div className="side-card-body">
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600, lineHeight: 1.25 }}>{active?.title ?? 'Press play to begin'}</div>
                  {active?.equation ? <div style={{ marginTop: 8, overflowX: 'auto' }}><Tex>{active.equation}</Tex></div> : null}
                  <div className="note-line" style={{ marginTop: 8 }}>
                    {hasAudio
                      ? 'Timestamped MP3 segments drive the transcript highlight and visuals. Seeking, ±15 s, speed, queue, bookmarks and sleep timer all work from the persistent player below.'
                      : 'Browser speech synthesis drives the highlight. For generated timestamps, precise seeking and MP3 downloads, run the local Piper pipeline described in TTS_PROVIDER_GUIDE.md.'}
                  </div>
                </div>
              </div>

              <div className="side-card">
                <div className="side-card-head"><span className="eyebrow">Lecture bookmarks</span><span className="chip">{lectureBookmarks.length}</span></div>
                <div className="side-card-body">
                  {lectureBookmarks.length === 0 ? <div className="note-line">No bookmarks in this lecture yet. Use the bookmark button above or in the player bar.</div> : null}
                  {lectureBookmarks.map((b) => (
                    <div key={b.id} className="queue-item">
                      <button type="button" className="btn ghost icon sm" onClick={() => player.playLecture(book.id, mod.id, { time: b.time, autoplay: true })} aria-label={`Play bookmark ${b.label}`}><Play size={11} /></button>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="qi-title" style={{ fontSize: 13 }}>{b.label}</div>
                        <div className="qi-book">{formatTime(b.time)}</div>
                      </div>
                      <button type="button" className="btn ghost icon sm" onClick={() => removeAudioBookmark(b.id)} aria-label="Remove bookmark"><X size={11} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="side-card">
                <div className="side-card-head"><span className="eyebrow">Chapter &amp; source</span></div>
                <div className="side-card-body">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {mod.concepts.map((c) => <Link key={c.id} to={`/graph?concept=${encodeURIComponent(c.id)}`} className="chip">{c.label}</Link>)}
                  </div>
                  <div className="note-line" style={{ marginTop: 9 }}>{book.author} · <em>{book.title}</em> · {mod.pageRefs}. Original lecture script aligned to the textbook structure.</div>
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      )}

      <div className="footer-note">
        <span>Theoria Lectures · {hasAudio ? 'generated with a local neural TTS provider' : 'narration script ready; browser speech synthesis fallback active'}. This lecture is an original pedagogical representation, not a reading of the textbook.</span>
        <span className="mono">{book.code} · {narration.lectureId}</span>
      </div>
    </div>
  );
}
