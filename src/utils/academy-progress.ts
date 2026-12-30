export type LessonStatus = 'not_started' | 'in_progress' | 'ready_for_assessment' | 'completed';

export interface LessonProgressEntry {
  status: LessonStatus;
  quizPassed: boolean;
  answeredCount: number;
  correctCount: number;
  updatedAt: number;
}

export interface AcademyProgressState {
  version: 2;
  lessons: Record<string, LessonProgressEntry>;
  lastActiveLessonKey: string | null;
}

export const ACADEMY_STORAGE_KEY = 'ai-info-academy-v2';
export const PROGRESS_EVENT = 'ai-academy-progress-changed';

const STATUS_META: Record<LessonStatus, { label: string; pillClass: string }> = {
  not_started: { label: 'شروع‌نشده', pillClass: 'status-pill status-pill--neutral' },
  in_progress: { label: 'در حال مطالعه', pillClass: 'status-pill status-pill--info' },
  ready_for_assessment: { label: 'آماده ارزیابی', pillClass: 'status-pill status-pill--warn' },
  completed: { label: 'تکمیل‌شده', pillClass: 'status-pill status-pill--success' },
};

export function getStatusMeta(status: LessonStatus): { label: string; pillClass: string } {
  return STATUS_META[status] ?? STATUS_META.not_started;
}

export function createDefaultState(): AcademyProgressState {
  return {
    version: 2,
    lessons: {},
    lastActiveLessonKey: null,
  };
}

export function loadAcademyProgress(): AcademyProgressState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(ACADEMY_STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (parsed && parsed.version === 2 && parsed.lessons && typeof parsed.lessons === 'object') {
      return {
        version: 2,
        lessons: parsed.lessons,
        lastActiveLessonKey: typeof parsed.lastActiveLessonKey === 'string' ? parsed.lastActiveLessonKey : null,
      };
    }
  } catch {}
  return createDefaultState();
}

export function saveAcademyProgress(state: AcademyProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACADEMY_STORAGE_KEY, JSON.stringify(state));
  } catch {}
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: state }));
}

export function getLessonStatus(state: AcademyProgressState, lessonKey: string): LessonStatus {
  return state.lessons[lessonKey]?.status ?? 'not_started';
}

export function markLessonVisited(lessonKey: string): AcademyProgressState {
  const state = loadAcademyProgress();
  const prev = state.lessons[lessonKey];
  if (!prev || prev.status === 'not_started') {
    state.lessons[lessonKey] = {
      status: 'in_progress',
      quizPassed: prev?.quizPassed ?? false,
      answeredCount: prev?.answeredCount ?? 0,
      correctCount: prev?.correctCount ?? 0,
      updatedAt: Date.now(),
    };
  }
  state.lastActiveLessonKey = lessonKey;
  saveAcademyProgress(state);
  return state;
}

export function markLessonReadyForAssessment(lessonKey: string): AcademyProgressState {
  const state = loadAcademyProgress();
  const prev = state.lessons[lessonKey];
  if (prev?.status === 'completed') return state;
  state.lessons[lessonKey] = {
    status: 'ready_for_assessment',
    quizPassed: prev?.quizPassed ?? false,
    answeredCount: prev?.answeredCount ?? 0,
    correctCount: prev?.correctCount ?? 0,
    updatedAt: Date.now(),
  };
  state.lastActiveLessonKey = lessonKey;
  saveAcademyProgress(state);
  return state;
}

export function completeLessonAssessment(
  lessonKey: string,
  totalQuestions: number,
  correctCount: number
): AcademyProgressState {
  const state = loadAcademyProgress();
  state.lessons[lessonKey] = {
    status: 'completed',
    quizPassed: true,
    answeredCount: totalQuestions,
    correctCount,
    updatedAt: Date.now(),
  };
  state.lastActiveLessonKey = lessonKey;
  saveAcademyProgress(state);
  return state;
}

export function resetLessonAssessment(lessonKey: string): AcademyProgressState {
  const state = loadAcademyProgress();
  state.lessons[lessonKey] = {
    status: 'ready_for_assessment',
    quizPassed: false,
    answeredCount: 0,
    correctCount: 0,
    updatedAt: Date.now(),
  };
  saveAcademyProgress(state);
  return state;
}

export interface CompactLessonRef {
  key: string;
  chapterSlug: string;
  lessonId: string;
  partId: string;
  number: string;
  title: string;
  chapterTitle: string;
}

export interface CourseRecommendation {
  hasProgress: boolean;
  completedCount: number;
  totalCount: number;
  percent: number;
  frontierIndex: number;
  targetLesson: CompactLessonRef;
  isAllComplete: boolean;
}

export function computeCourseRecommendation(
  orderedLessons: CompactLessonRef[],
  state: AcademyProgressState
): CourseRecommendation {
  const totalCount = orderedLessons.length;
  let completedCount = 0;
  let firstIncompleteIdx = -1;

  orderedLessons.forEach((item, idx) => {
    const st = getLessonStatus(state, item.key);
    if (st === 'completed') {
      completedCount += 1;
    } else if (firstIncompleteIdx === -1) {
      firstIncompleteIdx = idx;
    }
  });

  const hasAnyStarted = Object.values(state.lessons).some((entry) => entry.status !== 'not_started');
  const isAllComplete = totalCount > 0 && completedCount === totalCount;
  const frontierIndex = firstIncompleteIdx === -1 ? Math.max(0, totalCount - 1) : firstIncompleteIdx;

  let targetIdx = frontierIndex;
  if (state.lastActiveLessonKey) {
    const lastIdx = orderedLessons.findIndex((item) => item.key === state.lastActiveLessonKey);
    if (lastIdx !== -1 && getLessonStatus(state, orderedLessons[lastIdx].key) !== 'completed') {
      targetIdx = lastIdx;
    }
  }

  return {
    hasProgress: hasAnyStarted || completedCount > 0,
    completedCount,
    totalCount,
    percent: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    frontierIndex,
    targetLesson: orderedLessons[targetIdx] ?? orderedLessons[0],
    isAllComplete,
  };
}
