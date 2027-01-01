'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  computeCourseRecommendation,
  createDefaultState,
  getLessonStatus,
  loadAcademyProgress,
  PROGRESS_EVENT,
  type AcademyProgressState,
  type CompactLessonRef,
} from '../../utils/academy-progress';
import { toFaDigits } from '../../utils/paths';

export interface RoadmapModuleItem {
  partId: string;
  numberFa: string;
  title: string;
  tagline: string;
  moduleHref: string;
  chapters: Array<{
    numberFa: string;
    title: string;
    slug: string;
    href: string;
    lessonKeys: string[];
  }>;
  lessons: CompactLessonRef[];
}

interface HomeCourseRoadmapProps {
  modules: RoadmapModuleItem[];
  allOrderedLessons: CompactLessonRef[];
  baseUrl: string;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HomeCourseRoadmap({
  modules,
  allOrderedLessons,
  baseUrl,
}: HomeCourseRoadmapProps) {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [state, setState] = useState<AcademyProgressState>(() => createDefaultState());
  const [openParts, setOpenParts] = useState<Record<string, boolean>>(() => {
    const firstId = modules[0]?.partId;
    return firstId ? { [firstId]: true } : {};
  });

  useEffect(() => {
    const sync = () => {
      const fresh = loadAcademyProgress();
      setState(fresh);
      const rec = computeCourseRecommendation(allOrderedLessons, fresh);
      setOpenParts((prev) => ({
        ...prev,
        [rec.targetLesson.partId]: true,
      }));
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [allOrderedLessons]);

  const rec = computeCourseRecommendation(allOrderedLessons, state);

  const togglePart = (partId: string) => {
    setOpenParts((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="roadmap-timeline">
        {modules.map((mod, mIdx) => {
          const modDone = mod.lessons.filter((l) => getLessonStatus(state, l.key) === 'completed').length;
          const modTotal = mod.lessons.length;
          const modPct = modTotal > 0 ? Math.round((modDone / modTotal) * 100) : 0;
          const isCompleted = modTotal > 0 && modDone === modTotal;
          const containsTarget = mod.partId === rec.targetLesson.partId && !rec.isAllComplete;
          const firstIncomplete =
            mod.lessons.find((l) => getLessonStatus(state, l.key) !== 'completed') ?? mod.lessons[0];
          const entryHref = firstIncomplete
            ? `${cleanBase}learn/${firstIncomplete.chapterSlug}/${firstIncomplete.lessonId}/`
            : mod.moduleHref;

          const isExpanded = Boolean(openParts[mod.partId]);
          const ord = `۰${toFaDigits(mIdx + 1)}`;
          const panelId = `roadmap-panel-${mod.partId}`;

          return (
            <div
              key={mod.partId}
              className={`roadmap-step-row ${containsTarget ? 'is-active-module' : ''} ${isExpanded ? 'is-expanded' : ''}`}
            >
              <div className="roadmap-rail-col" aria-hidden="true">
                <span
                  className="roadmap-step-node"
                  data-done={isCompleted ? 'true' : undefined}
                  data-active={containsTarget ? 'true' : undefined}
                >
                  {isCompleted ? '✓' : ord}
                </span>
                {mIdx < modules.length - 1 && <span className="roadmap-rail-line" />}
              </div>

              <div className="roadmap-card">
                <button
                  type="button"
                  className="roadmap-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => togglePart(mod.partId)}
                >
                  <div className="roadmap-trigger-main">
                    <span className="roadmap-kicker num-fa">
                      ماژول {mod.numberFa} · {toFaDigits(mod.chapters.length)} فصل · {toFaDigits(modTotal)} درس
                    </span>
                    <h3 className="roadmap-title">{mod.title}</h3>
                  </div>

                  <div className="roadmap-trigger-side">
                    <span
                      className={`status-pill ${
                        containsTarget
                          ? 'status-pill--warm-active'
                          : isCompleted
                            ? 'status-pill--success'
                            : 'status-pill--neutral'
                      }`}
                    >
                      {isCompleted
                        ? 'تکمیل‌شده'
                        : containsTarget
                          ? modDone > 0
                            ? 'در حال یادگیری'
                            : 'مسیر پیشنهادی'
                          : `${toFaDigits(modDone)}/${toFaDigits(modTotal)}`}
                    </span>
                    <span className="roadmap-chevron" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="roadmap-panel-body">
                        <p className="roadmap-tagline">{mod.tagline}</p>

                        <ul className="roadmap-chapter-list" aria-label={`فصل‌های ماژول ${mod.numberFa}`}>
                          {mod.chapters.map((ch) => {
                            const chDone = ch.lessonKeys.filter((k) => getLessonStatus(state, k) === 'completed').length;
                            const chAllDone = chDone === ch.lessonKeys.length && ch.lessonKeys.length > 0;
                            return (
                              <li key={ch.slug}>
                                <a href={ch.href} className={`roadmap-chapter-row ${chAllDone ? 'is-done' : ''}`}>
                                  <span className="roadmap-chap-num num-fa">فصل {ch.numberFa}</span>
                                  <span className="roadmap-chap-title">{ch.title}</span>
                                  <span className="roadmap-chap-count num-fa">
                                    {chDone > 0 ? `${toFaDigits(chDone)}/${toFaDigits(ch.lessonKeys.length)} درس` : `${toFaDigits(ch.lessonKeys.length)} درس`}
                                  </span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>

                        <div className="roadmap-panel-foot">
                          <div className="roadmap-progress-wrap">
                            <div className="progress-track" style={{ width: '100%' }}>
                              <div className="progress-fill" style={{ width: `${modPct}%` }} />
                            </div>
                            <small className="num-fa">{toFaDigits(modDone)} از {toFaDigits(modTotal)} درس تکمیل‌شده</small>
                          </div>

                          <div className="roadmap-module-actions">
                            <a href={mod.moduleHref} className="btn btn-sm">
                              مرور دستاوردها
                            </a>
                            <a
                              href={entryHref}
                              className={`btn btn-sm ${containsTarget ? 'btn-gold' : 'btn-primary'}`}
                            >
                              <span>
                                {isCompleted
                                  ? 'بازبینی ماژول'
                                  : modDone > 0
                                    ? `ادامه از درس ${firstIncomplete?.number ?? ''}`
                                    : `شروع ماژول ${mod.numberFa}`}
                              </span>
                              <span aria-hidden="true">←</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
