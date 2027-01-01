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
    <div style={{ display: 'grid', justifyItems: 'center', gap: '12px', width: '100%' }}>
      {rec.hasProgress && (
        <div className="hero-progress-glass" role="status" aria-live="polite">
          <span className="hero-progress-pill num-fa">
            {toFaDigits(rec.completedCount)} از {toFaDigits(rec.totalCount)} درس ({toFaDigits(rec.percent)}٪)
          </span>
          <span>
            گام فعلی: <strong style={{ color: '#FFFFFF' }}>{rec.targetLesson.title}</strong>
          </span>
        </div>
      )}

      <div className="hero-cta-row">
        <a
          href={targetHref}
          className="btn btn-gold btn-hero-cta"
          data-academy-primary-cta
        >
          <span>
            {rec.isAllComplete
              ? 'مشاهده جمع‌بندی دوره ←'
              : rec.hasProgress
                ? `ادامه از درس ${rec.targetLesson.number} ←`
                : 'شروع یادگیری (درس ۰.۱) ←'}
          </span>
        </a>

        <a href="#course-roadmap" className="hero-secondary-link">
          <span>مشاهده نقشه ۵ ماژول</span>
        </a>
      </div>
    </div>
  );
}
