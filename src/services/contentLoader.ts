import levelsRaw from '@content/syllabus/levels.json';
import kpRaw from '@content/syllabus/knowledge-points.json';
import toolkitRaw from '@content/toolkit/devcpp-errors.json';
import { parseLessonMarkdown } from './markdownParser';
import type {
  KnowledgeBlock,
  KnowledgePoint,
  KnowledgePointsCatalog,
  LessonExercises,
  LessonIndexItem,
  LevelInfo,
  LevelsCatalog,
  MockExam,
  ParsedLesson,
  QuestionBank,
  ToolkitData,
} from '@/types/content';

export const levelsCatalog = levelsRaw as LevelsCatalog;
export const knowledgeCatalog = kpRaw as KnowledgePointsCatalog;
export const toolkitData = toolkitRaw as ToolkitData;

// Lazy-loaded content globs for per-lesson / per-exam code splitting (PRD §10.2)
const lessonMdLoaders = import.meta.glob<string>('/content/**/lesson.md', {
  query: '?raw',
  import: 'default',
});

const exercisesLoaders = import.meta.glob<{ default: LessonExercises }>(
  '/content/**/exercises.json'
);

const mockExamLoaders = import.meta.glob<{ default: MockExam }>(
  '/content/**/mock-exam-*.json'
);

const questionBankLoaders = import.meta.glob<{ default: QuestionBank }>(
  '/content/**/question-bank.json'
);

const lessonCache = new Map<string, ParsedLesson>();
const exercisesCache = new Map<string, LessonExercises>();
const mockExamCache = new Map<string, MockExam>();
const poolCache = new Map<number, QuestionBank>();

export function findLessonMeta(lessonId: string): { levelInfo: LevelInfo; lesson: LessonIndexItem } | null {
  for (const lvl of levelsCatalog.levels) {
    const found = lvl.lessons.find((l) => l.id === lessonId);
    if (found) return { levelInfo: lvl, lesson: found };
  }
  return null;
}

export function getLevelInfo(level: number): LevelInfo | undefined {
  return levelsCatalog.levels.find((l) => l.level === level);
}

export function getKnowledgePointById(kpId: string): KnowledgePoint | undefined {
  return knowledgeCatalog.points.find((p) => p.id === kpId);
}

export function getBlocksByLevel(level: number): KnowledgeBlock[] {
  return knowledgeCatalog.blocks.filter((b) => b.level === level);
}

export function getAllReadyMockExams(): Array<{
  level: number;
  examId: string;
  title: string;
  durationMinutes: number;
  path: string;
}> {
  const list: Array<{
    level: number;
    examId: string;
    title: string;
    durationMinutes: number;
    path: string;
  }> = [];
  for (const lvl of levelsCatalog.levels) {
    for (const m of lvl.mockExams || []) {
      if (m.status === 'ready') {
        list.push({
          level: lvl.level,
          examId: m.examId,
          title: m.title,
          durationMinutes: m.durationMinutes,
          path: m.path,
        });
      }
    }
  }
  return list;
}

export function getLevelsWithQuestionBank(): LevelInfo[] {
  return levelsCatalog.levels.filter((l) => Boolean(l.questionBankPath));
}

export async function loadLessonById(lessonId: string): Promise<ParsedLesson | null> {
  if (lessonCache.has(lessonId)) {
    return lessonCache.get(lessonId)!;
  }
  const meta = findLessonMeta(lessonId);
  if (!meta?.lesson.contentPath) return null;

  const key = `/content/${meta.lesson.contentPath}/lesson.md`;
  const loader = lessonMdLoaders[key];
  if (!loader) return null;

  const raw = await loader();
  const parsed = parseLessonMarkdown(raw);
  lessonCache.set(lessonId, parsed);
  return parsed;
}

export async function loadExercisesByLessonId(lessonId: string): Promise<LessonExercises | null> {
  if (exercisesCache.has(lessonId)) {
    return exercisesCache.get(lessonId)!;
  }
  const meta = findLessonMeta(lessonId);
  if (!meta?.lesson.contentPath) return null;

  const key = `/content/${meta.lesson.contentPath}/exercises.json`;
  const loader = exercisesLoaders[key];
  if (!loader) return null;

  const mod = await loader();
  exercisesCache.set(lessonId, mod.default);
  return mod.default;
}

export async function loadMockExamById(examId: string): Promise<MockExam | null> {
  if (mockExamCache.has(examId)) {
    return mockExamCache.get(examId)!;
  }
  const all = getAllReadyMockExams();
  const ref = all.find((e) => e.examId === examId);
  if (!ref) return null;

  const key = `/content/${ref.path}`;
  const loader = mockExamLoaders[key];
  if (!loader) return null;

  const mod = await loader();
  mockExamCache.set(examId, mod.default);
  return mod.default;
}

/**
 * 加载某级别的完整静态题池（自动合并该级 question-bank.json 与全部固定 mock-exam-*.json 并按 id 去重）
 */
export async function loadLevelQuestionPool(level: number): Promise<QuestionBank | null> {
  if (poolCache.has(level)) {
    return poolCache.get(level)!;
  }
  const lvl = getLevelInfo(level);
  if (!lvl) return null;

  const scMap = new Map<string, MockExam['sections']['singleChoice'][number]>();
  const tfMap = new Map<string, MockExam['sections']['trueFalse'][number]>();
  const cdMap = new Map<string, MockExam['sections']['coding'][number]>();

  // 1. Load static question-bank.json if present
  if (lvl.questionBankPath) {
    const bankKey = `/content/${lvl.questionBankPath}`;
    const bankLoader = questionBankLoaders[bankKey];
    if (bankLoader) {
      const bankMod = await bankLoader();
      for (const q of bankMod.default.singleChoice) scMap.set(q.id, q);
      for (const q of bankMod.default.trueFalse) tfMap.set(q.id, q);
      for (const c of bankMod.default.coding) cdMap.set(c.id, c);
    }
  }

  // 2. Merge all ready fixed mock exams of this level
  for (const ref of lvl.mockExams || []) {
    if (ref.status !== 'ready') continue;
    const exam = await loadMockExamById(ref.examId);
    if (!exam) continue;
    for (const q of exam.sections.singleChoice) scMap.set(q.id, q);
    for (const q of exam.sections.trueFalse) tfMap.set(q.id, q);
    for (const c of exam.sections.coding) cdMap.set(c.id, c);
  }

  if (scMap.size < 15 || tfMap.size < 10 || cdMap.size < 2) {
    return null;
  }

  const pool: QuestionBank = {
    level,
    title: `GESP C++ ${level} 级静态全量题池`,
    singleChoice: Array.from(scMap.values()),
    trueFalse: Array.from(tfMap.values()),
    coding: Array.from(cdMap.values()),
  };
  poolCache.set(level, pool);
  return pool;
}
