import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Returns the exact UTC timestamp (ms) for the configured wedding date/time
 * in Asia/Kolkata (IST, UTC+05:30).
 */
export function getWeddingTargetTimestamp(): number {
  const { year, month, day, hour24, minute } = WEDDING_CONFIG.event;
  const isoIst = `${year}-${pad2(month)}-${pad2(day)}T${pad2(hour24)}:${pad2(minute)}:00+05:30`;
  return new Date(isoIst).getTime();
}

export function calculateCountdown(nowMs: number = Date.now()): CountdownTime {
  const targetMs = getWeddingTargetTimestamp();
  const diff = targetMs - nowMs;

  if (Number.isNaN(diff) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPassed: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isPassed: false,
  };
}
