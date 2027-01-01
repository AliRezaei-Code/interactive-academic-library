import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark, Clock, Headphones, ListMusic, Pause, Play, Repeat, Repeat1, RotateCcw, SkipBack, SkipForward, Volume2, VolumeX, X,
} from 'lucide-react';
import { useAudioPlayer } from './AudioPlayerContext';
import { useAudioStore, lectureKey } from '../../stores/useAudioStore';
import { formatTime } from '../../engine/audio/modes';
import { getBook, getModule, modules as allModules } from '../../engine/content/library';

const LECTURES = allModules.filter((m) => m.narration);
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];

export function GlobalAudioPlayer() {
  const player = useAudioPlayer();
  const current = useAudioStore((s) => s.current);
  const currentTime = useAudioStore((s) => s.currentTime);
  const duration = useAudioStore((s) => s.duration);
  const rate = useAudioStore((s) => s.rate);
  const volume = useAudioStore((s) => s.volume);
  const repeat = useAudioStore((s) => s.repeat);
  const queue = useAudioStore((s) => s.queue);
  const autoplayNext = useAudioStore((s) => s.autoplayNext);
  const sleepTimerMinutes = useAudioStore((s) => s.sleepTimerMinutes);
  const setRate = useAudioStore((s) => s.setRate);
  const setVolume = useAudioStore((s) => s.setVolume);
  const setAutoplayNext = useAudioStore((s) => s.setAutoplayNext);
  const enqueue = useAudioStore((s) => s.enqueue);
  const dequeue = useAudioStore((s) => s.dequeue);
  const setQueue = useAudioStore((s) => s.setQueue);
  const setMode = useAudioStore((s) => s.setMode);
  const startSleepTimer = useAudioStore((s) => s.startSleepTimer);
  const clearSleepTimer = useAudioStore((s) => s.clearSleepTimer);
  const addAudioBookmark = useAudioStore((s) => s.addAudioBookmark);

  const [panel, setPanel] = useState<'queue' | 'sleep' | null>(null);
  const [now, setNow] = useState(Date.now());
  const prevVolumeRef = useRef(volume || 0.9);

  useEffect(() => {
    if (!player.recallPauseUntil) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [player.recallPauseUntil]);

  useEffect(() => {
    if (volume > 0) prevVolumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    setPanel(null);
  }, [current?.bookId, current?.chapterId]);

  if (!current || !player.lecture) return null;
  const book = getBook(current.bookId);
  const lecture = player.lecture;
  const seg = player.activeSegment;
  const pct = duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0;
  const key = lectureKey(current.bookId, current.chapterId);
  const inQueue = queue.some((q) => lectureKey(q.bookId, q.chapterId) === key);
  const recallRemain = player.recallPauseUntil ? Math.max(0, Math.ceil((player.recallPauseUntil - now) / 1000)) : 0;
  const sleepRemainMs = player.sleepRemainingMs;

  const queueList = queue.length > 0 ? queue : LECTURES.map((m) => ({ bookId: m.bookId, chapterId: m.id }));

  const addBookmarkHere = () => {
    addAudioBookmark({
      bookId: current.bookId, chapterId: current.chapterId, time: currentTime, segmentId: seg?.id,
      label: seg?.title ?? lecture.title,
    });
  };

  return (
    <>
      {panel === 'queue' ? (
        <div className="player-panel" role="dialog" aria-label="Lecture queue">
          <h4>
            <span>Playback queue {queue.length > 0 ? `· ${queue.length}` : '· full audiobook shelf'}</span>
            <button type="button" className="btn ghost icon sm" onClick={() => setPanel(null)} aria-label="Close queue"><X size={13} /></button>
          </h4>
          <div className="seg-row" style={{ marginBottom: 8 }}>
            <button type="button" className={`preset-btn${autoplayNext ? ' active' : ''}`} onClick={() => setAutoplayNext(!autoplayNext)}>Autoplay next lecture: {autoplayNext ? 'on' : 'off'}</button>
            {!inQueue ? <button type="button" className="preset-btn" onClick={() => enqueue(current.bookId, current.chapterId)}>+ Queue current</button> : null}
            {queue.length > 0 ? <button type="button" className="preset-btn" onClick={() => setQueue([])}>Clear queue</button> : null}
          </div>
          {queueList.map((item, i) => {
            const m = getModule(item.bookId, item.chapterId);
            if (!m) return null;
            const active = lectureKey(item.bookId, item.chapterId) === key;
            const b = getBook(item.bookId);
            return (
              <div key={`${item.bookId}/${item.chapterId}`} className={`queue-item${active ? ' playing' : ''}`}>
                <button type="button" className="btn ghost icon sm" onClick={() => player.playLecture(item.bookId, item.chapterId, { autoplay: true })} aria-label={`Play ${m.title}`} style={{ color: active ? 'var(--accent)' : undefined }}>
                  {active && player.playing ? <Pause size={12} /> : <Play size={12} />}
                </button>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="qi-book">{b?.shortTitle}</div>
                  <div className="qi-title">{m.title}</div>
                </div>
                {queue.length > 0 ? <button type="button" className="btn ghost icon sm" onClick={() => dequeue(i)} aria-label={`Remove ${m.title} from queue`}><X size={12} /></button> : null}
              </div>
            );
          })}
          <div className="player-pop-note">Click ▶ to switch lecture. The queue is saved between sessions.</div>
        </div>
      ) : null}

      {panel === 'sleep' ? (
        <div className="player-panel" role="dialog" aria-label="Sleep timer">
          <h4><span>Sleep timer</span><button type="button" className="btn ghost icon sm" onClick={() => setPanel(null)} aria-label="Close sleep timer"><X size={13} /></button></h4>
          {sleepRemainMs !== null ? (
            <div className="note-line" style={{ marginBottom: 8 }}>Playback pauses in <strong>{formatTime(Math.ceil(sleepRemainMs / 1000))}</strong>.</div>
          ) : (
            <div className="note-line" style={{ marginBottom: 8 }}>Fade out—well, pause—playback after the chosen interval.</div>
          )}
          <div className="sleep-options">
            {[5, 15, 30, 45, 60].map((m) => (
              <button key={m} type="button" className={`preset-btn${sleepTimerMinutes === m ? ' active' : ''}`} onClick={() => startSleepTimer(m)}>{m} min</button>
            ))}
            <button type="button" className={`preset-btn${sleepTimerMinutes === null ? ' active' : ''}`} onClick={() => clearSleepTimer()}>Off</button>
          </div>
          <div className="player-pop-note">Bookmarks, queue, speed and position are saved automatically in this browser.</div>
        </div>
      ) : null}

      <div className="player" role="region" aria-label="Audiobook player">
        <div className="player-left">
          <div className="player-cover" aria-hidden="true">{book?.code?.split('-').pop()?.slice(-2) ?? 'Θ'}</div>
          <div className="player-meta">
            <div className="k">{book?.shortTitle ?? current.bookId} · {lecture.chapterLabel.replace(/^Chapter\s+/i, 'Ch. ').replace(/\s·\s.*$/, '')}</div>
            <div className="t">{lecture.title}</div>
            <div className="s">{seg ? seg.title : player.error ?? 'Ready'}</div>
          </div>
          <Link to={`/lecture/${current.bookId}/${current.chapterId}`} className="btn ghost icon sm player-link" title="Open lecture page with transcript" aria-label="Open lecture page">
            <Headphones size={14} />
          </Link>
        </div>

        <div className="player-center">
          <div className="player-transport">
            <button type="button" className="player-btn" onClick={player.prevLecture} title="Previous lecture (or restart)" aria-label="Previous lecture"><SkipBack size={15} /></button>
            <button type="button" className="player-btn skip" onClick={() => player.skip(-15)} title="Back 15 seconds" aria-label="Back 15 seconds"><RotateCcw size={15} /></button>
            <button type="button" className="player-btn play" onClick={player.togglePlay} title={player.playing ? 'Pause (Space)' : 'Play (Space)'} aria-label={player.playing ? 'Pause' : 'Play'}>
              {player.playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button type="button" className="player-btn skip" onClick={() => player.skip(15)} title="Forward 15 seconds" aria-label="Forward 15 seconds"><RotateCcw size={15} style={{ transform: 'scaleX(-1)' }} /></button>
            <button type="button" className="player-btn" onClick={player.nextLecture} title="Next lecture" aria-label="Next lecture"><SkipForward size={15} /></button>
          </div>
          <div className="player-seek-row">
            <span className="time">{formatTime(currentTime)}</span>
            <input
              className="seek"
              type="range"
              min={0}
              max={Math.max(1, duration)}
              step={0.1}
              value={Math.min(currentTime, Math.max(1, duration))}
              style={{ ['--pct' as string]: `${pct}%` }}
              onChange={(e) => player.seekTo(Number(e.target.value))}
              aria-label="Seek"
            />
            <span className="time">{formatTime(duration)}</span>
            {player.recallPauseUntil && recallRemain > 0 ? (
              <button type="button" className="player-badge synth" onClick={player.togglePlay} title="Skip the thinking pause">
                <Clock size={10} /> Think · {recallRemain}s
              </button>
            ) : null}
          </div>
        </div>

        <div className="player-right">
          <span className={`player-badge ${player.synthMode ? 'synth' : 'ready'}`} title={player.synthMode ? 'Using your browser’s speech synthesis. Generate local audio for a downloadable lecture.' : 'Generated lecture audio with synchronized transcript'}>
            {player.synthMode ? 'Browser voice' : 'Audio'}
          </span>
          <button type="button" className={`player-btn${repeat !== 'off' ? ' on' : ''}`} onClick={player.cycleRepeat} title={`Repeat: ${repeat === 'off' ? 'off' : repeat === 'all' ? 'lecture' : 'segment'}`} aria-label="Cycle repeat mode">
            {repeat === 'one' ? <Repeat1 size={15} /> : <Repeat size={15} />}
          </button>
          <select className="player-select" value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-label="Playback speed" title="Playback speed">
            {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
          </select>
          <div className="player-volume">
            <button type="button" className="player-btn" onClick={() => setVolume(volume === 0 ? prevVolumeRef.current : 0)} title={volume === 0 ? 'Unmute' : 'Mute'} aria-label={volume === 0 ? 'Unmute' : 'Mute'}>
              {volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <input type="range" min={0} max={1} step={0.02} value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Volume" />
          </div>
          <button type="button" className="player-btn" onClick={addBookmarkHere} title="Bookmark this timestamp" aria-label="Bookmark current timestamp"><Bookmark size={15} /></button>
          <button type="button" className={`player-btn${panel === 'sleep' ? ' on' : ''}`} onClick={() => setPanel(panel === 'sleep' ? null : 'sleep')} title="Sleep timer" aria-label="Sleep timer"><Clock size={15} /></button>
          <button type="button" className={`player-btn player-queue-btn${panel === 'queue' ? ' on' : ''}`} onClick={() => setPanel(panel === 'queue' ? null : 'queue')} title="Lecture queue" aria-label="Lecture queue"><ListMusic size={15} /></button>
        </div>
        <button
          type="button"
          className="player-btn player-close"
          onClick={player.closePlayer}
          title="Close player (stops playback and saves your place)"
          aria-label="Close audiobook player"
        >
          <X size={16} />
        </button>
      </div>
      {player.error ? (
        <div className="player-panel" style={{ padding: '9px 12px', width: 'auto', maxWidth: 360, right: 14, bottom: 'calc(var(--player-h) + 72px)' }} role="alert">
          <div className="error-line" style={{ border: 0, padding: 0, background: 'transparent' }}>
            <span style={{ flex: 1 }}>{player.error}</span>
            <button type="button" className="btn sm" onClick={player.retryAudio}>Retry</button>
          </div>
        </div>
      ) : null}
    </>
  );
}
