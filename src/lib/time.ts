import type { TimeLimitMode } from "../types";

export type SessionTimerMode = "untimed" | "countdown" | "overtime";

export interface SessionTimerState {
  mode: SessionTimerMode;
  elapsedSeconds: number;
  limitSeconds: number;
  remainingSeconds: number;
  overtimeSeconds: number;
  isTimeLow: boolean;
  isTimeExpired: boolean;
}

const LOW_TIME_WARNING_SECONDS = 300;

/**
 * Computes the effective session time limit in minutes for a given exam
 * duration and selected time-limit mode. Returns `undefined` when the
 * session is untimed or no positive exam duration is defined.
 */
export function effectiveTimeLimitMinutes(
  examDurationMinutes: number | undefined,
  mode: TimeLimitMode | undefined,
): number | undefined {
  if (
    mode === "none" ||
    examDurationMinutes === undefined ||
    !Number.isFinite(examDurationMinutes) ||
    examDurationMinutes <= 0
  ) {
    return undefined;
  }
  if (mode === "tight") {
    return Math.max(1, Math.round(examDurationMinutes * 0.8));
  }
  return examDurationMinutes;
}

/**
 * Computes whole elapsed seconds between an ISO 8601 start timestamp and a
 * reference epoch timestamp in milliseconds. Returns 0 for invalid or
 * reversed ranges.
 */
export function getElapsedSeconds(startedAt: string, nowMs: number): number {
  const startMs = new Date(startedAt).getTime();
  if (Number.isNaN(startMs) || !Number.isFinite(nowMs) || nowMs <= startMs) {
    return 0;
  }
  return Math.floor((nowMs - startMs) / 1000);
}

/**
 * Derives timer mode and countdown / overtime counters for an active or
 * completed practice session.
 */
export function getSessionTimerState(
  elapsedSeconds: number,
  timeLimitMinutes?: number,
): SessionTimerState {
  const safeElapsed = Number.isFinite(elapsedSeconds)
    ? Math.max(0, Math.floor(elapsedSeconds))
    : 0;
  const limitSeconds =
    timeLimitMinutes !== undefined &&
    Number.isFinite(timeLimitMinutes) &&
    timeLimitMinutes > 0
      ? Math.round(timeLimitMinutes * 60)
      : 0;

  if (limitSeconds <= 0) {
    return {
      mode: "untimed",
      elapsedSeconds: safeElapsed,
      limitSeconds: 0,
      remainingSeconds: 0,
      overtimeSeconds: 0,
      isTimeLow: false,
      isTimeExpired: false,
    };
  }

  if (safeElapsed >= limitSeconds) {
    return {
      mode: "overtime",
      elapsedSeconds: safeElapsed,
      limitSeconds,
      remainingSeconds: 0,
      overtimeSeconds: safeElapsed - limitSeconds,
      isTimeLow: false,
      isTimeExpired: true,
    };
  }

  const remainingSeconds = limitSeconds - safeElapsed;
  return {
    mode: "countdown",
    elapsedSeconds: safeElapsed,
    limitSeconds,
    remainingSeconds,
    overtimeSeconds: 0,
    isTimeLow: remainingSeconds <= LOW_TIME_WARNING_SECONDS,
    isTimeExpired: false,
  };
}

/**
 * Computes an adjusted ISO 8601 start timestamp representing `elapsedSeconds`
 * before `nowMs`. Used when resuming a paused session or starting overtime.
 */
export function getRebasedStartedAt(
  elapsedSeconds: number,
  nowMs: number,
): string {
  const safeElapsed = Number.isFinite(elapsedSeconds)
    ? Math.max(0, Math.floor(elapsedSeconds))
    : 0;
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  return new Date(safeNow - safeElapsed * 1000).toISOString();
}

/**
 * Computes the completion timestamp when ending an exam at timeout, clamping
 * to `startedAt + limitSeconds` so time spent on the expiration prompt is not
 * counted as overtime.
 */
export function getTimeoutCompletedAt(
  startedAt: string,
  limitSeconds: number,
  nowMs: number,
): string {
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  const startMs = new Date(startedAt).getTime();
  if (
    Number.isNaN(startMs) ||
    !Number.isFinite(limitSeconds) ||
    limitSeconds <= 0
  ) {
    return new Date(safeNow).toISOString();
  }
  const limitEndMs = startMs + Math.floor(limitSeconds) * 1000;
  return new Date(Math.min(safeNow, limitEndMs)).toISOString();
}

/**
 * Formats a duration in seconds (elapsed, remaining, or overtime) as a clock
 * string (MM:SS or H:MM:SS). Suitable for live timer displays.
 */
export function formatRemainingTime(seconds: number): string {
  const safeSeconds = Number.isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;
  const hrs = Math.floor(safeSeconds / 3600);
  const mins = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Formats a duration in seconds as a human-readable string (e.g. "1h 23m 45s").
 * Falls back to "< 1s" for non-finite or sub-second values.
 */
export function formatDurationSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 1) {
    return "< 1s";
  }
  const safeSeconds = Math.floor(totalSeconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }
  if (seconds > 0 || parts.length === 0) {
    parts.push(`${seconds}s`);
  }
  return parts.join(" ");
}

/**
 * Formats the elapsed time between two ISO 8601 timestamps as a
 * human-readable string (e.g. "1h 23m 45s"). Falls back to "< 1s"
 * for invalid, reversed, or sub-second ranges.
 */
export function formatUsedTime(startedAt: string, completedAt: string): string {
  return formatDurationSeconds(
    getElapsedSeconds(startedAt, new Date(completedAt).getTime()),
  );
}

const CALENDAR_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Formats a calendar date string (YYYY-MM-DD) into a human-readable string (e.g. "Sep 7, 2026").
 * Evaluated in UTC so local timezone offsets do not cause day-shifting artifacts.
 * Returns the original string untouched if the input is malformed, out of bounds, or rolls over.
 */
export function formatCalendarDate(dateString: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }
  const parts = dateString.split("-");
  const [year, month, day] = parts.map(Number);
  if (!year || !month || !day) {
    return dateString;
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return dateString;
  }
  return CALENDAR_DATE_FORMATTER.format(date);
}
