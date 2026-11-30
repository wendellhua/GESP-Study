export type ThinkingModel = 'MECE' | 'PYRAMID' | 'STAR' | 'PREP';
export type LessonType = 'prep' | 'lesson' | 'math_bridge' | 'review';
export type LessonStatus = 'ready' | 'planned';

export interface UpcomingExam {
  date: string;
  label: string;
}

export interface LessonIndexItem {
  id: string;
  order: number;
  type: LessonType;
  title: string;
  subtitle: string;
  status: LessonStatus;
  contentPath?: string;
  mockExamId?: string;
  kpIds: string[];
  thinkingModel?: ThinkingModel;
  thinkingKidName?: string;
}

export interface MockExamRef {
  examId: string;
  title: string;
  durationMinutes: number;
  status: LessonStatus;
  path: string;
}

export interface LevelInfo {
  level: number;
  code: string;
  name: string;
  shortName: string;
  subtitle: string;
  gradeRange: string;
  examDurationMinutes: number;
  totalLessons: number;
  accentColor: string;
  badgeName: string;
  description: string;
  questionBankPath?: string;
  mockExams?: MockExamRef[];
  lessons: LessonIndexItem[];
}

export interface LevelsCatalog {
  schemaVersion: number;
  standardVersion: string;
  upcomingExams: UpcomingExam[];
  levels: LevelInfo[];
}

export interface KnowledgeBlock {
  blockId: string;
  level: number;
  name: string;
  shortName: string;
}

export interface KnowledgePoint {
  id: string;
  level: number;
  blockId: string;
  name: string;
  lessonId?: string;
}

export interface KnowledgePointsCatalog {
  schemaVersion: number;
  standard: string;
  blocks: KnowledgeBlock[];
  points: KnowledgePoint[];
}

export interface LessonFrontmatter {
  id: string;
  level: number;
  order: number;
  type: LessonType;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  practiceMinutes: number;
  kpIds: string[];
  thinkingTool?: {
    model: ThinkingModel;
    kidName: string;
    applyScene: string;
  };
  devcppSkills?: string[];
  parentGuide?: {
    summary: string;
    commonPitfalls: string[];
    guidingQuestions: string[];
    prepPrompt?: string;
  };
  externalRefs?: Array<{
    title: string;
    url: string;
  }>;
}

export type LessonBlock =
  | { kind: 'heading'; id: string; depth: number; text: string }
  | { kind: 'paragraph'; id: string; markdown: string }
  | { kind: 'blockquote'; id: string; markdown: string }
  | { kind: 'list'; id: string; ordered: boolean; items: string[] }
  | { kind: 'table'; id: string; headers: string[]; rows: string[][] }
  | { kind: 'story'; id: string; markdown: string }
  | { kind: 'tip'; id: string; markdown: string }
  | { kind: 'warning'; id: string; markdown: string }
  | { kind: 'parent-only'; id: string; markdown: string }
  | { kind: 'thinking-card'; id: string; model: ThinkingModel; title: string; markdown: string }
  | { kind: 'code-demo'; id: string; title: string; ttsSummary?: string; language: string; code: string }
  | { kind: 'viz'; id: string; name: string; preset?: string };

export interface ParsedLesson {
  frontmatter: LessonFrontmatter;
  blocks: LessonBlock[];
}

export interface ObjectiveQuestion {
  id: string;
  type: 'singleChoice' | 'trueFalse' | 'fillBlank';
  kpIds: string[];
  stem: string;
  options?: string[];
  answer: string | boolean;
  explanation: string;
  score?: number;
}

export interface StarBreakdown {
  S: string;
  T: string;
  A: string;
  R: string;
}

export interface CodingRubricItem {
  points: number;
  label: string;
}

export interface CodingProblem {
  id: string;
  tier?: 'required' | 'challenge';
  score?: number;
  title: string;
  kpIds: string[];
  description: string;
  constraintsHint: string;
  templateCode?: string;
  starBreakdown?: StarBreakdown;
  samples: Array<{ input: string; output: string }>;
  hints: string[];
  selfCheckChecklist: string[];
  rubric?: CodingRubricItem[];
  externalOj?: {
    platform: string;
    label: string;
    url: string;
  };
  referenceCode: string;
}

export interface LessonExercises {
  lessonId: string;
  objectiveQuestions: ObjectiveQuestion[];
  codingProblems: CodingProblem[];
}

export interface MockExam {
  examId: string;
  level: number;
  title: string;
  subtitle?: string;
  durationMinutes: number;
  passingScore: number;
  skipLevelScore: number;
  isGenerated?: boolean;
  generationMode?: 'balanced' | 'weakness';
  sections: {
    singleChoice: Array<Omit<ObjectiveQuestion, 'type'> & { score: number; options: string[]; answer: string }>;
    trueFalse: Array<Omit<ObjectiveQuestion, 'type'> & { score: number; answer: boolean }>;
    coding: Array<CodingProblem & { score: number; rubric: CodingRubricItem[] }>;
  };
}

export interface QuestionBank {
  level: number;
  title: string;
  description?: string;
  singleChoice: MockExam['sections']['singleChoice'];
  trueFalse: MockExam['sections']['trueFalse'];
  coding: MockExam['sections']['coding'];
}

export interface ToolkitData {
  ideComparison: {
    title: string;
    items: Array<{ feature: string; redPanda: string; classic: string }>;
  };
  errors: Array<{
    id: string;
    level: 'red' | 'amber';
    rawMessage: string;
    title: string;
    cause: string;
    fix: string;
  }>;
  cppQuickRef: {
    types: Array<{ type: string; desc: string; range: string; scanf: string; printf: string }>;
    ascii: Array<{ char: string; code: string | number }>;
  };
}
