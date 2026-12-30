export type ChapterLevel = 'شروع' | 'کاربردی' | 'پیشرفته اختیاری';

export interface BookPart {
  id: string;
  title: string;
  subtitle: string;
  order: number;
}

export interface OfficialCitation {
  label: string;
  url: string;
  note?: string;
}

export interface LessonBlock {
  id: string;
  number: string;
  title: string;
  question: string;
  situation: string;
  problemSolved: string;
  shortDefinitions?: { term: string; summary: string }[];
  analogyAndTechnical?: {
    analogyTitle: string;
    analogy: string;
    technicalTitle: string;
    technical: string;
  }[];
  diagramId?: string;
  beforeAfter?: {
    beforeLabel: string;
    beforeText: string;
    afterLabel: string;
    afterText: string;
    caption: string;
  };
  demoId?: string;
  codeExample?: {
    title: string;
    lang: string;
    code: string;
    lineNotes: string[];
  };
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  promptSample?: {
    title: string;
    scenario: string;
    prompt: string;
    annotatedParts: { part: string; why: string }[];
  };
  commonMistake: {
    misconception: string;
    reality: string;
    why: string;
  };
  successCriterion: string;
  nextConnection: {
    refs: OfficialCitation[];
    bridgeToNext: string;
  };
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  optionFeedback?: string[];
}

export interface ModuleMeta {
  partId: string;
  numberFa: string;
  shortTitle: string;
  tagline: string;
  outcomeSummary: string;
  skillsGained: string[];
  nextModulePrompt: string;
}

export interface ChapterData {
  number: number;
  numberFa: string;
  slug: string;
  partId: string;
  title: string;
  subtitle: string;
  level: ChapterLevel;
  prerequisite: string;
  readingMinutes: number;
  factoryThread: string;
  executiveSummary: {
    keyIdea: string;
    takeaways: string[];
    managerAction: string;
    skipTodayNote: string;
  };
  lessons: LessonBlock[];
  quiz: QuizQuestion[];
  glossaryTerms: string[];
  citations: OfficialCitation[];
}

export interface ResourceRecord {
  id: string;
  sourceCategory: 'AI' | 'Design > Hub' | 'Motion AI' | '3D websites';
  functionalCategory: string;
  shortTitle: string;
  originalName: string;
  domain: string;
  url: string | null;
  linkStatus: 'public-unverified' | 'sanitized-public' | 'personal-omitted';
  linkStatusLabel: string;
  accessNote: string;
  realUse: string;
  audience: string;
  example: string;
  notes: string;
}

export interface GlossaryEntry {
  id: string;
  termEn: string;
  termFa: string;
  category: string;
  summary: string;
  chapterSlug: string;
  chapterLabel: string;
}
