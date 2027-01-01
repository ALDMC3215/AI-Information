'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type { QuizQuestion } from '../../data/types';
import { toFaDigits } from '../../utils/paths';
import {
  completeLessonAssessment,
  loadAcademyProgress,
  markLessonVisited,
  PROGRESS_EVENT,
  resetLessonAssessment,
  type LessonStatus,
} from '../../utils/academy-progress';
import StatusMark from '../reactbits/StatusMark';
import InlineRichText from './InlineRichText';
import './LessonQuiz.css';

interface NextLessonTarget {
  href: string;
  number: string;
  title: string;
  chapterTitle: string;
}

interface ModuleFinishTarget {
  summaryHref: string;
  moduleNumberFa: string;
  moduleTitle: string;
  nextModuleHref?: string;
  nextModuleTitle?: string;
}

interface LessonQuizProps {
  lessonKey: string;
  lessonNumber: string;
  lessonTitle: string;
  questions: QuizQuestion[];
  nextLesson: NextLessonTarget | null;
  moduleFinish: ModuleFinishTarget | null;
  completionFallbackHref: string;
}

const OPTION_LETTERS = ['الف', 'ب', 'ج', 'د'];

export default function LessonQuiz({
  lessonKey,
  lessonNumber,
  lessonTitle,
  questions,
  nextLesson,
  moduleFinish,
  completionFallbackHref,
}: LessonQuizProps) {
  const [selections, setSelections] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState(false);
  const [status, setStatus] = useState<LessonStatus>('in_progress');

  useEffect(() => {
    const visited = markLessonVisited(lessonKey);
    const entry = visited.lessons[lessonKey];
    if (entry?.status === 'completed') {
      const prefilled: Record<number, number> = {};
      questions.forEach((q, idx) => {
        prefilled[idx] = q.answerIndex;
      });
      setSelections(prefilled);
      setCompleted(true);
      setStatus('completed');
    } else {
      setStatus(entry?.status ?? 'in_progress');
    }

    const onSync = () => {
      const fresh = loadAcademyProgress().lessons[lessonKey];
      if (fresh) setStatus(fresh.status);
    };
    window.addEventListener(PROGRESS_EVENT, onSync);
    return () => window.removeEventListener(PROGRESS_EVENT, onSync);
  }, [lessonKey, questions]);

  const correctSolvedCount = questions.reduce(
    (sum, q, qi) => sum + (selections[qi] === q.answerIndex ? 1 : 0),
    0
  );

  const handleChoose = (qIndex: number, optIndex: number) => {
    const next = { ...selections, [qIndex]: optIndex };
    setSelections(next);

    const allCorrect = questions.every((q, idx) => next[idx] === q.answerIndex);
    if (allCorrect && !completed) {
      setCompleted(true);
      setStatus('completed');
      completeLessonAssessment(lessonKey, questions.length, questions.length);
    }
  };

  const handleReset = () => {
    setSelections({});
    setCompleted(false);
    setStatus('ready_for_assessment');
    resetLessonAssessment(lessonKey);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="lesson-quiz-wrap" id="lesson-assessment" aria-labelledby="lesson-quiz-title">
        <div className="lesson-quiz-head">
          <div>
            <span className="meta-text" style={{ fontWeight: 700, color: 'var(--brand-violet)', display: 'block' }}>
              چک کوتاه یادگیری · درس {lessonNumber}
            </span>
            <h2 id="lesson-quiz-title" style={{ marginTop: '4px', fontSize: '1.3rem' }}>
              مرور درک درس «<InlineRichText text={lessonTitle} />»
            </h2>
            <p className="meta-text" style={{ marginTop: '4px' }}>
              به این {toFaDigits(questions.length)} پرسش کوتاه جواب بدهید تا این درس به‌عنوان «تکمیل‌شده» ثبت شود و گام بعدی پیشنهاد شود.
            </p>
          </div>

          <StatusMark
            status={completed ? 'done' : correctSolvedCount > 0 ? 'running' : 'pending'}
            progress={questions.length > 0 ? correctSolvedCount / questions.length : 0}
            label={
              completed
                ? 'درس کامل شد'
                : `${toFaDigits(correctSolvedCount)} از ${toFaDigits(questions.length)} تایید شده`
            }
            size={20}
            doneColor="var(--status-success)"
            color="var(--brand-violet)"
            strike={false}
            statusLabels={{
              pending: 'آماده ارزیابی',
              running: 'در حال پاسخ',
              done: 'تکمیل‌شده',
              failed: 'نیازمند بازبینی',
              cancelled: 'بازنشانی‌شده',
            }}
          />
        </div>

        <div style={{ display: 'grid', gap: '16px' }}>
          {questions.map((q, qi) => {
            const chosen = selections[qi];
            const hasChoice = chosen !== undefined;
            const isCorrect = hasChoice && chosen === q.answerIndex;
            const reason =
              hasChoice && q.optionFeedback && q.optionFeedback[chosen]
                ? q.optionFeedback[chosen]
                : q.explanation;

            return (
              <div key={qi} className="lesson-quiz-card">
                <p style={{ fontWeight: 700, color: 'var(--ink-primary)', margin: 0 }}>
                  پرسش {toFaDigits(qi + 1)}: <InlineRichText text={q.question} />
                </p>

                <div className="lesson-quiz-options" role="radiogroup" aria-label={`گزینه‌های پرسش ${qi + 1}`}>
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const optState = !isPicked
                      ? undefined
                      : oi === q.answerIndex
                        ? 'correct'
                        : 'wrong';

                    return (
                      <button
                        key={oi}
                        type="button"
                        role="radio"
                        aria-checked={isPicked}
                        className="lesson-quiz-opt"
                        data-state={optState}
                        onClick={() => handleChoose(qi, oi)}
                      >
                        <span className="lesson-quiz-marker" aria-hidden="true">
                          {isPicked && oi === q.answerIndex
                            ? '✓'
                            : isPicked && oi !== q.answerIndex
                              ? '✕'
                              : OPTION_LETTERS[oi] ?? toFaDigits(oi + 1)}
                        </span>
                        <span>
                          <InlineRichText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {hasChoice && (
                    <motion.div
                      key={`${qi}-${chosen}`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                      className={`lesson-quiz-feedback ${
                        isCorrect ? 'lesson-quiz-feedback--ok' : 'lesson-quiz-feedback--retry'
                      }`}
                      role="status"
                      aria-live="polite"
                    >
                      <strong>{isCorrect ? 'کاملاً درست است: ' : 'نکته اصلاحی — چرا این گزینه دقیق نیست: '}</strong>
                      <InlineRichText text={reason} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <AnimatePresence initial={false}>
          {completed && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="lesson-complete-banner"
              role="region"
              aria-live="polite"
              aria-label="پیشنهاد درس بعدی"
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', alignItems: 'center' }}>
                <div>
                  <span className="status-pill status-pill--success">تکمیل درس {lessonNumber} ثبت شد</span>
                  <h3 style={{ marginTop: '8px' }}>
                    {moduleFinish
                      ? `ماژول ${moduleFinish.moduleNumberFa} (${moduleFinish.moduleTitle}) به پایان رسید`
                      : nextLesson
                        ? `گام پیشنهادی بعدی: درس ${nextLesson.number}`
                        : 'تبریک! آخرین درس آکادمی را به پایان رساندید'}
                  </h3>
                  <p className="meta-text" style={{ marginTop: '4px' }}>
                    <InlineRichText
                      text={
                        moduleFinish
                          ? 'مهارت‌های این ماژول را یکجا مرور کنید یا مستقیماً وارد ماژول بعدی شوید.'
                          : nextLesson
                            ? `${nextLesson.title} (در ${nextLesson.chapterTitle})`
                            : 'می‌توانید به جمع‌بندی نهایی دوره یا مرور مدیریتی و کتابخانه ۹۴ منبع بروید.'
                      }
                    />
                  </p>
                </div>
              </div>

              <div className="lesson-complete-actions">
                {moduleFinish ? (
                  <>
                    <a href={moduleFinish.summaryHref} className="btn btn-primary">
                      <span>مرور دستاوردهای ماژول {moduleFinish.moduleNumberFa}</span>
                      <span aria-hidden="true">←</span>
                    </a>
                    {moduleFinish.nextModuleHref && nextLesson && (
                      <a href={nextLesson.href} className="btn btn-soft">
                        <span>ادامه مستقیم به درس {nextLesson.number}: <InlineRichText text={nextLesson.title} /></span>
                      </a>
                    )}
                  </>
                ) : nextLesson ? (
                  <a href={nextLesson.href} className="btn btn-primary" data-next-lesson-cta>
                    <span>بریم به درس بعدی: {nextLesson.number} · <InlineRichText text={nextLesson.title} /></span>
                    <span aria-hidden="true">←</span>
                  </a>
                ) : (
                  <a href={completionFallbackHref} className="btn btn-primary">
                    <span>مشاهده خلاصه و گام‌های بعدی دوره</span>
                    <span aria-hidden="true">←</span>
                  </a>
                )}

                <button type="button" className="btn btn-sm" onClick={handleReset} style={{ marginInlineStart: 'auto' }}>
                  مرور دوباره پرسش‌ها
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!completed && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span className="meta-text">
              وضعیت فعلی درس: <strong>{status === 'ready_for_assessment' ? 'آماده ارزیابی' : 'در حال مطالعه'}</strong>
            </span>
            {nextLesson && (
              <a href={nextLesson.href} className="lesson-quiz-skip">
                <span>پرش آزاد به درس {nextLesson.number} بدون تکمیل ارزیابی</span>
                <span aria-hidden="true">←</span>
              </a>
            )}
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
