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
    <div style={{ display: 'grid', justifyItems: 'center', gap: '10px', width: '100%' }}>
      {rec.hasProgress && (
        <div className="hero-progress-glass" role="status" aria-live="polite">
          <span className="hero-progress-pill num-fa">
            {toFaDigits(rec.completedCount)} از {toFaDigits(rec.totalCount)} درس تکمیل‌شده
          </span>
          <span>
            پیشرفت واقعی دوره: <strong className="num-fa" style={{ color: '#FFFFFF' }}>{toFaDigits(rec.percent)}٪</strong>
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
              ? 'مشاهده جمع‌بندی و پروژه‌های بعدی ←'
              : rec.hasProgress
                ? `ادامه از درس ${rec.targetLesson.number}: ${rec.targetLesson.title} ←`
                : 'شروع یادگیری (درس ۰.۱) ←'}
          </span>
        </a>

        <a href="#course-roadmap" className="hero-secondary-link">
          <span>دیدن نقشه ۵ ماژول</span>
        </a>
      </div>
    </div>
  );
}
