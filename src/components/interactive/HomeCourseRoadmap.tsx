'use client';

import { useEffect, useState } from 'react';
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
import SpotlightCard from '../reactbits/SpotlightCard';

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

export default function HomeCourseRoadmap({
  modules,
  allOrderedLessons,
  baseUrl,
}: HomeCourseRoadmapProps) {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [state, setState] = useState<AcademyProgressState>(() => createDefaultState());

  useEffect(() => {
    const sync = () => setState(loadAcademyProgress());
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const rec = computeCourseRecommendation(allOrderedLessons, state);

  return (
    <div className="academy-roadmap-list">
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

        return (
          <SpotlightCard
            key={mod.partId}
            theme="auto"
            lift={true}
            spotlightSize={260}
            intensity={containsTarget ? 0.24 : 0.14}
            borderGlow={containsTarget ? 0.9 : 0.65}
            className={`roadmap-module-card ${containsTarget ? 'is-active-module' : ''}`}
            style={{
              borderRadius: '16px',
              padding: '22px',
              border: containsTarget
                ? '1.5px solid var(--accent-forest)'
                : '1px solid var(--border-functional)',
            }}
          >
            <div className="roadmap-module-head">
              <div className="roadmap-module-title-wrap">
                <span className="roadmap-step-index" data-active={containsTarget || isCompleted ? 'true' : undefined}>
                  {isCompleted ? '✓' : toFaDigits(mIdx + 1)}
                </span>
                <div>
                  <span className="meta-text" style={{ fontWeight: 700, color: isCompleted || containsTarget ? 'var(--accent-forest)' : 'var(--ink-muted)' }}>
                    ماژول {mod.numberFa} · {toFaDigits(mod.chapters.length)} فصل · {toFaDigits(modTotal)} درس
                  </span>
                  <h3 style={{ marginTop: '2px', fontSize: '1.22rem' }}>{mod.title}</h3>
                </div>
              </div>

              <div className="roadmap-module-status">
                <span
                  className={`status-pill ${
                    isCompleted
                      ? 'status-pill--success'
                      : containsTarget
                        ? 'status-pill--info'
                        : 'status-pill--neutral'
                  }`}
                >
                  {isCompleted
                    ? 'تکمیل‌شده'
                    : containsTarget
                      ? modDone > 0
                        ? 'در حال یادگیری'
                        : 'پیشنهاد فعلی'
                      : `${toFaDigits(modDone)} از ${toFaDigits(modTotal)} درس`}
                </span>
              </div>
            </div>

            <p style={{ marginTop: '10px', maxWidth: '64ch' }}>{mod.tagline}</p>

            <div className="roadmap-chapters-row">
              {mod.chapters.map((ch) => {
                const chDone = ch.lessonKeys.filter((k) => getLessonStatus(state, k) === 'completed').length;
                const chAllDone = chDone === ch.lessonKeys.length && ch.lessonKeys.length > 0;
                return (
                  <a key={ch.slug} href={ch.href} className={`roadmap-chapter-chip ${chAllDone ? 'is-done' : ''}`}>
                    <span>فصل {ch.numberFa}: {ch.title}</span>
                    <span className="meta-text" style={{ fontSize: '0.78rem' }}>
                      {chDone > 0 ? `${toFaDigits(chDone)}/${toFaDigits(ch.lessonKeys.length)}` : `${toFaDigits(ch.lessonKeys.length)} درس`}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="roadmap-module-foot">
              <div className="roadmap-progress-wrap">
                <div className="progress-track" style={{ width: '100%' }}>
                  <div className="progress-fill" style={{ width: `${modPct}%` }} />
                </div>
                <small>{toFaDigits(modDone)} از {toFaDigits(modTotal)} درس تکمیل‌شده</small>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <a href={mod.moduleHref} className="btn btn-sm">
                  <span>مرور ماژول</span>
                </a>
                <a
                  href={entryHref}
                  className={`btn btn-sm ${containsTarget ? 'btn-primary' : 'btn-soft'}`}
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
          </SpotlightCard>
        );
      })}
    </div>
  );
}
