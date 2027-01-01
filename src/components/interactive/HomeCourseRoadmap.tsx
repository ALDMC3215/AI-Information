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

        const ord = `۰${toFaDigits(mIdx + 1)}`;

        return (
          <SpotlightCard
            key={mod.partId}
            theme={containsTarget ? 'dark' : 'auto'}
            spotlightColor={containsTarget ? '#FFDC5A' : undefined}
            lift={true}
            spotlightSize={280}
            intensity={containsTarget ? 0.22 : 0.14}
            borderGlow={containsTarget ? 0.9 : 0.65}
            className={`roadmap-module-card ${containsTarget ? 'is-active-module' : ''}`}
            style={{
              borderRadius: '22px',
              background: containsTarget
                ? 'linear-gradient(145deg, #171748, #39308E 73%, #7039AE)'
                : undefined,
              border: containsTarget ? '0' : undefined,
            }}
          >
            <div className="roadmap-module-head">
              <div className="roadmap-module-title-wrap">
                <span
                  className="roadmap-step-index"
                  data-done={isCompleted ? 'true' : undefined}
                >
                  {isCompleted ? '✓' : ord}
                </span>
                <div>
                  <span
                    className="meta-text"
                    style={{
                      fontWeight: 700,
                      color: containsTarget
                        ? 'var(--brand-gold)'
                        : isCompleted
                          ? 'var(--status-success)'
                          : 'var(--brand-violet)',
                    }}
                  >
                    ماژول {mod.numberFa} · {toFaDigits(mod.chapters.length)} فصل · {toFaDigits(modTotal)} درس
                  </span>
                  <h3 style={{ marginTop: '3px', fontSize: '1.25rem' }}>{mod.title}</h3>
                </div>
              </div>

              <div className="roadmap-module-status">
                <span
                  className={`status-pill ${
                    containsTarget
                      ? 'status-pill--warn'
                      : isCompleted
                        ? 'status-pill--success'
                        : 'status-pill--info'
                  }`}
                  style={
                    containsTarget
                      ? { background: 'rgba(255, 220, 90, 0.2)', color: '#FFDC5A' }
                      : undefined
                  }
                >
                  {isCompleted
                    ? 'تکمیل‌شده'
                    : containsTarget
                      ? modDone > 0
                        ? 'در حال یادگیری'
                        : 'گام پیشنهادی الان'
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

              <div className="roadmap-module-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <a href={mod.moduleHref} className="btn btn-sm">
                  <span>مرور دستاوردها</span>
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
