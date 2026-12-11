import assert from "node:assert/strict";
import test from "node:test";

import {
  effectiveTimeLimitMinutes,
  formatCalendarDate,
  formatDurationSeconds,
  formatRemainingTime,
  formatUsedTime,
  getElapsedSeconds,
  getRebasedStartedAt,
  getSessionTimerState,
  getTimeoutCompletedAt,
} from "../src/lib/time.ts";

test("formatCalendarDate formats ISO date strings in en-US short format", () => {
  assert.equal(formatCalendarDate("2026-09-07"), "Sep 7, 2026");
  assert.equal(formatCalendarDate("2026-09-11"), "Sep 11, 2026");
  assert.equal(formatCalendarDate("2026-01-01"), "Jan 1, 2026");
  assert.equal(formatCalendarDate("2026-12-31"), "Dec 31, 2026");
});

test("formatCalendarDate handles leap years correctly", () => {
  assert.equal(formatCalendarDate("2024-02-29"), "Feb 29, 2024");
});

test("formatCalendarDate returns unparsable input untouched", () => {
  assert.equal(formatCalendarDate("not-a-date"), "not-a-date");
  assert.equal(formatCalendarDate(""), "");
  assert.equal(formatCalendarDate("2026-09"), "2026-09");
  assert.equal(formatCalendarDate("2026-09-07e0"), "2026-09-07e0");
  assert.equal(formatCalendarDate(" 2026 - 09 - 07 "), " 2026 - 09 - 07 ");
  assert.equal(formatCalendarDate("+2026-09-07"), "+2026-09-07");
  assert.equal(formatCalendarDate("2026-9-7"), "2026-9-7");
});

test("formatCalendarDate rejects extreme out-of-bounds dates without throwing", () => {
  assert.equal(formatCalendarDate("100000000-01-01"), "100000000-01-01");
});

test("formatCalendarDate rejects rollover dates without shifting to next month", () => {
  assert.equal(formatCalendarDate("2026-02-31"), "2026-02-31");
  assert.equal(formatCalendarDate("2026-04-31"), "2026-04-31");
  assert.equal(formatCalendarDate("2026-13-01"), "2026-13-01");
});

test("formatRemainingTime formats mm:ss and h:mm:ss and guards invalid or fractional inputs", () => {
  assert.equal(formatRemainingTime(65), "01:05");
  assert.equal(formatRemainingTime(65.9), "01:05");
  assert.equal(formatRemainingTime(3665), "1:01:05");
  assert.equal(formatRemainingTime(-10), "00:00");
  assert.equal(formatRemainingTime(Number.NaN), "00:00");
  assert.equal(formatRemainingTime(Number.POSITIVE_INFINITY), "00:00");
});

test("formatUsedTime formats elapsed duration", () => {
  assert.equal(
    formatUsedTime("2026-09-07T10:00:00.000Z", "2026-09-07T11:23:45.000Z"),
    "1h 23m 45s",
  );
  assert.equal(
    formatUsedTime("2026-09-07T10:00:00.000Z", "2026-09-07T10:00:00.500Z"),
    "< 1s",
  );
});

test("effectiveTimeLimitMinutes handles default, tight, none, and undefined modes", () => {
  assert.equal(effectiveTimeLimitMinutes(120, "default"), 120);
  assert.equal(effectiveTimeLimitMinutes(90, undefined), 90);
  assert.equal(effectiveTimeLimitMinutes(120, "tight"), 96);
  assert.equal(effectiveTimeLimitMinutes(90, "tight"), 72);
  assert.equal(effectiveTimeLimitMinutes(65, "tight"), 52);
  assert.equal(effectiveTimeLimitMinutes(120, "none"), undefined);
});

test("effectiveTimeLimitMinutes handles rounding, minimum clamping, and missing or non-positive durations", () => {
  assert.equal(effectiveTimeLimitMinutes(3, "tight"), 2);
  assert.equal(effectiveTimeLimitMinutes(2, "tight"), 2);
  assert.equal(effectiveTimeLimitMinutes(1, "tight"), 1);
  assert.equal(effectiveTimeLimitMinutes(0.4, "tight"), 1);
  assert.equal(effectiveTimeLimitMinutes(undefined, "default"), undefined);
  assert.equal(effectiveTimeLimitMinutes(undefined, "tight"), undefined);
  assert.equal(effectiveTimeLimitMinutes(0, "default"), undefined);
  assert.equal(effectiveTimeLimitMinutes(0, "tight"), undefined);
  assert.equal(effectiveTimeLimitMinutes(-30, "tight"), undefined);
  assert.equal(effectiveTimeLimitMinutes(Number.NaN, "default"), undefined);
  assert.equal(
    effectiveTimeLimitMinutes(Number.POSITIVE_INFINITY, "tight"),
    undefined,
  );
});

test("getElapsedSeconds computes whole elapsed seconds and clamps invalid or reversed ranges", () => {
  const start = "2026-09-07T10:00:00.000Z";
  const startMs = new Date(start).getTime();

  assert.equal(getElapsedSeconds(start, startMs + 65_900), 65);
  assert.equal(getElapsedSeconds(start, startMs), 0);
  assert.equal(getElapsedSeconds(start, startMs - 5_000), 0);
  assert.equal(getElapsedSeconds("not-a-date", startMs + 10_000), 0);
  assert.equal(getElapsedSeconds(start, Number.NaN), 0);
  assert.equal(getElapsedSeconds(start, Number.POSITIVE_INFINITY), 0);
});

