export type TtsCodeStrategy = 'skip-summary' | 'verbalize';
export type FontScale = 'sm' | 'md' | 'lg';
export type CodingCompletionStatus = 'todo' | 'sample_passed' | 'ac';

export interface StudentProfile {
  nickname: string;
  grade: string;
  targetLevel: number;
  createdAt: string;
}

export interface MistakeRecord {
  questionId: string;
  sourceType: 'practice' | 'exam';
  sourceId: string;
  level: number;
  kpIds: string[];
  stem: string;
  questionType: 'singleChoice' | 'trueFalse' | 'fillBlank';
  options?: string[];
  correctAnswer: string | boolean;
  explanation: string;
  wrongCount: number;
  consecutiveCorrect: number;
  mastered: boolean;
  lastWrongAt: string;
  prepSpokenDone?: boolean;
}

export interface BlockMasteryStat {
  blockId: string;
  blockName: string;
  shortName: string;
  earned: number;
  total: number;
  percent: number;
  status: 'strong' | 'consolidate' | 'weak';
  recommendedLessonIds: string[];
}

export interface StarReflection {
  S: string;
  T: string;
  A: string;
  R: string;
}

export interface MockExamAttempt {
  attemptId: string;
  examId: string;
  level: number;
  examTitle: string;
  completedAt: string;
  durationUsedSeconds: number;
  objectiveScore: number;
  codingScore: number;
  totalScore: number;
  blockStats: BlockMasteryStat[];
  starReflection?: StarReflection;
}

export interface StudyArchive {
  schemaVersion: number;
  exportedAt?: string;
  profile: StudentProfile;
  completedLessons: Record<string, string>; // lessonId -> ISO date
  practiceObjectiveAnswers: Record<string, Record<string, string | boolean>>;
  codingProgress: Record<
    string,
    {
      status: CodingCompletionStatus;
      checkedItems: number[];
      updatedAt: string;
    }
  >;
  mistakes: Record<string, MistakeRecord>;
  examAttempts: MockExamAttempt[];
  earnedBadges: string[];
  parentPin: string; // default "2026"
  fontScale: FontScale;
  ttsPrefs: {
    rate: number;
    voiceURI: string;
    codeStrategy: TtsCodeStrategy;
  };
  lastBackupAt?: string;
  lessonsSinceBackup: number;
}
