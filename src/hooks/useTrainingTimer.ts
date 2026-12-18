import { useEffect, useRef } from 'react';
import type { ActivityType } from '../db/types';
import { logTime } from '../services/activity';

/**
 * Logs *active* training time for a page: time is counted only while the tab
 * is visible and the user has interacted within the last 2 minutes, and is
 * flushed every minute and on unmount. This keeps streaks and the daily plan
 * honest (an open tab in the background does not count).
 */
export function useTrainingTimer(activity: ActivityType, enabled = true) {
  const acc = useRef(0);
  const lastTick = useRef(Date.now());
  const lastInput = useRef(Date.now());

  useEffect(() => {
    if (!enabled) return;
    const IDLE_MS = 120_000;
    const onInput = () => {
      lastInput.current = Date.now();
    };
    const tick = () => {
      const now = Date.now();
      const dt = now - lastTick.current;
      lastTick.current = now;
      if (document.visibilityState === 'visible' && now - lastInput.current < IDLE_MS) acc.current += Math.min(dt, 5_000);
    };
    const flush = () => {
      tick();
      const secs = Math.floor(acc.current / 1000);
      if (secs >= 5) {
        acc.current -= secs * 1000;
        void logTime(activity, secs);
      }
    };
    lastTick.current = Date.now();
    lastInput.current = Date.now();
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    for (const e of events) window.addEventListener(e, onInput, { passive: true });
    const t1 = window.setInterval(tick, 1000);
    const t2 = window.setInterval(flush, 60_000);
    const onHide = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      for (const e of events) window.removeEventListener(e, onInput);
      window.clearInterval(t1);
      window.clearInterval(t2);
      document.removeEventListener('visibilitychange', onHide);
      flush();
    };
  }, [activity, enabled]);
}
