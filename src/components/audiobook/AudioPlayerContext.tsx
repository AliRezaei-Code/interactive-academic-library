import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject,
} from 'react';
import { getModule, modules as allModules } from '../../engine/content/library';
import { estimateLectureDuration, estimateSegmentDuration, getNarration } from '../../engine/content/narration';
import { segmentsForMode } from '../../engine/audio/modes';
import type { ModuleRecord, NarrationLecture, NarrationSegment } from '../../engine/content/types';
import { lectureKey, useAudioStore } from '../../stores/useAudioStore';
import { useUiStore } from '../../stores/useUiStore';

interface AudioPlayerContextValue {
  audioRef: RefObject<HTMLAudioElement | null>;
  lecture: ModuleRecord | undefined;
  narration: NarrationLecture | undefined;
  fullSegments: NarrationSegment[];
  queueSegments: NarrationSegment[];
  activeSegment: NarrationSegment | undefined;
  activeQueueIndex: number;
  playing: boolean;
  synthMode: boolean;
  hasAudio: boolean;
  error: string | null;
  recallPauseUntil: number | null;
  sleepRemainingMs: number | null;
  playLecture: (bookId: string, chapterId: string, opts?: { segmentId?: string; time?: number; autoplay?: boolean }) => void;
  playSegment: (segmentId: string) => void;
  togglePlay: () => void;
  pause: () => void;
  play: () => void;
  seekTo: (time: number) => void;
  skip: (seconds: number) => void;
  nextLecture: () => void;
  prevLecture: () => void;
  cycleRepeat: () => void;
  retryAudio: () => void;
  closePlayer: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

const AUDIO_LECTURES = allModules.filter((m) => m.narration).sort((a, b) => {
  const ia = allModules.indexOf(a); const ib = allModules.indexOf(b);
  return ia - ib;
});

function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return path.startsWith('/') ? `${base}${path}` : `${base}/${path}`;
}

function spokenText(seg: NarrationSegment): string {
  return seg.recall?.question ?? seg.text;
}

