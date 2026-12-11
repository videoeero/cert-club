import type {
  AttemptRecord,
  DomainBreakdown,
  PausedSession,
  QuizConfig,
  ReviewScope,
} from "../types";

export const STORAGE_VERSION = 1;
export const MAX_ATTEMPT_HISTORY = 10;

/**
 * Renamed from the `cert-prep-open.*` prefix with no migration, deliberately:
 * the app had not been deployed, so the only state at risk was a local dev
 * browser's. Once this ships, that reasoning expires — a later key change
 * silently empties real users' history, bookmarks and preferences, because a
 * read miss is indistinguishable from a first visit. Bump STORAGE_VERSION and
 * migrate on read instead.
 */
export const STORAGE_KEYS = {
  attempts: "cert-club.attempts",
  bookmarks: "cert-club.bookmarks",
  missed: "cert-club.missed",
  pausedSessions: "cert-club.paused-sessions",
  sort: "cert-club.sort",
  theme: "cert-club.theme",
  viewMode: "cert-club.view-mode",
} as const;

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export class StorageError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "StorageError";
  }
}

const CERT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isStringArrayMap(value: unknown): value is Record<string, string[]> {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([key, ids]) => CERT_SLUG_PATTERN.test(key) && isStringArray(ids),
    )
  );
}

function isReviewScope(value: unknown): value is ReviewScope {
  return (
    value === "missed" ||
    value === "bookmarked" ||
    value === "missed-or-bookmarked"
  );
}

function isQuizConfig(value: unknown): value is QuizConfig {
  return (
    isRecord(value) &&
    (value.mode === "all" ||
      value.mode === "domain" ||
      value.mode === "random" ||
      value.mode === "weighted" ||
      value.mode === "review") &&
    (value.revealMode === "immediate" || value.revealMode === "end") &&
    (value.timeLimitMode === undefined ||
      value.timeLimitMode === "default" ||
      value.timeLimitMode === "tight" ||
      value.timeLimitMode === "none") &&
    (value.count === undefined ||
      (typeof value.count === "number" &&
        Number.isInteger(value.count) &&
        value.count > 0)) &&
    (value.domain === undefined || typeof value.domain === "string") &&
    (value.reviewScope === undefined || isReviewScope(value.reviewScope)) &&
    (value.shuffleOptions === undefined ||
      typeof value.shuffleOptions === "boolean")
  );
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isDomainBreakdown(value: unknown): value is DomainBreakdown {
  return (
    isRecord(value) &&
    typeof value.slug === "string" &&
    typeof value.name === "string" &&
    isNonNegativeInteger(value.totalQuestions) &&
    isNonNegativeInteger(value.answeredQuestions) &&
    isNonNegativeInteger(value.correctAnswers) &&
    typeof value.scorePercentage === "number" &&
    Number.isFinite(value.scorePercentage) &&
    value.scorePercentage >= 0 &&
    value.scorePercentage <= 100
  );
}

function isAttemptRecord(value: unknown): value is AttemptRecord {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.cert === "string" &&
    typeof value.startedAt === "string" &&
    typeof value.completedAt === "string" &&
    isQuizConfig(value.config) &&
    isStringArray(value.questionIds) &&
    isStringArrayMap(value.answers) &&
    isNonNegativeInteger(value.totalQuestions) &&
    isNonNegativeInteger(value.answeredQuestions) &&
    isNonNegativeInteger(value.correctAnswers) &&
    typeof value.scorePercentage === "number" &&
    Number.isFinite(value.scorePercentage) &&
    value.scorePercentage >= 0 &&
    value.scorePercentage <= 100 &&
    Array.isArray(value.domainBreakdown) &&
    value.domainBreakdown.every(isDomainBreakdown) &&
    (value.optionOrders === undefined || isStringArrayMap(value.optionOrders))
  );
}

function isPausedSession(value: unknown): value is PausedSession {
  return (
    isRecord(value) &&
    typeof value.cert === "string" &&
    CERT_SLUG_PATTERN.test(value.cert) &&
    typeof value.startedAt === "string" &&
    typeof value.pausedAt === "string" &&
    isNonNegativeInteger(value.elapsedSeconds) &&
    isQuizConfig(value.config) &&
    isStringArray(value.questionIds) &&
    value.questionIds.length > 0 &&
    isNonNegativeInteger(value.questionIndex) &&
    value.questionIndex < value.questionIds.length &&
    isStringArrayMap(value.answers) &&
    isStringArrayMap(value.strikethroughs) &&
    isStringArray(value.revealedQuestionIds) &&
    isStringArray(value.hintRevealedQuestionIds) &&
    (value.optionOrders === undefined ||
      isStringArrayMap(value.optionOrders)) &&
    (value.overtimeAccepted === undefined ||
      typeof value.overtimeAccepted === "boolean")
  );
}

