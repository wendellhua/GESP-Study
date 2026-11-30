import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  CodingCompletionStatus,
  FontScale,
  MistakeRecord,
  MockExamAttempt,
  StarReflection,
  StudentProfile,
  StudyArchive,
  TtsCodeStrategy,
} from '@/types/progress';

const CURRENT_SCHEMA_VERSION = 1;

function createInitialArchive(): StudyArchive {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile: {
      nickname: '见习舰长星仔',
      grade: '小学四年级',
      targetLevel: 1,
      createdAt: new Date().toISOString(),
    },
    completedLessons: {},
    practiceObjectiveAnswers: {},
    codingProgress: {},
    mistakes: {},
    examAttempts: [],
    earnedBadges: ['badge-welcome'],
    parentPin: '2026',
    fontScale: 'md',
    ttsPrefs: {
      rate: 0.95,
      voiceURI: '',
      codeStrategy: 'skip-summary',
    },
    lessonsSinceBackup: 0,
  };
}

interface StudyState extends StudyArchive {
  parentModeUnlocked: boolean; // session-only so kid doesn't stay unlocked forever

  // Actions
  updateProfile: (patch: Partial<StudentProfile>) => void;
  setFontScale: (scale: FontScale) => void;
  setTtsPrefs: (patch: Partial<StudyArchive['ttsPrefs']>) => void;
  setParentPin: (pin: string) => void;
  unlockParentMode: () => void;
  lockParentMode: () => void;

  markLessonCompleted: (lessonId: string) => void;
  saveObjectiveAnswer: (lessonId: string, questionId: string, answer: string | boolean) => void;
  updateCodingProgress: (
    problemId: string,
    status: CodingCompletionStatus,
    checkedItems: number[]
  ) => void;

  recordMistake: (
    item: Omit<MistakeRecord, 'wrongCount' | 'consecutiveCorrect' | 'mastered' | 'lastWrongAt'>
  ) => void;
  markMistakeReviewCorrect: (questionId: string) => void;
  markMistakeReviewWrong: (questionId: string) => void;
  toggleMistakePrepSpoken: (questionId: string) => void;

  saveMockExamAttempt: (attempt: MockExamAttempt) => void;
  updateExamReflection: (attemptId: string, reflection: StarReflection) => void;

  awardBadge: (badgeId: string) => void;
  exportArchiveJson: () => string;
  importArchiveJson: (raw: string) => { ok: boolean; message: string };
  resetAllProgress: () => void;
}