function safePlay(audio: HTMLAudioElement) {
  return audio.play().catch(() => undefined);
}

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const current = useAudioStore((s) => s.current);
  const mode = useAudioStore((s) => s.mode);
  const rate = useAudioStore((s) => s.rate);
  const volume = useAudioStore((s) => s.volume);
  const repeat = useAudioStore((s) => s.repeat);
  const autoplayNext = useAudioStore((s) => s.autoplayNext);
  const recallPause = useAudioStore((s) => s.recallPause);
  const sleepTimerEndsAt = useAudioStore((s) => s.sleepTimerEndsAt);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recallPauseUntil, setRecallPauseUntil] = useState<number | null>(null);
  const [sleepRemainingMs, setSleepRemainingMs] = useState<number | null>(null);

  const lecture = current ? getModule(current.bookId, current.chapterId) : undefined;
  const narration = current && lecture ? getNarration(current.bookId, current.chapterId, lecture) : undefined;
  const timestamps = lecture?.audio?.available ? lecture.audio.timestamps : undefined;
  const hasAudio = Boolean(lecture?.audio?.available && lecture.audio.mp3Url && timestamps && timestamps.segments.length > 0);
  const synthMode = Boolean(narration && !hasAudio);
  const fullSegments = narration?.segments ?? [];
  const queueSegments = useMemo(() => (narration ? segmentsForMode(narration.segments, mode) : []), [narration, mode]);
  const audioSrc = hasAudio && lecture?.audio?.mp3Url ? withBase(lecture.audio.mp3Url) : '';

  const [activeSegmentId, setActiveSegmentIdLocal] = useState<string | null>(null);
  const activeSegment = useMemo(() => {
    if (synthMode) return queueSegments.find((s) => s.id === activeSegmentId) ?? queueSegments[0];
    if (activeSegmentId) return fullSegments.find((s) => s.id === activeSegmentId);
    return undefined;
  }, [synthMode, queueSegments, fullSegments, activeSegmentId]);
  const activeQueueIndex = activeSegment ? queueSegments.findIndex((s) => s.id === activeSegment.id) : -1;

  // Refs used inside long-lived event handlers (always hold latest values).
  const live = useRef({ lecture, narration, timestamps, hasAudio, synthMode, fullSegments, queueSegments, audioSrc, current, mode });
  live.current = { lecture, narration, timestamps, hasAudio, synthMode, fullSegments, queueSegments, audioSrc, current, mode };
  const pendingSeekRef = useRef<{ time?: number; segmentId?: string } | null>(null);
  const speakIndexRef = useRef<(index: number, keepPlaying?: boolean) => void>(() => undefined);
  const stopSynthRef = useRef<() => void>(() => undefined);
  const autoplayRef = useRef(false);
  const lastLectureKeyRef = useRef<string>('');
  const lastPersistRef = useRef(0);
  const endingRef = useRef(false);
  const lastActiveIdRef = useRef<string | null>(null);
  const recallDoneRef = useRef<string | null>(null);
  const recallTimerRef = useRef<number | null>(null);
  const recallPauseUntilRef = useRef<number | null>(null);
  const errorRef = useRef<string | null>(null);
  errorRef.current = error;

  // Synth-specific refs
  const synthIndexRef = useRef(0);
  const synthUtterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const synthPlayingRef = useRef(false);
  const synthPausedRef = useRef(false);
  const synthBaseRef = useRef(0);
  const synthWallRef = useRef(0);

  const persistPosition = useCallback((t: number, segId?: string | null) => {
    const st = useAudioStore.getState();
    if (!st.current) return;
    st.savePosition(lectureKey(st.current.bookId, st.current.chapterId), t, segId ?? undefined);
  }, []);

  const tsFor = useCallback((segId: string) => {
    const t = live.current.timestamps?.segments.find((s) => s.id === segId);
    return t ? { start: t.start, end: t.end } : null;
  }, []);

  const setRecallPause = useCallback((until: number | null) => {
    recallPauseUntilRef.current = until;
    setRecallPauseUntil(until);
  }, []);

  const clearRecallTimer = useCallback(() => {
    if (recallTimerRef.current !== null) {
      window.clearTimeout(recallTimerRef.current);
      recallTimerRef.current = null;
    }
    setRecallPause(null);
  }, [setRecallPause]);

  /* --------------------------- Lecture navigation --------------------------- */
  const goAdjacent = useCallback((dir: 1 | -1, autoplay: boolean) => {
    const st = useAudioStore.getState();
    if (!st.current) return;
    const curKey = lectureKey(st.current.bookId, st.current.chapterId);
    let target: { bookId: string; chapterId: string } | undefined;
    const q = st.queue;
    if (q.length > 0) {
      const idx = q.findIndex((x) => lectureKey(x.bookId, x.chapterId) === curKey);
      if (idx >= 0) {
        const nextIdx = idx + dir;
        if (nextIdx >= 0 && nextIdx < q.length) target = q[nextIdx];
      }
    }
    if (!target) {
      const idx = AUDIO_LECTURES.findIndex((m) => lectureKey(m.bookId, m.id) === curKey);
      const nextIdx = idx + dir;
      if (idx >= 0 && nextIdx >= 0 && nextIdx < AUDIO_LECTURES.length) target = { bookId: AUDIO_LECTURES[nextIdx].bookId, chapterId: AUDIO_LECTURES[nextIdx].id };
    }
    if (!target) return;
    pendingSeekRef.current = null;
    autoplayRef.current = autoplay;
    st.setCurrent(target.bookId, target.chapterId);
    st.pushRecent(target.bookId, target.chapterId);
  }, []);

  const handleLectureEnd = useCallback((forceNext = false) => {
    const st = useAudioStore.getState();
    if (endingRef.current) return;
    const audio = audioRef.current;
    if (st.repeat === 'all' && !forceNext) {
      const q = live.current.queueSegments;
      if (q.length > 0) {
        const start = tsFor(q[0].id)?.start ?? 0;
        if (audio) { audio.currentTime = start; st.setCurrentTime(start); void safePlay(audio); }
        if (live.current.synthMode) { speakIndexRef.current(0); }
        return;
      }
    }
    endingRef.current = true;
    window.setTimeout(() => { endingRef.current = false; }, 250);
    if (audio) audio.pause();
    if (st.autoplayNext || forceNext) {
      const before = lectureKey(st.current?.bookId ?? '', st.current?.chapterId ?? '');
      goAdjacent(1, true);
      if (lectureKey(useAudioStore.getState().current?.bookId ?? '', useAudioStore.getState().current?.chapterId ?? '') === before) {
        stopSynthRef.current();
        setPlaying(false);
      }
    } else {
      stopSynthRef.current();
      setPlaying(false);
      if (st.current) st.setCurrentTime(st.duration || st.currentTime, true);
    }
  }, [goAdjacent, tsFor]);

  /* ------------------------- Audio (generated MP3) logic ------------------------- */
  const applyAudioTime = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : time;
    const clamped = Math.max(0, Math.min(Math.max(0, dur - 0.03), time));
    try { audio.currentTime = clamped; } catch { /* ignore */ }
    useAudioStore.getState().setCurrentTime(clamped);
  }, []);

  // The real seek function (kept separate for readability).
  const applySeekForQueue = useCallback((lectureChanged: boolean) => {
    const { queueSegments, timestamps, synthMode } = live.current;
    const audio = audioRef.current;
    if (!timestamps || queueSegments.length === 0) {
      if (synthMode) { /* handled elsewhere */ }
      return;
    }
    const startOf = (seg: NarrationSegment) => timestamps.segments.find((x) => x.id === seg.id)?.start ?? 0;
    const endOf = (seg: NarrationSegment) => timestamps.segments.find((x) => x.id === seg.id)?.end ?? 0;
    const lastEnd = endOf(queueSegments[queueSegments.length - 1]);
    const st = useAudioStore.getState();
    let target: number | null = null;
    const pending = pendingSeekRef.current;
    if (pending) {
      pendingSeekRef.current = null;
      if (pending.segmentId) {
        const seg = queueSegments.find((s) => s.id === pending.segmentId) ?? live.current.fullSegments.find((s) => s.id === pending.segmentId);
        if (seg) {
          const ts = timestamps.segments.find((x) => x.id === seg.id);
          if (ts) target = ts.start;
        }
      } else if (pending.time !== undefined) {
        target = pending.time;
      }
    }
    if (target === null) {
      const saved = st.currentTime;
      if (lectureChanged) {
        const first = startOf(queueSegments[0]);
        if (saved > first + 0.2 && saved < lastEnd - 0.2) target = saved;
        else target = first;
      } else {
        const nowT = audio?.currentTime ?? st.currentTime;
        const next = queueSegments.find((s) => endOf(s) > nowT + 0.08);
        target = next ? startOf(next) : startOf(queueSegments[0]);
      }
    }
    if (target !== null) {
      clearRecallTimer();
      recallDoneRef.current = null;
      lastActiveIdRef.current = null;
      if (audio) {
        if (Number.isFinite(audio.duration) && audio.duration > 0) applyAudioTime(target);
        else { try { audio.currentTime = Math.max(0, target); } catch { /* ignore */ } st.setCurrentTime(target); }
      } else {
        st.setCurrentTime(target);
      }
    }
  }, [applyAudioTime, clearRecallTimer]);

  const advanceToNextQueueSegment = useCallback((afterSegId: string, forceEnd = false) => {
    const { queueSegments, timestamps, synthMode } = live.current;
    const st = useAudioStore.getState();
    const idx = queueSegments.findIndex((s) => s.id === afterSegId);
    clearRecallTimer();
    recallDoneRef.current = null;
    if (idx < 0) return;
    const next = queueSegments[idx + 1];
    if (!next || forceEnd) {
      handleLectureEnd();
      return;
    }
    if (synthMode) {
      speakIndexRef.current(idx + 1, true);
      return;
    }
    const audio = audioRef.current;
    const ts = timestamps?.segments.find((x) => x.id === next.id);
    if (!audio || !ts) return;
    applyAudioTime(ts.start);
    if (audio.paused) void safePlay(audio);
  }, [applyAudioTime, clearRecallTimer, handleLectureEnd]);

  const triggerRecallPause = useCallback((seg: NarrationSegment, atTime: number) => {
    const st = useAudioStore.getState();
    if (recallDoneRef.current === seg.id) return;
    recallDoneRef.current = seg.id;
    const waitMs = Math.max(0, st.recallPause) * 1000;
    if (st.repeat === 'one') { // repeat one overrides the recall pause
      const ts = tsFor(seg.id);
      if (ts && !live.current.synthMode) {
        const audio = audioRef.current;
        if (audio) applyAudioTime(ts.start);
        if (live.current.synthMode) speakIndexRef.current(synthIndexRef.current, true);
      }
      return;
    }
    if (waitMs <= 0) {
      advanceToNextQueueSegment(seg.id);
      return;
    }
    if (live.current.synthMode) {
      stopSynthRef.current();
    } else {
      audioRef.current?.pause();
      applyAudioTime(atTime);
    }
    const until = Date.now() + waitMs;
    setRecallPause(until);
    recallTimerRef.current = window.setTimeout(() => {
      recallTimerRef.current = null;
      setRecallPause(null);
      advanceToNextQueueSegment(seg.id);
    }, waitMs);
  }, [advanceToNextQueueSegment, applyAudioTime, setRecallPause, tsFor]);

  const onTimeUpdate = useCallback(() => {
    const { synthMode, queueSegments, timestamps, fullSegments, current: cur } = live.current;
    const audio = audioRef.current;
    if (!audio || synthMode || !queueSegments.length || !timestamps || !cur) return;
    const t = audio.currentTime;
    const st = useAudioStore.getState();
    st.setCurrentTime(t);
    if (Date.now() - lastPersistRef.current > 1200) {
      lastPersistRef.current = Date.now();
      persistPosition(t, lastActiveIdRef.current ?? undefined);
    }
    // Determine queue segment whose interval contains / precedes t.
    const startOf = (s: NarrationSegment) => timestamps.segments.find((x) => x.id === s.id)?.start ?? 0;
    const endOf = (s: NarrationSegment) => timestamps.segments.find((x) => x.id === s.id)?.end ?? 0;
    // Check currently active intervals first
    let idx = queueSegments.findIndex((s) => t >= startOf(s) - 0.03 && t < endOf(s) - 0.04);
    if (idx >= 0) {
      const seg = queueSegments[idx];
      if (lastActiveIdRef.current !== seg.id) {
        lastActiveIdRef.current = seg.id;
        if (recallDoneRef.current !== seg.id) recallDoneRef.current = null;
      }
      if (lastActiveIdRef.current) setActiveSegmentIdLocal(lastActiveIdRef.current);
      // recall pause at the very end of a question segment
      if (seg.track === 'recall' && seg.recall && st.mode === 'recall' && recallDoneRef.current !== seg.id && t >= endOf(seg) - 0.16) {
        triggerRecallPause(seg, endOf(seg));
      }
      return;
    }
    // Outside any queue interval: either before first, in a filtered-out gap, or after last.
    const first = queueSegments[0];
    if (t < startOf(first)) {
      applyAudioTime(startOf(first));
      return;
    }
    const last = queueSegments[queueSegments.length - 1];
    if (t >= endOf(last)) {
      if (st.repeat === 'one' && last) {
        applyAudioTime(startOf(last));
        void safePlay(audio);
        return;
      }
      const lastSeg = last;
      if (lastSeg.track === 'recall' && lastSeg.recall && st.mode === 'recall' && recallDoneRef.current !== lastSeg.id) {
        triggerRecallPause(lastSeg, endOf(lastSeg));
        return;
      }
      if (st.repeat === 'all') {
        applyAudioTime(startOf(first));
        void safePlay(audio);
        return;
      }
      handleLectureEnd();
      return;
    }
    // In a gap: find previous and next selected segments
    let prevIdx = -1;
    for (let i = 0; i < queueSegments.length; i += 1) if (endOf(queueSegments[i]) <= t + 0.02) prevIdx = i;
    const prevSeg = prevIdx >= 0 ? queueSegments[prevIdx] : null;
    const nextSeg = queueSegments[prevIdx + 1] ?? queueSegments[0];
    if (prevSeg && prevSeg.track === 'recall' && prevSeg.recall && st.mode === 'recall' && recallDoneRef.current !== prevSeg.id && t <= endOf(prevSeg) + 0.6) {
      triggerRecallPause(prevSeg, endOf(prevSeg));
      return;
    }
    if (prevSeg && prevSeg.id === lastActiveIdRef.current && st.repeat === 'one') {
      applyAudioTime(startOf(prevSeg));
      return;
    }
    applyAudioTime(startOf(nextSeg));
    void 0;
    void fullSegments;
  }, [applyAudioTime, handleLectureEnd, persistPosition, triggerRecallPause]);

  /* ---------------------------- Speech synthesis ---------------------------- */
  const clearSynthTimer = useCallback(() => {
    if (synthTimerRef.current !== null) { window.clearInterval(synthTimerRef.current); synthTimerRef.current = null; }
  }, []);

  const stopSynth = useCallback(() => {
    clearSynthTimer();
    synthPlayingRef.current = false;
    synthPausedRef.current = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }, [clearSynthTimer]);
  stopSynthRef.current = stopSynth;

  const speakIndex = useCallback((index: number, keepPlaying = true) => {
    const { queueSegments, synthMode, current: cur } = live.current;
    if (!synthMode || !cur || !('speechSynthesis' in window)) return;
    const st = useAudioStore.getState();
    const seg = queueSegments[index];
    if (!seg) { handleLectureEnd(); return; }
    window.speechSynthesis.cancel();
    clearSynthTimer();
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(spokenText(seg));
    utterance.rate = Math.max(0.5, Math.min(3, st.rate));
    utterance.volume = Math.max(0, Math.min(1, st.volume));
    utterance.pitch = 1;
    synthUtterRef.current = utterance;
    synthIndexRef.current = index;
    lastActiveIdRef.current = seg.id;
    setActiveSegmentIdLocal(seg.id);
    st.setSegmentId(seg.id);
    synthPlayingRef.current = keepPlaying;
    synthPausedRef.current = false;
    const cumulative = queueSegments.slice(0, index).reduce((s, x) => s + estimateSegmentDuration(x), 0);
    synthBaseRef.current = cumulative;
    synthWallRef.current = performance.now();
    st.setCurrentTime(cumulative);
    utterance.onstart = () => { setPlaying(true); synthPausedRef.current = false; };
    utterance.onend = () => {
      clearSynthTimer();
      if (!synthPlayingRef.current) return;
      const stNow = useAudioStore.getState();
      const doneSeg = live.current.queueSegments[index];
      const est = estimateSegmentDuration(doneSeg);
      stNow.setCurrentTime(cumulative + est);
      if (stNow.repeat === 'one') { speakIndexRef.current(index, true); return; }
      if (doneSeg.track === 'recall' && doneSeg.recall && stNow.mode === 'recall' && recallDoneRef.current !== doneSeg.id) {
        recallDoneRef.current = doneSeg.id;
        const waitMs = Math.max(0, stNow.recallPause) * 1000;
        if (waitMs <= 0) { advanceToNextQueueSegment(doneSeg.id); return; }
        synthPlayingRef.current = false;
        const until = Date.now() + waitMs;
        setRecallPause(until);
        recallTimerRef.current = window.setTimeout(() => {
          recallTimerRef.current = null;
          setRecallPause(null);
          recallDoneRef.current = null;
          speakIndexRef.current(index + 1, true);
        }, waitMs);
        return;
      }
      if (index + 1 < live.current.queueSegments.length) {
        speakIndexRef.current(index + 1, true);
      } else {
        handleLectureEnd();
      }
    };
    utterance.onerror = () => {
      clearSynthTimer();
      if (synthPlayingRef.current) {
        setError('Browser speech synthesis failed. Try Chrome/Edge or generate local audio with scripts/generate_audio.py.');
        setPlaying(false);
      }
    };
    // Estimated timeline updates
    synthTimerRef.current = window.setInterval(() => {
      if (!synthPlayingRef.current || synthPausedRef.current) return;
      const elapsed = ((performance.now() - synthWallRef.current) / 1000) * Math.max(0.5, useAudioStore.getState().rate);
      const total = synthBaseRef.current + Math.min(estimateSegmentDuration(seg), elapsed);
      useAudioStore.getState().setCurrentTime(total);
    }, 250);
    synth.speak(utterance);
    setPlaying(true);
  }, [advanceToNextQueueSegment, clearSynthTimer, handleLectureEnd, setRecallPause]);

  speakIndexRef.current = (index: number, keepPlaying = true) => speakIndex(index, keepPlaying);

  /* ---------------------------- Lecture/model effects ---------------------------- */
  useEffect(() => {
    if (!current || !narration) {
      setPlaying(false);
      setActiveSegmentIdLocal(null);
      stopSynth();
      clearRecallTimer();
      return;
    }
    const st = useAudioStore.getState();
    const lectureKeyStr = `${current.bookId}/${current.chapterId}`;
    const isLectureChange = lastLectureKeyRef.current !== lectureKeyStr;
    lastLectureKeyRef.current = lectureKeyStr;
    clearRecallTimer();
    recallDoneRef.current = null;
    lastActiveIdRef.current = null;
    endingRef.current = false;

    if (synthMode) {
      stopSynth();
      const q = live.current.queueSegments;
      if (q.length === 0) { setPlaying(false); return; }
      const savedId = st.segmentId;
      const savedIdx = q.findIndex((s) => s.id === savedId);
      const idx = savedIdx >= 0 ? savedIdx : 0;
      synthIndexRef.current = idx;
      setActiveSegmentIdLocal(q[idx].id);
      st.setSegmentId(q[idx].id);
      st.setDuration(estimateLectureDuration(q));
      const savedTime = st.currentTime;
      const fallbackCum = q.slice(0, idx).reduce((s, x) => s + estimateSegmentDuration(x), 0);
      st.setCurrentTime(isLectureChange && savedIdx >= 0 && savedTime > 0 ? Math.min(savedTime, st.duration || savedTime) : fallbackCum);
      if (autoplayRef.current) {
        autoplayRef.current = false;
        speakIndexRef.current(idx, true);
      }
      return;
    }

    // Generated audio mode: src effect handles loading; if already loaded, apply seek now.
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.readyState >= 1 && audio.src === new URL(live.current.audioSrc, window.location.href).href) {
      applySeekForQueue(isLectureChange);
      st.setDuration(Number.isFinite(audio.duration) ? audio.duration : (timestamps?.duration ?? 0));
      if (autoplayRef.current) { autoplayRef.current = false; void safePlay(audio); }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.bookId, current?.chapterId, mode, synthMode, queueSegments]);

  // Audio source change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setError(null);
    if (!audioSrc) {
      if (audio.src) { audio.pause(); audio.removeAttribute('src'); audio.load(); }
      return;
    }
    const absolute = new URL(audioSrc, window.location.href).href;
    if (audio.src !== absolute) {
      audio.pause();
      audio.src = audioSrc;
      audio.load();
    }
  }, [audioSrc]);

  // Volume / rate effect
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = Math.max(0.5, Math.min(3, rate));
    audio.volume = Math.max(0, Math.min(1, volume));
  }, [rate, volume, audioSrc]);

  // Sleep timer
  useEffect(() => {
    if (!sleepTimerEndsAt) { setSleepRemainingMs(null); return; }
    const tick = () => {
      const remain = sleepTimerEndsAt - Date.now();
      setSleepRemainingMs(Math.max(0, remain));
      if (remain <= 0) {
        const st = useAudioStore.getState();
        audioRef.current?.pause();
        if (synthPlayingRef.current) {
          if ('speechSynthesis' in window) window.speechSynthesis.pause();
          synthPausedRef.current = true;
        }
        setPlaying(false);
        st.clearSleepTimer();
      }
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [sleepTimerEndsAt]);

  // Attach audio element listeners once
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onLoadedMetadata = () => {
      const st = useAudioStore.getState();
      const dur = Number.isFinite(audio.duration) ? audio.duration : (live.current.timestamps?.duration ?? 0);
      st.setDuration(dur);
      if (live.current.hasAudio) {
        applySeekForQueue(true);
        if (autoplayRef.current) { autoplayRef.current = false; void safePlay(audio); }
      }
    };
    const onCanPlay = () => { setError(null); };
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      setPlaying(false);
      const st = useAudioStore.getState();
      if (audio.currentTime > 0) persistPosition(audio.currentTime, lastActiveIdRef.current ?? undefined);
    };
    const onError = () => {
      if (!live.current.audioSrc) return;
      setError('Generated audio could not be loaded. Check the audio file or use the browser-voice fallback.');
      setPlaying(false);
    };
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    const onEnded = () => handleLectureEnd();
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [applySeekForQueue, handleLectureEnd, onTimeUpdate, persistPosition]);

  // Update activeSegmentId from timestamps for audio mode (for transcript sync & Media Session)
  useEffect(() => {
    if (!hasAudio || synthMode || !timestamps) return;
    const sync = () => {
      const audio = audioRef.current;
      if (!audio) return;
      const t = audio.currentTime;
      const seg = timestamps.segments.find((x) => t >= x.start && t < x.end);
      if (seg && lastActiveIdRef.current !== seg.id) {
        lastActiveIdRef.current = seg.id;
        setActiveSegmentIdLocal(seg.id);
        useAudioStore.getState().setSegmentId(seg.id);
      }
    };
    const id = window.setInterval(sync, 300);
    return () => window.clearInterval(id);
  }, [hasAudio, synthMode, timestamps, current?.bookId, current?.chapterId]);

  /* ------------------------------- Public API ------------------------------- */
  const playLecture = useCallback((bookId: string, chapterId: string, opts?: { segmentId?: string; time?: number; autoplay?: boolean }) => {
    const st = useAudioStore.getState();
    const mod = getModule(bookId, chapterId);
    if (!mod?.narration) return;
    const same = st.current?.bookId === bookId && st.current?.chapterId === chapterId;
    clearRecallTimer();
    recallDoneRef.current = null;
    pendingSeekRef.current = opts?.segmentId ? { segmentId: opts.segmentId } : opts?.time !== undefined ? { time: opts.time } : null;
    autoplayRef.current = opts?.autoplay !== false;
    if (!same) {
      st.setCurrent(bookId, chapterId, opts?.time !== undefined ? { time: opts.time } : undefined);
      st.pushRecent(bookId, chapterId);
    } else if (opts?.time !== undefined) {
      const audio = audioRef.current;
      if (audio && live.current.hasAudio) { applyAudioTime(opts.time); }
      else st.setCurrentTime(opts.time);
    }
    const audio = audioRef.current;
    if (same) {
      if (opts?.segmentId) {
        if (live.current.synthMode) {
          const idx = queueSegments.findIndex((s) => s.id === opts.segmentId);
          if (idx >= 0) speakIndexRef.current(idx, opts.autoplay !== false);
        } else if (audio) {
          const target = live.current.fullSegments.find((s) => s.id === opts.segmentId);
          const ts = target ? live.current.timestamps?.segments.find((x) => x.id === target.id) : undefined;
          const q = live.current.queueSegments;
          const inQueue = q.some((s) => s.id === opts.segmentId);
          if (ts && inQueue) {
            applyAudioTime(ts.start);
            if (opts.autoplay !== false) void safePlay(audio);
          } else if (!inQueue) {
            useAudioStore.getState().setMode('complete');
            pendingSeekRef.current = { segmentId: opts.segmentId };
            window.setTimeout(() => {
              if (audio.readyState >= 1) {
                applySeekForQueue(false);
                if (opts.autoplay !== false) void safePlay(audio);
              }
            }, 80);
          }
        }
      } else if (opts?.autoplay !== false) {
        void play();
      }
    }
  }, [applyAudioTime, applySeekForQueue, clearRecallTimer, queueSegments]);

  const playSegment = useCallback((segmentId: string) => {
    const st = useAudioStore.getState();
    if (!st.current) return;
    const { queueSegments, synthMode, fullSegments, timestamps } = live.current;
    const inQueue = queueSegments.some((s) => s.id === segmentId);
    const audio = audioRef.current;
    pendingSeekRef.current = { segmentId };
    if (!inQueue) {
      st.setMode('complete');
      // mode effect will rebuild queue; then apply
      window.setTimeout(() => {
        if (audio && audio.readyState >= 1) { applySeekForQueue(false); void safePlay(audio); }
        else if (live.current.synthMode) {
          const idx = live.current.queueSegments.findIndex((s) => s.id === segmentId);
          if (idx >= 0) speakIndexRef.current(idx, true);
        }
      }, 90);
      return;
    }
    if (synthMode) {
      const idx = queueSegments.findIndex((s) => s.id === segmentId);
      if (idx >= 0) speakIndexRef.current(idx, true);
      return;
    }
    const ts = timestamps?.segments.find((x) => x.id === segmentId);
    if (ts && audio) { applyAudioTime(ts.start); void safePlay(audio); }
    void fullSegments;
  }, [applyAudioTime, applySeekForQueue]);

  function play() {
    if (!current || !narration) return;
    if (live.current.synthMode) {
      if (queueSegments.length === 0) return;
      if (synthPausedRef.current && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        synthPausedRef.current = false;
        synthPlayingRef.current = true;
        synthWallRef.current = performance.now();
        setPlaying(true);
        return;
      }
      const idx = Math.max(0, Math.min(queueSegments.length - 1, synthIndexRef.current));
      if (recallPauseUntilRef.current) return; // wait for pause timer
      speakIndexRef.current(idx, true);
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.readyState === 0) { audio.load(); autoplayRef.current = true; return; }
    void safePlay(audio);
  }

  function pause() {
    if (live.current.synthMode) {
      if ('speechSynthesis' in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        synthPausedRef.current = true;
        synthPlayingRef.current = false;
      }
      setPlaying(false);
      return;
    }
    audioRef.current?.pause();
    setPlaying(false);
  }

  function togglePlay() {
    if (recallPauseUntilRef.current) {
      // Skip the thinking pause and continue immediately.
      if (recallTimerRef.current !== null) { window.clearTimeout(recallTimerRef.current); recallTimerRef.current = null; }
      setRecallPause(null);
      const q = live.current.queueSegments;
      const doneId = recallDoneRef.current ?? lastActiveIdRef.current ?? q[0]?.id ?? '';
      advanceToNextQueueSegment(doneId);
      return;
    }
    if (playing) pause(); else play();
  }

  function seekTo(time: number) {
    const st = useAudioStore.getState();
    if (!current) return;
    if (live.current.synthMode) {
      const q = queueSegments;
      if (!q.length) return;
      let acc = 0; let idx = 0;
      for (let i = 0; i < q.length; i += 1) {
        const d = estimateSegmentDuration(q[i]);
        if (time < acc + d) { idx = i; break; }
        acc += d; idx = i;
      }
      const wasPlaying = playing || synthPlayingRef.current;
      if (wasPlaying) speakIndexRef.current(idx, true);
      else {
        synthIndexRef.current = idx;
        setActiveSegmentIdLocal(q[idx].id);
        st.setSegmentId(q[idx].id);
        st.setCurrentTime(Math.max(0, Math.min(st.duration || time, time)));
        synthBaseRef.current = acc;
      }
      return;
    }
    applyAudioTime(time);
  }

  function skip(seconds: number) {
    const st = useAudioStore.getState();
    if (!current) return;
    if (live.current.synthMode) { seekTo(Math.max(0, Math.min(st.duration || 0, st.currentTime + seconds))); return; }
    const audio = audioRef.current;
    if (!audio) return;
    applyAudioTime(audio.currentTime + seconds);
  }

  function nextLecture() { goAdjacent(1, true); }
  function prevLecture() {
    // Standard player behaviour: restart current lecture if far in, otherwise go to previous.
    const st = useAudioStore.getState();
    if (st.currentTime > 4) { seekTo(0); return; }
    goAdjacent(-1, true);
  }
  function cycleRepeat() {
    const st = useAudioStore.getState();
    st.setRepeat(st.repeat === 'off' ? 'all' : st.repeat === 'all' ? 'one' : 'off');
  }
  function retryAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    setError(null);
    audio.load();
  }

  const closePlayer = useCallback(() => {
    const st = useAudioStore.getState();
    const audio = audioRef.current;
    const savedTime = live.current.hasAudio && audio ? audio.currentTime : st.currentTime;
    if (audio && !audio.paused) audio.pause();
    stopSynthRef.current();
    clearRecallTimer();
    if (st.current) persistPosition(savedTime, st.segmentId ?? undefined);
    pendingSeekRef.current = null;
    autoplayRef.current = false;
    st.clearSleepTimer();
    setPlaying(false);
    setError(null);
    st.clearCurrent();
  }, [clearRecallTimer, persistPosition]);

  // Keyboard shortcuts (ignore while typing or when overlays are open)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (!useAudioStore.getState().current) return;
      if (useUiStore.getState().searchOpen) return;
      if (target && (target.closest('input, textarea, select, button, a, [contenteditable="true"], [role="slider"]') || target.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); skip(-15); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); skip(15); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Media Session API
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      const ms = navigator.mediaSession;
      if (!lecture || !narration) { ms.metadata = null; return; }
      ms.metadata = new MediaMetadata({
        title: activeSegment?.title ?? lecture.title,
        artist: lecture.bookId.replace(/-/g, ' '),
        album: 'Theoria Lectures',
      });
      ms.setActionHandler('play', () => play());
      ms.setActionHandler('pause', () => pause());
      ms.setActionHandler('seekbackward', () => skip(-15));
      ms.setActionHandler('seekforward', () => skip(15));
      ms.setActionHandler('previoustrack', () => prevLecture());
      ms.setActionHandler('nexttrack', () => nextLecture());
      ms.setActionHandler('seekto', (details) => { if (typeof details.seekTime === 'number') seekTo(details.seekTime); });
    } catch { /* Media Session not fully supported */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture?.bookId, lecture?.id, activeSegment?.id]);

  // Position state for OS scrubbers
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const st = useAudioStore.getState();
    if (!lecture || !st.duration || !Number.isFinite(st.duration) || st.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: Math.max(0.1, st.duration),
        playbackRate: Math.max(0.5, Math.min(3, rate)),
        position: Math.max(0, Math.min(st.duration, st.currentTime)),
      });
    } catch { /* ignore out-of-range during transitions */ }
  });

  // Persist position when leaving the page or closing
  useEffect(() => {
    const onBeforeUnload = () => {
      const st = useAudioStore.getState();
      if (st.current) persistPosition(st.currentTime, st.segmentId ?? undefined);
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [persistPosition]);

  const value: AudioPlayerContextValue = {
    audioRef, lecture, narration, fullSegments, queueSegments, activeSegment, activeQueueIndex, playing, synthMode, hasAudio, error,
    recallPauseUntil, sleepRemainingMs, playLecture, playSegment, togglePlay, pause, play, seekTo, skip, nextLecture, prevLecture, cycleRepeat, retryAudio, closePlayer,
  };

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="metadata" style={{ display: 'none' }} />
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer(): AudioPlayerContextValue {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) throw new Error('useAudioPlayer must be used inside AudioPlayerProvider');
  return ctx;
}
