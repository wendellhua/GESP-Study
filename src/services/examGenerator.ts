import { getBlocksByLevel, getLevelInfo } from './contentLoader';
import { extractBlockId } from './diagnostics';
import type { MockExam, QuestionBank } from '@/types/content';
import type { MistakeRecord, MockExamAttempt } from '@/types/progress';

export type ExamGenerationMode = 'balanced' | 'weakness';

interface GenerationContext {
  mistakes?: Record<string, MistakeRecord>;
  latestAttempt?: MockExamAttempt;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function weightedPick<T extends { id: string; kpIds: string[] }>(
  pool: T[],
  count: number,
  blockWeights: Map<string, number>,
  activeMistakeIds: Set<string>,
  ensureAllBlocks: string[]
): T[] {
  const chosen: T[] = [];
  const chosenIds = new Set<string>();

  const scoreItem = (item: T): number => {
    let w = 1;
    for (const kp of item.kpIds) {
      const bId = extractBlockId(kp);
      w = Math.max(w, blockWeights.get(bId) ?? 1);
    }
    if (activeMistakeIds.has(item.id)) {
      w *= 2.5;
    }
    return w;
  };

  // Phase 1: Guarantee coverage across official knowledge blocks (1 question per block first)
  const shuffledBlocks = shuffle(ensureAllBlocks);
  for (const bId of shuffledBlocks) {
    if (chosen.length >= count) break;
    const candidates = shuffle(
      pool.filter(
        (item) =>
          !chosenIds.has(item.id) && item.kpIds.some((kp) => extractBlockId(kp) === bId)
      )
    );
    if (candidates.length > 0) {
      // Pick highest-priority or randomized candidate
      candidates.sort((a, b) => scoreItem(b) - scoreItem(a) + (Math.random() - 0.5) * 1.2);
      chosen.push(candidates[0]);
      chosenIds.add(candidates[0].id);
    }
  }

  // Phase 2: Fill remaining slots using weighted sampling without replacement
  const remaining = pool.filter((item) => !chosenIds.has(item.id));
  while (chosen.length < count && remaining.length > 0) {
    const weights = remaining.map(scoreItem);
    const totalW = weights.reduce((s, w) => s + w, 0);
    let r = Math.random() * totalW;
    let pickIdx = 0;
    for (let i = 0; i < remaining.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        pickIdx = i;
        break;
      }
    }
    const [picked] = remaining.splice(pickIdx, 1);
    chosen.push(picked);
    chosenIds.add(picked.id);
  }

  return shuffle(chosen);
}

/**
 * 纯前端智能组卷引擎：
 * 严格按 CCF GESP 官方结构生成 15 单选(30分) + 10 判断(20分) + 2 编程(50分) = 100 分新卷。
 * - balanced 模式：保证所有官方知识块均衡覆盖
 * - weakness 模式：根据最近一次模考薄弱点（红 3x / 黄 2x）与未攻克错题加权抽题
 */
export function generateSmartMockExam(
  level: number,
  pool: QuestionBank,
  mode: ExamGenerationMode,
  ctx: GenerationContext = {}
): MockExam {
  const levelInfo = getLevelInfo(level);
  const officialBlocks = getBlocksByLevel(level).map((b) => b.blockId);
  const durationMinutes = levelInfo?.examDurationMinutes || (level <= 4 ? 120 : 180);

  const blockWeights = new Map<string, number>();
  for (const bId of officialBlocks) {
    blockWeights.set(bId, 1);
  }

  if (mode === 'weakness' && ctx.latestAttempt && ctx.latestAttempt.level === level) {
    for (const stat of ctx.latestAttempt.blockStats) {
      if (stat.status === 'weak') blockWeights.set(stat.blockId, 4.0);
      else if (stat.status === 'consolidate') blockWeights.set(stat.blockId, 2.2);
      else blockWeights.set(stat.blockId, 0.7);
    }
  }

  const activeMistakeIds = new Set<string>(
    Object.values(ctx.mistakes || {})
      .filter((m) => m.level === level && !m.mastered)
      .map((m) => m.questionId)
  );

  const singleChoice = weightedPick(
    pool.singleChoice,
    15,
    blockWeights,
    mode === 'weakness' ? activeMistakeIds : new Set(),
    officialBlocks
  );

  const trueFalse = weightedPick(
    pool.trueFalse,
    10,
    blockWeights,
    mode === 'weakness' ? activeMistakeIds : new Set(),
    officialBlocks
  );

  const coding = weightedPick(
    pool.coding,
    2,
    blockWeights,
    new Set(),
    []
  );

  const stamp = new Date().toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return {
    examId: `l${level}-gen-${mode}-${Date.now()}`,
    level,
    title:
      mode === 'weakness'
        ? `GESP C++ ${level} 级薄弱点定向突击卷（${stamp} 生成）`
        : `GESP C++ ${level} 级智能全真随机卷（${stamp} 生成）`,
    subtitle:
      mode === 'weakness'
        ? '已根据你的最近模考薄弱知识块与待攻克错题加权抽题，精准补漏提分！'
        : '已按 CCF 官方双向细目表均衡抽取全部知识块，15 单选 + 10 判断 + 2 编程 = 100 分。',
    durationMinutes,
    passingScore: 60,
    skipLevelScore: 90,
    isGenerated: true,
    generationMode: mode,
    sections: {
      singleChoice,
      trueFalse,
      coding,
    },
  };
}