function resolveStorage(storage?: StorageAdapter): StorageAdapter {
  if (storage) {
    return storage;
  }

  try {
    if (typeof globalThis.localStorage === "undefined") {
      throw new StorageError("Browser localStorage is unavailable.");
    }
    return globalThis.localStorage;
  } catch (error) {
    if (error instanceof StorageError) {
      throw error;
    }
    throw new StorageError("Browser localStorage is unavailable.", {
      cause: error,
    });
  }
}

function readEnvelope(
  key: string,
  storage: StorageAdapter,
): { ok: true; data: unknown } | { ok: false } {
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch (error) {
    throw new StorageError(`Could not read ${key} from localStorage.`, {
      cause: error,
    });
  }

  if (raw === null) {
    return { ok: false };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { ok: false };
    }
    throw new StorageError(`Could not parse ${key} from localStorage.`, {
      cause: error,
    });
  }

  if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION) {
    return { ok: false };
  }

  return { ok: true, data: parsed.data };
}

function writeValue(key: string, data: unknown, storage: StorageAdapter): void {
  try {
    storage.setItem(key, JSON.stringify({ version: STORAGE_VERSION, data }));
  } catch (error) {
    throw new StorageError(`Could not write ${key} to localStorage.`, {
      cause: error,
    });
  }
}

function cloneStringArrayMap(
  map: Record<string, string[]> | undefined,
): Record<string, string[]> | undefined {
  if (!map) return undefined;
  return Object.fromEntries(
    Object.entries(map).map(([key, items]) => [key, [...items]]),
  );
}

function cloneAttempt(attempt: AttemptRecord): AttemptRecord {
  return {
    ...attempt,
    config: { ...attempt.config },
    questionIds: [...attempt.questionIds],
    answers: Object.fromEntries(
      Object.entries(attempt.answers).map(([questionId, selected]) => [
        questionId,
        [...selected],
      ]),
    ),
    domainBreakdown: attempt.domainBreakdown.map((domain) => ({ ...domain })),
    ...(attempt.optionOrders
      ? { optionOrders: cloneStringArrayMap(attempt.optionOrders) }
      : {}),
  };
}

function readAttempts(storage: StorageAdapter): AttemptRecord[] {
  const envelope = readEnvelope(STORAGE_KEYS.attempts, storage);
  if (!envelope.ok || !Array.isArray(envelope.data)) {
    return [];
  }
  return envelope.data.filter(isAttemptRecord);
}

function readQuestionIdMap(
  key: string,
  storage: StorageAdapter,
): Record<string, string[]> {
  const envelope = readEnvelope(key, storage);
  if (!envelope.ok || !isRecord(envelope.data)) {
    return {};
  }
  const map: Record<string, string[]> = {};
  for (const [certKey, ids] of Object.entries(envelope.data)) {
    if (CERT_SLUG_PATTERN.test(certKey) && isStringArray(ids)) {
      map[certKey] = ids;
    }
  }
  return map;
}

function clonePausedSession(session: PausedSession): PausedSession {
  return {
    ...session,
    config: { ...session.config },
    questionIds: [...session.questionIds],
    answers: Object.fromEntries(
      Object.entries(session.answers).map(([questionId, selected]) => [
        questionId,
        [...selected],
      ]),
    ),
    strikethroughs: Object.fromEntries(
      Object.entries(session.strikethroughs).map(([questionId, struck]) => [
        questionId,
        [...struck],
      ]),
    ),
    revealedQuestionIds: [...session.revealedQuestionIds],
    hintRevealedQuestionIds: [...session.hintRevealedQuestionIds],
    ...(session.optionOrders
      ? { optionOrders: cloneStringArrayMap(session.optionOrders) }
      : {}),
  };
}

function readPausedSessions(
  storage: StorageAdapter,
): Record<string, PausedSession> {
  const envelope = readEnvelope(STORAGE_KEYS.pausedSessions, storage);
  if (!envelope.ok || !isRecord(envelope.data)) {
    return {};
  }
  const sessions: Record<string, PausedSession> = {};
  for (const [key, session] of Object.entries(envelope.data)) {
    if (
      CERT_SLUG_PATTERN.test(key) &&
      isPausedSession(session) &&
      session.cert === key
    ) {
      sessions[key] = session;
    }
  }
  return sessions;
}

export function getAttempts(
  cert?: string,
  storage?: StorageAdapter,
): AttemptRecord[] {
  const attempts = readAttempts(resolveStorage(storage));
  return attempts
    .filter((attempt) => cert === undefined || attempt.cert === cert)
    .map(cloneAttempt);
}

