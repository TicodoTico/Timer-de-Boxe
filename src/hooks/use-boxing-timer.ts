import { useEffect, useMemo, useRef, useState } from 'react';

import type { WorkoutConfig } from '@/types/workout';
import { buildSchedule, type Segment } from '@/utils/timer-schedule';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

/** Cue fired when the timer moves between phases. */
export type TimerCue = 'roundStart' | 'roundEnd' | 'warning' | 'finish';

export type SessionResult = {
  startedAt: Date;
  completed: boolean;
  roundsCompleted: number;
  totalRounds: number;
  /** Active seconds, pauses excluded. */
  duration: number;
};

type Engine = {
  status: TimerStatus;
  index: number;
  /** Epoch ms when the current segment ends (only meaningful while running). */
  endAt: number;
  /** Ms left in the current segment. */
  remainingMs: number;
  startedAt: Date | null;
  /** Segment index whose warning cue has already played. */
  warnedIndex: number;
};

type Snapshot = Pick<Engine, 'status' | 'index' | 'remainingMs'>;

type Callbacks = {
  onCue?: (cue: TimerCue) => void;
  /** Called when a session finishes, or is reset after at least one round started. */
  onSessionEnd?: (result: SessionResult) => void;
};

const TICK_MS = 100;

function idleEngine(segments: Segment[]): Engine {
  return {
    status: 'idle',
    index: 0,
    endAt: 0,
    remainingMs: (segments[0]?.duration ?? 0) * 1000,
    startedAt: null,
    warnedIndex: -1,
  };
}

/**
 * Drives a boxing round timer: prepare -> round -> rest -> ... -> finished.
 *
 * Time is measured from timestamps, not by counting ticks, so it stays accurate and
 * catches up if JS was paused (e.g. the app was in the background).
 */
export function useBoxingTimer(config: WorkoutConfig, callbacks: Callbacks = {}) {
  const { rounds, prepDuration, roundDuration, restDuration, warningTime } = config;
  const segments = useMemo(
    () => buildSchedule({ rounds, prepDuration, roundDuration, restDuration, warningTime }),
    [rounds, prepDuration, roundDuration, restDuration, warningTime]
  );

  const engineRef = useRef<Engine>(idleEngine(segments));
  const segmentsRef = useRef(segments);
  const callbacksRef = useRef(callbacks);
  const warningRef = useRef(warningTime);
  const [snap, setSnap] = useState<Snapshot>(() => ({
    status: 'idle',
    index: 0,
    remainingMs: (segments[0]?.duration ?? 0) * 1000,
  }));

  useEffect(() => {
    callbacksRef.current = callbacks;
    warningRef.current = warningTime;
  });

  const publish = () => {
    const { status, index, remainingMs } = engineRef.current;
    setSnap({ status, index, remainingMs });
  };

  const sessionResult = (completed: boolean): SessionResult | null => {
    const e = engineRef.current;
    const segs = segmentsRef.current;
    if (!e.startedAt) return null;
    let roundsCompleted = 0;
    let activeMs = 0;
    segs.forEach((seg, i) => {
      if (i < e.index || completed) {
        activeMs += seg.duration * 1000;
        if (seg.phase === 'round') roundsCompleted++;
      }
    });
    if (!completed && segs[e.index]) {
      activeMs += segs[e.index].duration * 1000 - e.remainingMs;
    }
    const roundStarted = segs.some((seg, i) => seg.phase === 'round' && i <= e.index);
    if (!roundStarted) return null;
    const totalRounds = segs.filter((seg) => seg.phase === 'round').length;
    return {
      startedAt: e.startedAt,
      completed,
      roundsCompleted,
      totalRounds,
      duration: activeMs / 1000,
    };
  };

  const endSessionIfStarted = () => {
    const status = engineRef.current.status;
    if (status === 'running' || status === 'paused') {
      if (status === 'running') advance(Date.now());
      const result = sessionResult(false);
      if (result) callbacksRef.current.onSessionEnd?.(result);
    }
  };

  /** Moves the engine forward to `now`, firing at most one cue (the latest). */
  const advance = (now: number) => {
    const e = engineRef.current;
    const segs = segmentsRef.current;
    if (e.status !== 'running') return;

    let cue: TimerCue | null = null;
    while (now >= e.endAt) {
      e.index++;
      if (e.index >= segs.length) {
        e.status = 'finished';
        e.index = segs.length - 1;
        e.remainingMs = 0;
        cue = 'finish';
        break;
      }
      e.endAt += segs[e.index].duration * 1000;
      cue = segs[e.index].phase === 'rest' ? 'roundEnd' : 'roundStart';
    }

    if (e.status === 'running') {
      e.remainingMs = e.endAt - now;
      const seg = segs[e.index];
      const warnMs = warningRef.current * 1000;
      if (
        seg.phase === 'round' &&
        warnMs > 0 &&
        warnMs < seg.duration * 1000 &&
        e.remainingMs <= warnMs &&
        e.warnedIndex !== e.index
      ) {
        e.warnedIndex = e.index;
        cue ??= 'warning';
      }
    }

    if (cue) callbacksRef.current.onCue?.(cue);
    if (cue === 'finish') {
      const result = sessionResult(true);
      if (result) callbacksRef.current.onSessionEnd?.(result);
    }
  };

  // When the config changes, close out any session in progress and reset.
  useEffect(() => {
    if (segmentsRef.current === segments) return;
    endSessionIfStarted();
    segmentsRef.current = segments;
    engineRef.current = idleEngine(segments);
    publish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segments]);

  // Tick while running.
  useEffect(() => {
    if (snap.status !== 'running') return;
    const id = setInterval(() => {
      advance(Date.now());
      publish();
    }, TICK_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap.status]);

  const start = () => {
    const e = engineRef.current;
    const segs = segmentsRef.current;
    const now = Date.now();
    if (e.status === 'running' || segs.length === 0) return;
    if (e.status === 'paused') {
      e.endAt = now + e.remainingMs;
      e.status = 'running';
    } else {
      engineRef.current = {
        ...idleEngine(segs),
        status: 'running',
        endAt: now + segs[0].duration * 1000,
        startedAt: new Date(),
      };
      if (segs[0].phase === 'round') callbacksRef.current.onCue?.('roundStart');
    }
    publish();
  };

  const pause = () => {
    const e = engineRef.current;
    if (e.status !== 'running') return;
    advance(Date.now());
    if (e.status === 'running') {
      e.status = 'paused';
      e.remainingMs = e.endAt - Date.now();
    }
    publish();
  };

  const reset = () => {
    endSessionIfStarted();
    engineRef.current = idleEngine(segmentsRef.current);
    publish();
  };

  // Derived values for the UI.
  const segment = segments[snap.index] ?? segments[0];
  const nextSegment = snap.status === 'finished' ? undefined : segments[snap.index + 1];
  const laterMs = segments.slice(snap.index + 1).reduce((sum, s) => sum + s.duration * 1000, 0);
  const totalRemainingMs = snap.status === 'finished' ? 0 : snap.remainingMs + laterMs;
  const roundsDone =
    snap.status === 'finished'
      ? rounds
      : segments.filter((s, i) => s.phase === 'round' && i < snap.index).length;

  return {
    status: snap.status,
    segment,
    nextSegment,
    /** Ms left in the current segment. */
    remainingMs: snap.remainingMs,
    totalRemainingMs,
    roundsLeft: rounds - roundsDone,
    start,
    pause,
    reset,
  };
}
