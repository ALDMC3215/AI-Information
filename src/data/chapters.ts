import type { ChapterData } from './types';
import { PART_1_CHAPTERS } from '../content/chapters/part1-foundations';
import { PART_2_CHAPTERS } from '../content/chapters/part2-tools-prompts';
import { PART_3_CHAPTERS } from '../content/chapters/part3-git-deploy';
import { PART_4_CHAPTERS } from '../content/chapters/part4-data-agents';
import { PART_5_CHAPTERS } from '../content/chapters/part5-workflow-qa';

export const CHAPTERS: ChapterData[] = [
  ...PART_1_CHAPTERS,
  ...PART_2_CHAPTERS,
  ...PART_3_CHAPTERS,
  ...PART_4_CHAPTERS,
  ...PART_5_CHAPTERS,
].sort((a, b) => a.number - b.number);

export function getChapterBySlug(slug: string): ChapterData | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}

export function getAdjacentChapters(number: number): {
  prev: ChapterData | null;
  next: ChapterData | null;
} {
  const idx = CHAPTERS.findIndex((c) => c.number === number);
  return {
    prev: idx > 0 ? CHAPTERS[idx - 1] : null,
    next: idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null,
  };
}