export const useStudyStore = create<StudyState>()(
  persist(
    (set, get) => ({
      ...createInitialArchive(),
      parentModeUnlocked: false,

      updateProfile: (patch) =>
        set((state) => ({
          profile: { ...state.profile, ...patch },
        })),

      setFontScale: (fontScale) => set({ fontScale }),

      setTtsPrefs: (patch) =>
        set((state) => ({
          ttsPrefs: { ...state.ttsPrefs, ...patch },
        })),

      setParentPin: (parentPin) => set({ parentPin }),
      unlockParentMode: () => set({ parentModeUnlocked: true }),
      lockParentMode: () => set({ parentModeUnlocked: false }),

      markLessonCompleted: (lessonId) =>
        set((state) => {
          const already = Boolean(state.completedLessons[lessonId]);
          const nextCompleted = {
            ...state.completedLessons,
            [lessonId]: state.completedLessons[lessonId] || new Date().toISOString(),
          };
          const nextBadges = new Set(state.earnedBadges);
          if (Object.keys(nextCompleted).length >= 1) nextBadges.add('badge-first-lesson');
          if (lessonId === 'p01-devcpp-setup') nextBadges.add('badge-devcpp-ready');
          if (lessonId === 'l1-06-branch-if-logic') nextBadges.add('badge-mece-detective');
          if (lessonId.includes('-math-')) nextBadges.add('badge-math-bridge');

          return {
            completedLessons: nextCompleted,
            earnedBadges: Array.from(nextBadges),
            lessonsSinceBackup: already ? state.lessonsSinceBackup : state.lessonsSinceBackup + 1,
          };
        }),

      saveObjectiveAnswer: (lessonId, questionId, answer) =>
        set((state) => ({
          practiceObjectiveAnswers: {
            ...state.practiceObjectiveAnswers,
            [lessonId]: {
              ...(state.practiceObjectiveAnswers[lessonId] || {}),
              [questionId]: answer,
            },
          },
        })),

      updateCodingProgress: (problemId, status, checkedItems) =>
        set((state) => {
          const nextBadges = new Set(state.earnedBadges);
          if (status === 'ac') nextBadges.add('badge-first-ac');
          return {
            codingProgress: {
              ...state.codingProgress,
              [problemId]: {
                status,
                checkedItems,
                updatedAt: new Date().toISOString(),
              },
            },
            earnedBadges: Array.from(nextBadges),
          };
        }),

      recordMistake: (item) =>
        set((state) => {
          const existing = state.mistakes[item.questionId];
          return {
            mistakes: {
              ...state.mistakes,
              [item.questionId]: {
                ...item,
                wrongCount: existing ? existing.wrongCount + 1 : 1,
                consecutiveCorrect: 0,
                mastered: false,
                lastWrongAt: new Date().toISOString(),
                prepSpokenDone: existing?.prepSpokenDone ?? false,
              },
            },
          };
        }),

      markMistakeReviewCorrect: (questionId) =>
        set((state) => {
          const existing = state.mistakes[questionId];
          if (!existing) return state;
          const nextConsec = existing.consecutiveCorrect + 1;
          const mastered = nextConsec >= 2;
          const nextBadges = new Set(state.earnedBadges);
          if (mastered) nextBadges.add('badge-mistake-crusher');
          return {
            mistakes: {
              ...state.mistakes,
              [questionId]: {
                ...existing,
                consecutiveCorrect: nextConsec,
                mastered,
              },
            },
            earnedBadges: Array.from(nextBadges),
          };
        }),

      markMistakeReviewWrong: (questionId) =>
        set((state) => {
          const existing = state.mistakes[questionId];
          if (!existing) return state;
          return {
            mistakes: {
              ...state.mistakes,
              [questionId]: {
                ...existing,
                wrongCount: existing.wrongCount + 1,
                consecutiveCorrect: 0,
                mastered: false,
                lastWrongAt: new Date().toISOString(),
              },
            },
          };
        }),

      toggleMistakePrepSpoken: (questionId) =>
        set((state) => {
          const existing = state.mistakes[questionId];
          if (!existing) return state;
          const nextSpoken = !existing.prepSpokenDone;
          const nextBadges = new Set(state.earnedBadges);
          if (nextSpoken) nextBadges.add('badge-prep-speaker');
          return {
            mistakes: {
              ...state.mistakes,
              [questionId]: {
                ...existing,
                prepSpokenDone: nextSpoken,
              },
            },
            earnedBadges: Array.from(nextBadges),
          };
        }),

      saveMockExamAttempt: (attempt) =>
        set((state) => {
          const nextBadges = new Set(state.earnedBadges);
          if (attempt.totalScore >= 60) nextBadges.add(`badge-l${attempt.level}-pass`);
          if (attempt.totalScore >= 90) nextBadges.add(`badge-l${attempt.level}-ace`);
          return {
            examAttempts: [attempt, ...state.examAttempts],
            earnedBadges: Array.from(nextBadges),
            lessonsSinceBackup: state.lessonsSinceBackup + 5, // trigger gentle backup reminder after exam
          };
        }),

      updateExamReflection: (attemptId, reflection) =>
        set((state) => {
          const nextBadges = new Set(state.earnedBadges);
          if (reflection.S.trim() || reflection.A.trim()) {
            nextBadges.add('badge-star-reflector');
          }
          return {
            examAttempts: state.examAttempts.map((a) =>
              a.attemptId === attemptId ? { ...a, starReflection: reflection } : a
            ),
            earnedBadges: Array.from(nextBadges),
          };
        }),

      awardBadge: (badgeId) =>
        set((state) => ({
          earnedBadges: Array.from(new Set([...state.earnedBadges, badgeId])),
        })),

      exportArchiveJson: () => {
        const s = get();
        const archive: StudyArchive = {
          schemaVersion: CURRENT_SCHEMA_VERSION,
          exportedAt: new Date().toISOString(),
          profile: s.profile,
          completedLessons: s.completedLessons,
          practiceObjectiveAnswers: s.practiceObjectiveAnswers,
          codingProgress: s.codingProgress,
          mistakes: s.mistakes,
          examAttempts: s.examAttempts,
          earnedBadges: s.earnedBadges,
          parentPin: s.parentPin,
          fontScale: s.fontScale,
          ttsPrefs: s.ttsPrefs,
          lastBackupAt: new Date().toISOString(),
          lessonsSinceBackup: 0,
        };
        set({ lastBackupAt: archive.lastBackupAt, lessonsSinceBackup: 0 });
        return JSON.stringify(archive, null, 2);
      },

      importArchiveJson: (raw) => {
        try {
          const parsed = JSON.parse(raw) as Partial<StudyArchive>;
          if (!parsed || typeof parsed !== 'object' || typeof parsed.schemaVersion !== 'number') {
            return { ok: false, message: '文件格式不正确：缺少 schemaVersion 字段。' };
          }
          if (!parsed.profile || typeof parsed.profile.nickname !== 'string') {
            return { ok: false, message: '文件格式不正确：缺少学生档案信息。' };
          }
          const defaults = createInitialArchive();
          set({
            schemaVersion: CURRENT_SCHEMA_VERSION,
            profile: { ...defaults.profile, ...parsed.profile },
            completedLessons: parsed.completedLessons || {},
            practiceObjectiveAnswers: parsed.practiceObjectiveAnswers || {},
            codingProgress: parsed.codingProgress || {},
            mistakes: parsed.mistakes || {},
            examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
            earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : defaults.earnedBadges,
            parentPin: typeof parsed.parentPin === 'string' ? parsed.parentPin : defaults.parentPin,
            fontScale: parsed.fontScale || defaults.fontScale,
            ttsPrefs: {
              rate: parsed.ttsPrefs?.rate ?? defaults.ttsPrefs.rate,
              voiceURI: parsed.ttsPrefs?.voiceURI ?? '',
              codeStrategy: (parsed.ttsPrefs?.codeStrategy as TtsCodeStrategy) || 'skip-summary',
            },
            lastBackupAt: parsed.lastBackupAt,
            lessonsSinceBackup: 0,
          });
          return { ok: true, message: `已成功恢复「${parsed.profile.nickname}」的学习档案！` };
        } catch {
          return { ok: false, message: 'JSON 解析失败，请确认选择的是 GESP-Study 导出的备份文件。' };
        }
      },

      resetAllProgress: () =>
        set({
          ...createInitialArchive(),
          parentModeUnlocked: false,
        }),
    }),
    {
      name: 'gesp-study-archive-v1',
      partialize: (state) => ({
        schemaVersion: state.schemaVersion,
        profile: state.profile,
        completedLessons: state.completedLessons,
        practiceObjectiveAnswers: state.practiceObjectiveAnswers,
        codingProgress: state.codingProgress,
        mistakes: state.mistakes,
        examAttempts: state.examAttempts,
        earnedBadges: state.earnedBadges,
        parentPin: state.parentPin,
        fontScale: state.fontScale,
        ttsPrefs: state.ttsPrefs,
        lastBackupAt: state.lastBackupAt,
        lessonsSinceBackup: state.lessonsSinceBackup,
      }),
    }
  )
);

