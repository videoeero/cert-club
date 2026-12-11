import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { DraftNotice } from "../components";
import { ClaudeExport, ExplainWithClaude } from "../components/ClaudeActions";
import { ErrorState, LoadingState } from "../components/PageStatus";
import { InlineRichText, RichStem } from "../components/RichText";
import { useAsyncResource } from "../hooks/use-async-resource";
import { buildExplainPrompt, buildMissedQuestionsExport } from "../lib/claude";
import { loadCertContent } from "../lib/content";
import {
  answerCountLabel,
  applyOptionOrder,
  formatOptionLabels,
  getFailedQuizQuestions,
  getOptionLabel,
  getUnusedQuizQuestions,
  scoreAnswer,
} from "../lib/quiz";
import {
  getBookmarkedQuestionIds,
  getMissedQuestionIds,
  getAttempt,
  getAttempts,
} from "../lib/storage";
import {
  effectiveTimeLimitMinutes,
  formatDurationSeconds,
  formatUsedTime,
  getElapsedSeconds,
  getSessionTimerState,
} from "../lib/time";
import type { Question, RetakeMode, RetakeNavigationState } from "../types";
import styles from "./ResultsPage.module.css";

interface QuestionReviewProps {
  question: Question;
  selectedOptionIds: string[];
  domainName: string;
  certName: string;
}