test("formatDurationSeconds formats durations and falls back to < 1s", () => {
  assert.equal(formatDurationSeconds(0), "< 1s");
  assert.equal(formatDurationSeconds(0.9), "< 1s");
  assert.equal(formatDurationSeconds(-10), "< 1s");
  assert.equal(formatDurationSeconds(Number.NaN), "< 1s");
  assert.equal(formatDurationSeconds(Number.POSITIVE_INFINITY), "< 1s");
  assert.equal(formatDurationSeconds(45), "45s");
  assert.equal(formatDurationSeconds(120), "2m");
  assert.equal(formatDurationSeconds(135), "2m 15s");
  assert.equal(formatDurationSeconds(3600), "1h");
  assert.equal(formatDurationSeconds(5025), "1h 23m 45s");
});

test("getSessionTimerState handles untimed sessions and invalid boundaries", () => {
  assert.deepEqual(getSessionTimerState(245, undefined), {
    mode: "untimed",
    elapsedSeconds: 245,
    limitSeconds: 0,
    remainingSeconds: 0,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
  assert.deepEqual(getSessionTimerState(90, 0), {
    mode: "untimed",
    elapsedSeconds: 90,
    limitSeconds: 0,
    remainingSeconds: 0,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
  assert.deepEqual(getSessionTimerState(-12, undefined), {
    mode: "untimed",
    elapsedSeconds: 0,
    limitSeconds: 0,
    remainingSeconds: 0,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
  assert.deepEqual(getSessionTimerState(Number.NaN, 10), {
    mode: "countdown",
    elapsedSeconds: 0,
    limitSeconds: 600,
    remainingSeconds: 600,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
  assert.deepEqual(getSessionTimerState(Number.POSITIVE_INFINITY, 10), {
    mode: "countdown",
    elapsedSeconds: 0,
    limitSeconds: 600,
    remainingSeconds: 600,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
  assert.equal(getSessionTimerState(120.9, 10).elapsedSeconds, 120);
  assert.equal(getSessionTimerState(60, Number.NaN).mode, "untimed");
  assert.equal(getSessionTimerState(60, -5).mode, "untimed");
  assert.equal(
    getSessionTimerState(60, Number.POSITIVE_INFINITY).mode,
    "untimed",
  );
  assert.deepEqual(getSessionTimerState(0, 0.001), {
    mode: "untimed",
    elapsedSeconds: 0,
    limitSeconds: 0,
    remainingSeconds: 0,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });
});

test("getSessionTimerState handles countdown, warning threshold, exact expiry, and overtime", () => {
  // 10-minute limit (600s) — well above warning threshold
  assert.deepEqual(getSessionTimerState(120, 10), {
    mode: "countdown",
    elapsedSeconds: 120,
    limitSeconds: 600,
    remainingSeconds: 480,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: false,
  });

  // Exactly 301s remaining — not low yet
  assert.equal(getSessionTimerState(299, 10).isTimeLow, false);

  // Exactly 300s remaining — enters warning state
  assert.deepEqual(getSessionTimerState(300, 10), {
    mode: "countdown",
    elapsedSeconds: 300,
    limitSeconds: 600,
    remainingSeconds: 300,
    overtimeSeconds: 0,
    isTimeLow: true,
    isTimeExpired: false,
  });

  // Exact expiry (600s elapsed of 600s limit)
  assert.deepEqual(getSessionTimerState(600, 10), {
    mode: "overtime",
    elapsedSeconds: 600,
    limitSeconds: 600,
    remainingSeconds: 0,
    overtimeSeconds: 0,
    isTimeLow: false,
    isTimeExpired: true,
  });

  // Overtime (135s past 10-minute limit)
  assert.deepEqual(getSessionTimerState(735, 10), {
    mode: "overtime",
    elapsedSeconds: 735,
    limitSeconds: 600,
    remainingSeconds: 0,
    overtimeSeconds: 135,
    isTimeLow: false,
    isTimeExpired: true,
  });
});

test("getRebasedStartedAt computes adjusted start timestamp and guards invalid elapsed values", () => {
  const nowMs = Date.parse("2026-09-07T11:00:00.000Z");
  assert.equal(getRebasedStartedAt(600, nowMs), "2026-09-07T10:50:00.000Z");
  assert.equal(getRebasedStartedAt(65.9, nowMs), "2026-09-07T10:58:55.000Z");
  assert.equal(getRebasedStartedAt(-30, nowMs), "2026-09-07T11:00:00.000Z");
  assert.equal(
    getRebasedStartedAt(Number.NaN, nowMs),
    "2026-09-07T11:00:00.000Z",
  );
});

test("getTimeoutCompletedAt clamps completion to the limit end without exceeding now", () => {
  const startedAt = "2026-09-07T10:00:00.000Z";
  // User sat on the time-up prompt for 90s past a 10m limit
  const afterExpiryMs = Date.parse("2026-09-07T10:11:30.000Z");
  assert.equal(
    getTimeoutCompletedAt(startedAt, 600, afterExpiryMs),
    "2026-09-07T10:10:00.000Z",
  );

  // Never moves completedAt into the future if now is before limit end
  const beforeExpiryMs = Date.parse("2026-09-07T10:08:00.000Z");
  assert.equal(
    getTimeoutCompletedAt(startedAt, 600, beforeExpiryMs),
    "2026-09-07T10:08:00.000Z",
  );

  // Falls back to now for invalid start or non-positive limit
  assert.equal(
    getTimeoutCompletedAt("not-a-date", 600, afterExpiryMs),
    "2026-09-07T10:11:30.000Z",
  );
  assert.equal(
    getTimeoutCompletedAt(startedAt, 0, afterExpiryMs),
    "2026-09-07T10:11:30.000Z",
  );
});
