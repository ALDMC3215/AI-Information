'use client';

import { useEffect, useState } from 'react';
import {
  computeCourseRecommendation,
  createDefaultState,
  loadAcademyProgress,
  PROGRESS_EVENT,
  type CompactLessonRef,
} from '../../utils/academy-progress';
import { toFaDigits } from '../../utils/paths';

interface HomeHeroCtaProps {
  orderedLessons: CompactLessonRef[];
  baseUrl: string;
  firstLessonHref: string;
  finalOverviewHref: string;
}

export default function HomeHeroCta({
  orderedLessons,
  baseUrl,
  firstLessonHref,
  finalOverviewHref,
}: HomeHeroCtaProps) {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [rec, setRec] = useState(() =>
    computeCourseRecommendation(orderedLessons, createDefaultState())
  );

  useEffect(() => {
    const sync = () => {
      setRec(computeCourseRecommendation(orderedLessons, loadAcademyProgress()));
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [orderedLessons]);

  const targetHref = rec.isAllComplete
    ? finalOverviewHref
    : rec.hasProgress
      ? `${cleanBase}learn/${rec.targetLesson.chapterSlug}/${rec.targetLesson.lessonId}/`
      : firstLessonHref;

  return (
    <div style={{ display: 'grid', gap: '16px', marginTop: '28px', justifyItems: 'start' }}>
      {rec.hasProgress && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-functional)',
            boxShadow: 'var(--shadow-hairline)',
          }}
          role="status"
          aria-live="polite"
        >
          <span className="status-pill status-pill--success">
            {toFaDigits(rec.completedCount)} از {toFaDigits(rec.totalCount)} درس تکمیل‌شده
          </span>
          <span className="meta-text">
            پیشرفت واقعی دوره: <strong className="num-fa">{toFaDigits(rec.percent)}٪</strong>
          </span>
          <div
            style={{
              width: '120px',
              height: '6px',
              borderRadius: '99px',
              background: 'var(--bg-subtle)',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            <div
              style={{
                width: `${rec.percent}%`,
                height: '100%',
                background: 'var(--accent-forest)',
                transition: 'width 260ms ease',
              }}
            />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
        <a
          href={targetHref}
          className="btn btn-primary btn-hero-cta"
          data-academy-primary-cta
        >
          <span>
            {rec.isAllComplete
              ? 'مشاهده خلاصه و گام بعدی دوره'
              : rec.hasProgress
                ? `ادامه یادگیری: درس ${rec.targetLesson.number} · ${rec.targetLesson.title}`
                : 'شروع یادگیری (درس ۰.۱)'}
          </span>
          <span aria-hidden="true">←</span>
        </a>

        <a href="#course-roadmap" className="btn-text-link">
          <span>مرور نقشه ۵ ماژول</span>
        </a>
      </div>
    </div>
  );
}
