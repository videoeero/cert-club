import styles from "./QuizProgress.module.css";
import {
  formatRemainingTime,
  getElapsedSeconds,
  getSessionTimerState,
} from "../lib/time";

export interface QuizProgressProps {
  currentIndex: number;
  totalQuestions: number;
  examDurationMinutes?: number;
  startedAt: string;
  currentTime: number;
  overtimeAccepted?: boolean;
}

export function QuizProgress({
  currentIndex,
  totalQuestions,
  examDurationMinutes,
  startedAt,
  currentTime,
  overtimeAccepted = false,
}: QuizProgressProps) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const elapsedSeconds = getElapsedSeconds(startedAt, currentTime);
  const timerState = getSessionTimerState(elapsedSeconds, examDurationMinutes);

  const timerToneClass = timerState.isTimeExpired
    ? styles.isExpired
    : timerState.isTimeLow
      ? styles.isWarning
      : "";

  const timerAriaLabel =
    timerState.mode === "untimed"
      ? `Time used: ${formatRemainingTime(timerState.elapsedSeconds)}`
      : timerState.mode === "countdown"
        ? `Time remaining: ${formatRemainingTime(timerState.remainingSeconds)}`
        : overtimeAccepted
          ? `Overtime: +${formatRemainingTime(timerState.overtimeSeconds)}`
          : "Time expired";

  return (
    <div
      className={styles.progressBlock}
      aria-label={`Question ${currentIndex + 1} of ${totalQuestions}`}
    >
      <div className={styles.progressLabel}>
        <span aria-live="polite">
          Question <strong>{currentIndex + 1}</strong> of {totalQuestions}
        </span>
        <span
          className={`${styles.timerBadge} ${timerToneClass}`}
          role="timer"
          aria-label={timerAriaLabel}
        >
          <span aria-hidden="true">⏱</span>
          <span>
            {timerState.mode === "untimed" ? (
              <>
                Time used:{" "}
                <strong>
                  {formatRemainingTime(timerState.elapsedSeconds)}
                </strong>
              </>
            ) : timerState.mode === "countdown" ? (
              <>
                Time left:{" "}
                <strong>
                  {formatRemainingTime(timerState.remainingSeconds)}
                </strong>
              </>
            ) : overtimeAccepted ? (
              <>
                Overtime:{" "}
                <strong>
                  +{formatRemainingTime(timerState.overtimeSeconds)}
                </strong>
              </>
            ) : (
              <strong>Time expired (00:00)</strong>
            )}
          </span>
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-valuetext={`Question ${currentIndex + 1} of ${totalQuestions}`}
      >
        <div
          className={styles.progressValue}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