function QuestionReview({
  question,
  selectedOptionIds,
  domainName,
  certName,
}: QuestionReviewProps) {
  const isCorrect = scoreAnswer(question, selectedOptionIds);
  const selected = new Set(selectedOptionIds);

  return (
    <article
      className={`${styles.reviewCard} ${isCorrect ? styles.isCorrect : styles.isIncorrect}`}
    >
      <div className={styles.questionMeta}>
        <span>{domainName}</span>
        <span>
          Select {answerCountLabel(question.correct.length)} answer
          {question.correct.length === 1 ? "" : "s"}
        </span>
      </div>
      <RichStem
        text={question.stem}
        headingAs="h3"
        headingId={`review-heading-${question.id}`}
        promptId={`review-prompt-${question.id}`}
        contextId={`review-context-${question.id}`}
        className={styles.reviewStemGroup}
        headingClassName={styles.reviewStem}
      />
      <ul className={styles.reviewOptionList} role="list">
        {question.options.map((option, index) => {
          const isSelected = selected.has(option.id);
          const isCorrectOption = question.correct.includes(option.id);
          return (
            <li
              className={[
                styles.reviewOption,
                isSelected ? styles.isSelected : "",
                isCorrectOption ? styles.isCorrect : "",
                isSelected && !isCorrectOption ? styles.isIncorrect : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={option.id}
            >
              <span className={styles.optionId} aria-hidden="true">
                {getOptionLabel(index)}
              </span>
              <span className={styles.reviewOptionContent}>
                <span>
                  <InlineRichText text={option.text} />
                </span>
                {option.hintText && (
                  <span className={styles.reviewOptionHint}>
                    <InlineRichText text={option.hintText} />
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={styles.reviewResult}>
        <strong>{isCorrect ? "Correct" : "Incorrect"}</strong>
        {selectedOptionIds.length === 0
          ? " — no answer selected."
          : ` — you selected ${formatOptionLabels(question, selectedOptionIds)}.`}
      </p>
      <p>
        <strong>Correct answer:</strong>{" "}
        {formatOptionLabels(question, question.correct)}
      </p>
      <p>
        <InlineRichText text={question.explanation} />
      </p>
      <p className={styles.sourceNote}>
        <a href={question.sourceUrl} target="_blank" rel="noreferrer">
          Source: {question.sourceNote}
        </a>
      </p>
      {!isCorrect && (
        <ExplainWithClaude
          prompt={buildExplainPrompt(
            certName,
            question,
            selectedOptionIds,
            domainName,
          )}
        />
      )}
    </article>
  );
}

export function ResultsPage() {
  const { certSlug } = useParams<{ certSlug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const attemptId = new URLSearchParams(location.search).get("attempt");
  const [retryKey, setRetryKey] = useState(0);
  const resource = useAsyncResource(async () => {
    if (!certSlug) {
      throw new Error("A certification slug is required.");
    }

    const content = await loadCertContent(certSlug);
    const attempt = attemptId
      ? getAttempt(certSlug, attemptId)
      : getAttempts(certSlug)[0];

    if (!attempt) {
      throw new Error(
        "No completed practice session was found on this device.",
      );
    }

    let missedQuestionIds: string[] = [];
    let bookmarkedQuestionIds: string[] = [];
    try {
      missedQuestionIds = getMissedQuestionIds(certSlug);
      bookmarkedQuestionIds = getBookmarkedQuestionIds(certSlug);
    } catch {
      // Gracefully degrade with empty review sets if review storage cannot be read
    }

    return {
      ...content,
      attempt,
      missedQuestionIds,
      bookmarkedQuestionIds,
    };
  }, [certSlug, retryKey, attemptId]);

  if (resource.status === "loading") {
    return (
      <section className="page-section">
        <LoadingState message="Loading results..." />
      </section>
    );
  }

  if (resource.status === "error") {
    return (
      <section className="page-section">
        <ErrorState
          error={resource.error}
          onRetry={() => setRetryKey((value) => value + 1)}
        />
      </section>
    );
  }

  const {
    manifest,
    questions,
    attempt,
    missedQuestionIds,
    bookmarkedQuestionIds,
  } = resource.data;
  const domainNames = new Map(
    manifest.domains.map((domain) => [domain.slug, domain.name]),
  );
  const questionById = new Map(
    questions.map((question) => [question.id, question]),
  );
  const reviewQuestions = attempt.questionIds
    .map((questionId) => {
      const question = questionById.get(questionId);
      if (!question) return undefined;
      const order = attempt.optionOrders?.[questionId];
      return order ? applyOptionOrder(question, order) : question;
    })
    .filter((question): question is Question => question !== undefined);
  const missingQuestionCount =
    attempt.questionIds.length - reviewQuestions.length;
  const availableExactCount = reviewQuestions.length;

  const reviewContext = { missedQuestionIds, bookmarkedQuestionIds };
  const unusedQuestions = getUnusedQuizQuestions(
    questions,
    attempt,
    reviewContext,
  );
  const unusedCount = unusedQuestions.length;
  const failedQuestions = getFailedQuizQuestions(questions, attempt);
  const failedCount = failedQuestions.length;
  const failedRetakeLabel = `Retake failed ${failedCount} question${failedCount === 1 ? "" : "s"}`;
  const failedRetakeDisabledHint = "0 questions failed in this quiz.";
  const failedRetakeHint =
    failedCount === 0
      ? failedRetakeDisabledHint
      : `Only the ${failedCount} question${failedCount === 1 ? "" : "s"} answered incorrectly or skipped in this quiz.`;

  const missedQuestions = reviewQuestions
    .filter(
      (question) => !scoreAnswer(question, attempt.answers[question.id] ?? []),
    )
    .map((question) => ({
      question,
      selectedOptionIds: attempt.answers[question.id] ?? [],
      domainName: domainNames.get(question.domain),
    }));
  const claudeExportText = buildMissedQuestionsExport(
    manifest.name,
    missedQuestions,
    reviewQuestions.length,
  );

  const effectiveLimitMinutes = effectiveTimeLimitMinutes(
    manifest.examDurationMinutes,
    attempt.config.timeLimitMode,
  );
  const completedMs = new Date(attempt.completedAt).getTime();
  const attemptTimerState = getSessionTimerState(
    getElapsedSeconds(attempt.startedAt, completedMs),
    effectiveLimitMinutes,
  );
  const overtimeSuffix =
    attemptTimerState.isTimeExpired && attemptTimerState.overtimeSeconds > 0
      ? ` (+${formatDurationSeconds(attemptTimerState.overtimeSeconds)} overtime)`
      : "";

  function handleRetake(mode: RetakeMode): void {
    const navigationState: RetakeNavigationState = {
      retake: {
        mode,
        attemptId: attempt.id,
        attempt,
        reviewContext,
      },
    };
    void navigate(`/quiz/${manifest.cert}`, {
      state: navigationState,
    });
  }

  return (
    <section className="page-section">
      <div className="hero compact-hero">
        <p className="eyebrow">{manifest.name}</p>
        <h1>Session complete.</h1>
        <p className="hero-copy">
          {attempt.correctAnswers} of {attempt.totalQuestions} questions
          correct. Review every answer and its public source below.
        </p>
      </div>

      {manifest.status === "draft" && <DraftNotice />}

      <article className={styles.resultsCard}>
        <dl className={styles.resultsGrid}>
          <div>
            <dt className={styles.resultsLabel}>Score</dt>
            <dd className={styles.resultsValue}>{attempt.scorePercentage}%</dd>
            <dd className={styles.resultsDetail}>
              {attempt.correctAnswers} correct
            </dd>
          </div>
          <div>
            <dt className={styles.resultsLabel}>Questions answered</dt>
            <dd className={styles.resultsValue}>
              {attempt.answeredQuestions}/{attempt.totalQuestions}
            </dd>
            <dd className={styles.resultsDetail}>
              {attempt.totalQuestions - attempt.answeredQuestions} skipped
            </dd>
          </div>
          <div>
            <dt className={styles.resultsLabel}>Time used</dt>
            <dd className={styles.resultsValue}>
              {formatUsedTime(attempt.startedAt, attempt.completedAt)}
            </dd>
            <dd className={styles.resultsDetail}>
              {attempt.config.timeLimitMode === "none"
                ? "No time limit"
                : effectiveLimitMinutes !== undefined
                  ? attempt.config.timeLimitMode === "tight"
                    ? `of ${effectiveLimitMinutes} min tight limit${overtimeSuffix}`
                    : `of ${effectiveLimitMinutes} min limit${overtimeSuffix}`
                  : "Total elapsed time"}
            </dd>
          </div>
          <div>
            <dt className={styles.resultsLabel}>Answer reveal</dt>
            <dd className={styles.resultsValue}>
              {attempt.config.revealMode === "immediate"
                ? "Immediate"
                : "At the end"}
            </dd>
            <dd className={styles.resultsDetail}>
              {attempt.config.mode === "weighted"
                ? "Blueprint weighted"
                : `${attempt.config.mode} selection`}
            </dd>
          </div>
        </dl>

        <section
          className={styles.domainBreakdown}
          aria-labelledby="domain-heading"
        >
          <h2 id="domain-heading">Domain breakdown</h2>
          <div className={styles.domainTableWrapper}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Domain</th>
                  <th scope="col">Score</th>
                  <th scope="col">Correct</th>
                </tr>
              </thead>
              <tbody>
                {attempt.domainBreakdown.map((domain) => (
                  <tr key={domain.slug}>
                    <th scope="row">{domain.name}</th>
                    <td>{domain.scorePercentage}%</td>
                    <td>
                      {domain.correctAnswers}/{domain.totalQuestions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {missingQuestionCount > 0 && (
          <p className={styles.storageNote} role="status">
            {missingQuestionCount} question
            {missingQuestionCount === 1 ? "" : "s"} from this attempt is no
            longer in the current question bank.
          </p>
        )}
      </article>

      <section
        className={styles.retakeSection}
        aria-labelledby="retake-heading"
      >
        <h2 id="retake-heading" className={styles.retakeTitle}>
          Retake quiz
        </h2>
        <div className={styles.retakeGrid}>
          <div className={styles.retakeItem}>
            <button
              type="button"
              className="button button-primary"
              disabled={availableExactCount === 0}
              onClick={() => handleRetake("exact")}
            >
              Retake this exact quiz
            </button>
            <p className={styles.retakeHint}>
              {availableExactCount === 0
                ? "Questions from this attempt are no longer in the question bank."
                : `Same ${availableExactCount} question${availableExactCount === 1 ? "" : "s"} in original order.`}
            </p>
          </div>

          <div className={styles.retakeItem}>
            <button
              type="button"
              className="button button-secondary"
              disabled={failedCount === 0}
              onClick={() => handleRetake("failed")}
            >
              {failedRetakeLabel}
            </button>
            <p className={styles.retakeHint}>{failedRetakeHint}</p>
          </div>

          <div className={styles.retakeItem}>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => handleRetake("random")}
            >
              Retake with random questions
            </button>
            <p className={styles.retakeHint}>
              New randomized selection with the same settings.
            </p>
          </div>

          <div className={styles.retakeItem}>
            <button
              type="button"
              className="button button-secondary"
              disabled={unusedCount === 0}
              onClick={() => handleRetake("other")}
            >
              Retake with other questions
            </button>
            <p className={styles.retakeHint}>
              {unusedCount === 0
                ? "0 questions not used in this quiz."
                : `${unusedCount} question${unusedCount === 1 ? "" : "s"} not used in this quiz.`}
            </p>
          </div>
        </div>
      </section>

      <ClaudeExport
        exportText={claudeExportText}
        missedCount={missedQuestions.length}
        fileName={`${manifest.cert}-missed-${attempt.completedAt.slice(0, 10)}.md`}
      />

      <div className={`page-heading ${styles.reviewHeading}`}>
        <div>
          <p className="eyebrow">Answer review</p>
          <h2>Explanations and sources</h2>
        </div>
        <Link className="text-link" to={`/quiz/${manifest.cert}`}>
          New practice setup
        </Link>
      </div>

      <div className={styles.reviewList}>
        {reviewQuestions.map((question) => (
          <QuestionReview
            key={question.id}
            question={question}
            selectedOptionIds={attempt.answers[question.id] ?? []}
            domainName={domainNames.get(question.domain) ?? question.domain}
            certName={manifest.name}
          />
        ))}
      </div>

      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          disabled={availableExactCount === 0}
          onClick={() => handleRetake("exact")}
          title={
            availableExactCount === 0
              ? "Questions from this attempt are no longer in the question bank."
              : undefined
          }
        >
          Retake this exact quiz
        </button>
        <button
          type="button"
          className="button button-secondary"
          disabled={failedCount === 0}
          onClick={() => handleRetake("failed")}
          title={failedCount === 0 ? failedRetakeDisabledHint : undefined}
        >
          {failedRetakeLabel}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => handleRetake("random")}
        >
          Retake with random questions
        </button>
        <button
          type="button"
          className="button button-secondary"
          disabled={unusedCount === 0}
          onClick={() => handleRetake("other")}
          title={
            unusedCount === 0
              ? "0 questions not used in this quiz"
              : `${unusedCount} question${unusedCount === 1 ? "" : "s"} not used in this quiz`
          }
        >
          Retake with other questions
        </button>
        <Link className="button button-secondary" to={`/quiz/${manifest.cert}`}>
          New practice setup
        </Link>
        <Link className="button button-secondary" to="/">
          Choose another certification
        </Link>
      </div>
    </section>
  );
}
