import { BOOK_PARTS } from './parts';
import { CHAPTERS } from './chapters';
import { MODULES_META } from './modules-meta';
import type { BookPart, ChapterData, LessonBlock, ModuleMeta } from './types';

export interface CourseLessonNode {
  lessonKey: string; // "<chapterSlug>/<lessonSlug>"
  globalIndex: number;
  part: BookPart;
  moduleMeta: ModuleMeta;
  chapter: ChapterData;
  lesson: LessonBlock;
  indexInChapter: number;
  indexInModule: number;
  moduleLessonCount: number;
  isFirstOfModule: boolean;
  isLastOfModule: boolean;
  isLastOfChapter: boolean;
}

export const ALL_COURSE_LESSONS: CourseLessonNode[] = (() => {
  const nodes: CourseLessonNode[] = [];
  let globalIdx = 0;

  for (const part of BOOK_PARTS) {
    const moduleChapters = CHAPTERS.filter((c) => c.partId === part.id);
    const totalInModule = moduleChapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
    let modIdx = 0;

    for (const chapter of moduleChapters) {
      chapter.lessons.forEach((lesson, chIdx) => {
        nodes.push({
          lessonKey: `${chapter.slug}/${lesson.id}`,
          globalIndex: globalIdx,
          part,
          moduleMeta: MODULES_META[part.id],
          chapter,
          lesson,
          indexInChapter: chIdx,
          indexInModule: modIdx,
          moduleLessonCount: totalInModule,
          isFirstOfModule: modIdx === 0,
          isLastOfModule: modIdx === totalInModule - 1,
          isLastOfChapter: chIdx === chapter.lessons.length - 1,
        });
        globalIdx += 1;
        modIdx += 1;
      });
    }
  }
  return nodes;
})();

export function getCourseLessonNode(chapterSlug: string, lessonId: string): CourseLessonNode | undefined {
  return ALL_COURSE_LESSONS.find(
    (node) => node.chapter.slug === chapterSlug && node.lesson.id === lessonId
  );
}

export function getAdjacentCourseLessons(lessonKey: string): {
  prev: CourseLessonNode | null;
  next: CourseLessonNode | null;
} {
  const idx = ALL_COURSE_LESSONS.findIndex((n) => n.lessonKey === lessonKey);
  return {
    prev: idx > 0 ? ALL_COURSE_LESSONS[idx - 1] : null,
    next: idx >= 0 && idx < ALL_COURSE_LESSONS.length - 1 ? ALL_COURSE_LESSONS[idx + 1] : null,
  };
}

export function getModuleOrderedLessons(partId: string): CourseLessonNode[] {
  return ALL_COURSE_LESSONS.filter((n) => n.part.id === partId);
}

export function getNextModulePart(partId: string): BookPart | null {
  const idx = BOOK_PARTS.findIndex((p) => p.id === partId);
  return idx >= 0 && idx < BOOK_PARTS.length - 1 ? BOOK_PARTS[idx + 1] : null;
}