export function getAttempt(
  cert: string,
  attemptId: string,
  storage?: StorageAdapter,
): AttemptRecord | undefined {
  return getAttempts(cert, storage).find((attempt) => attempt.id === attemptId);
}

export function saveAttempt(
  attempt: AttemptRecord,
  storage?: StorageAdapter,
): void {
  if (!isAttemptRecord(attempt)) {
    throw new StorageError("Cannot save an invalid quiz attempt.");
  }

  const resolvedStorage = resolveStorage(storage);
  const attempts = readAttempts(resolvedStorage).filter(
    (existing) => existing.id !== attempt.id,
  );
  writeValue(
    STORAGE_KEYS.attempts,
    [attempt, ...attempts].slice(0, MAX_ATTEMPT_HISTORY),
    resolvedStorage,
  );
}

export function getBookmarkedQuestionIds(
  cert: string,
  storage?: StorageAdapter,
): string[] {
  const bookmarks = readQuestionIdMap(
    STORAGE_KEYS.bookmarks,
    resolveStorage(storage),
  );
  return [...(bookmarks[cert] ?? [])];
}

export function setBookmarkedQuestionIds(
  cert: string,
  questionIds: readonly string[],
  storage?: StorageAdapter,
): void {
  const resolvedStorage = resolveStorage(storage);
  const bookmarks = readQuestionIdMap(STORAGE_KEYS.bookmarks, resolvedStorage);
  const next = {
    ...bookmarks,
    [cert]: [...new Set(questionIds)],
  };
  writeValue(STORAGE_KEYS.bookmarks, next, resolvedStorage);
}

export function getMissedQuestionIds(
  cert: string,
  storage?: StorageAdapter,
): string[] {
  const missed = readQuestionIdMap(
    STORAGE_KEYS.missed,
    resolveStorage(storage),
  );
  return [...(missed[cert] ?? [])];
}

export function recordMissedQuestionIds(
  cert: string,
  questionIds: readonly string[],
  storage?: StorageAdapter,
): void {
  if (questionIds.length === 0) {
    return;
  }

  const resolvedStorage = resolveStorage(storage);
  const missed = readQuestionIdMap(STORAGE_KEYS.missed, resolvedStorage);
  const next = {
    ...missed,
    [cert]: [...new Set([...(missed[cert] ?? []), ...questionIds])],
  };
  writeValue(STORAGE_KEYS.missed, next, resolvedStorage);
}

/**
 * Removes question ids from the persisted "missed" set for a certification,
 * e.g. once they have been answered correctly on a later attempt.
 */
export function clearMissedQuestionIds(
  cert: string,
  questionIds: readonly string[],
  storage?: StorageAdapter,
): void {
  if (questionIds.length === 0) {
    return;
  }

  const resolvedStorage = resolveStorage(storage);
  const missed = readQuestionIdMap(STORAGE_KEYS.missed, resolvedStorage);
  const toRemove = new Set(questionIds);
  const next = {
    ...missed,
    [cert]: (missed[cert] ?? []).filter(
      (questionId) => !toRemove.has(questionId),
    ),
  };
  writeValue(STORAGE_KEYS.missed, next, resolvedStorage);
}

export function getPausedSession(
  cert: string,
  storage?: StorageAdapter,
): PausedSession | null {
  const sessions = readPausedSessions(resolveStorage(storage));
  const session = sessions[cert];
  return session ? clonePausedSession(session) : null;
}

export function getPausedSessions(
  storage?: StorageAdapter,
): Record<string, PausedSession> {
  const sessions = readPausedSessions(resolveStorage(storage));
  return Object.fromEntries(
    Object.entries(sessions).map(([cert, session]) => [
      cert,
      clonePausedSession(session),
    ]),
  );
}

export function savePausedSession(
  cert: string,
  session: PausedSession,
  storage?: StorageAdapter,
): void {
  if (!isPausedSession(session) || session.cert !== cert) {
    throw new StorageError("Cannot save an invalid paused session.");
  }

  const resolvedStorage = resolveStorage(storage);
  const sessions = readPausedSessions(resolvedStorage);
  const next = {
    ...sessions,
    [cert]: clonePausedSession(session),
  };
  writeValue(STORAGE_KEYS.pausedSessions, next, resolvedStorage);
}

export function clearPausedSession(
  cert: string,
  storage?: StorageAdapter,
): void {
  const resolvedStorage = resolveStorage(storage);
  const sessions = readPausedSessions(resolvedStorage);
  if (!(cert in sessions)) {
    return;
  }
  const next = { ...sessions };
  delete next[cert];
  writeValue(STORAGE_KEYS.pausedSessions, next, resolvedStorage);
}
