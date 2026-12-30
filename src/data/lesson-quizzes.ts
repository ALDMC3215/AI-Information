import type { QuizQuestion } from './types';
import { LESSON_QUIZZES_PART_1 } from './lesson-quizzes-part1';
import { LESSON_QUIZZES_PART_2 } from './lesson-quizzes-part2';

export const LESSON_QUIZZES: Record<string, QuizQuestion[]> = {
  ...LESSON_QUIZZES_PART_1,
  ...LESSON_QUIZZES_PART_2,
};

export function getLessonQuiz(lessonId: string): QuizQuestion[] {
  return LESSON_QUIZZES[lessonId] ?? [];
}