export const BADGE_CATALOG: Record<
  string,
  { title: string; desc: string; category: 'progress' | 'thinking' | 'exam'; emoji: string }
> = {
  'badge-welcome': {
    title: '星舰登船证',
    desc: '加入代码星图学院，开启 3 年 GESP 冒险旅程',
    category: 'progress',
    emoji: '🚀',
  },
  'badge-devcpp-ready': {
    title: '控制台点亮者',
    desc: '完成 P01 启航课，成功配置小熊猫 C++ 并跑通 Hello World',
    category: 'progress',
    emoji: '💻',
  },
  'badge-first-lesson': {
    title: '第一颗星辰',
    desc: '完整学完任意 1 节课程',
    category: 'progress',
    emoji: '⭐',
  },
  'badge-first-ac': {
    title: '独立 AC 小英雄',
    desc: '在本地 IDE 中独立跑通并通过样例自检完成编程实战题',
    category: 'progress',
    emoji: '🏆',
  },
  'badge-mece-detective': {
    title: '不重不漏小侦探',
    desc: '掌握 MECE 切蛋糕法则，成功攻克 L1 分支边界关卡',
    category: 'thinking',
    emoji: '🍰',
  },
  'badge-prep-speaker': {
    title: 'PREP 金牌小讲师',
    desc: '在错题本中用“小小讲师四句话”讲明白一道错题',
    category: 'thinking',
    emoji: '🎤',
  },
  'badge-star-reflector': {
    title: 'STAR 复盘指挥官',
    desc: '完成一次全真模拟考 STAR 四格考后复盘',
    category: 'thinking',
    emoji: '🧭',
  },
  'badge-mistake-crusher': {
    title: '错题终结者',
    desc: '在错题本中连续 2 次答对同一道错题并成功攻克',
    category: 'progress',
    emoji: '🛡️',
  },
  'badge-l1-pass': {
    title: '机械萌芽岛通关勋章',
    desc: 'GESP C++ 一级全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🎖️',
  },
  'badge-l1-ace': {
    title: '机械萌芽岛卓越金星',
    desc: 'GESP C++ 一级全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '👑',
  },
  'badge-l2-pass': {
    title: '齿轮逻辑谷通关勋章',
    desc: 'GESP C++ 二级全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '⚙️',
  },
  'badge-l2-ace': {
    title: '齿轮逻辑谷卓越金星',
    desc: 'GESP C++ 二级全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '🌟',
  },
  'badge-l3-pass': {
    title: '比特密码城通关勋章',
    desc: 'GESP C++ 三级全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🔐',
  },
  'badge-l3-ace': {
    title: '比特密码城卓越金星',
    desc: 'GESP C++ 三级全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '💎',
  },
  'badge-l4-pass': {
    title: '函数工坊镇通关勋章',
    desc: 'GESP C++ 四级全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🛠️',
  },
  'badge-l4-ace': {
    title: '函数工坊镇卓越金星',
    desc: 'GESP C++ 四级全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '🏅',
  },
  'badge-l5-pass': {
    title: '数论秘境塔通关勋章',
    desc: 'GESP C++ 五级 180 分钟全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🗼',
  },
  'badge-l5-ace': {
    title: '数论秘境塔卓越金星',
    desc: 'GESP C++ 五级 180 分钟全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '⚡',
  },
  'badge-l6-pass': {
    title: '森罗决策林通关勋章',
    desc: 'GESP C++ 六级 180 分钟全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🌲',
  },
  'badge-l6-ace': {
    title: '森罗决策林卓越金星',
    desc: 'GESP C++ 六级 180 分钟全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '🌿',
  },
  'badge-l7-pass': {
    title: '星际航路网通关勋章',
    desc: 'GESP C++ 七级 180 分钟全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🛰️',
  },
  'badge-l7-ace': {
    title: '星际航路网卓越金星',
    desc: 'GESP C++ 七级 180 分钟全真模拟考取得 90 分及以上（远超 CSP-J 免初赛 80 分线）',
    category: 'exam',
    emoji: '🌌',
  },
  'badge-l8-pass': {
    title: '智慧巅峰殿通关勋章',
    desc: 'GESP C++ 八级 180 分钟全真模拟考达到 60 分合格线',
    category: 'exam',
    emoji: '🏛️',
  },
  'badge-l8-ace': {
    title: '智慧巅峰殿卓越金星',
    desc: 'GESP C++ 八级 180 分钟全真模拟考取得 90 分及以上卓越成绩',
    category: 'exam',
    emoji: '👑',
  },
  'badge-math-bridge': {
    title: '数学加油站探索者',
    desc: '完成任意一节「趣味数学前置加油站」跨越认知桥梁',
    category: 'thinking',
    emoji: '🧮',
  },
};
