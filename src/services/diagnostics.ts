import { getBlocksByLevel, getKnowledgePointById } from './contentLoader';
import type { MockExam, ObjectiveQuestion } from '@/types/content';
import type { BlockMasteryStat } from '@/types/progress';

export function checkObjectiveAnswer(
  question: Pick<ObjectiveQuestion, 'type' | 'answer'>,
  userAnswer: string | boolean | undefined
): boolean {
  if (userAnswer === undefined) return false;
  if (question.type === 'trueFalse') {
    return Boolean(userAnswer) === Boolean(question.answer);
  }
  const expected = String(question.answer).trim().replace(/\s+/g, ' ');
  const actual = String(userAnswer).trim().replace(/\s+/g, ' ');
  if (question.type === 'singleChoice') {
    return actual.toUpperCase() === expected.toUpperCase();
  }
  return actual === expected;
}

export function extractBlockId(kpId: string): string {
  const parts = kpId.split('-');
  if (parts.length >= 2) {
    return `${parts[0]}-${parts[1]}`;
  }
  return kpId;
}

export interface ExamEvaluationResult {
  objectiveScore: number;
  codingScore: number;
  totalScore: number;
  verdict: {
    label: string;
    tone: 'weak' | 'pass' | 'good' | 'excellent';
    message: string;
  };
  blockStats: BlockMasteryStat[];
  wrongObjectiveIds: string[];
}

function cspExemptionNote(level: number, totalScore: number): string {
  if (level === 8 && totalScore >= 80) {
    return ' 八级 80 分可按当年 CCF 办法申请免 CSP-J 或 CSP-S 第一轮（二选一），这不是跨级报考。';
  }
  if (level === 8 && totalScore >= 60) {
    return ' 八级 60 分可按当年 CCF 办法申请免 CSP-J 第一轮，这不是跨级报考。';
  }
  if (level === 7 && totalScore >= 80) {
    return ' 七级 80 分可按当年 CCF 办法申请免 CSP-J 第一轮，这不是跨级报考。';
  }
  return '';
}

export function evaluateMockExam(
  exam: MockExam,
  objectiveAnswers: Record<string, string | boolean>,
  codingScores: Record<string, number>
): ExamEvaluationResult {
  const levelBlocks = getBlocksByLevel(exam.level);
  const accum = new Map<
    string,
    { earned: number; total: number; lessonIds: Set<string> }
  >();

  for (const b of levelBlocks) {
    accum.set(b.blockId, { earned: 0, total: 0, lessonIds: new Set() });
  }

  const recordToBlocks = (kpIds: string[], earned: number, total: number) => {
    const uniqueBlocks = new Set(kpIds.map(extractBlockId));
    for (const kpId of kpIds) {
      const kp = getKnowledgePointById(kpId);
      const bId = extractBlockId(kpId);
      const entry = accum.get(bId);
      if (entry && kp?.lessonId) {
        entry.lessonIds.add(kp.lessonId);
      }
    }
    for (const bId of uniqueBlocks) {
      const entry = accum.get(bId);
      if (entry) {
        entry.earned += earned;
        entry.total += total;
      }
    }
  };

  let objectiveScore = 0;
  const wrongObjectiveIds: string[] = [];

  for (const q of exam.sections.singleChoice) {
    const ok = checkObjectiveAnswer({ type: 'singleChoice', answer: q.answer }, objectiveAnswers[q.id]);
    const got = ok ? q.score : 0;
    objectiveScore += got;
    if (!ok) wrongObjectiveIds.push(q.id);
    recordToBlocks(q.kpIds, got, q.score);
  }

  for (const q of exam.sections.trueFalse) {
    const ok = checkObjectiveAnswer({ type: 'trueFalse', answer: q.answer }, objectiveAnswers[q.id]);
    const got = ok ? q.score : 0;
    objectiveScore += got;
    if (!ok) wrongObjectiveIds.push(q.id);
    recordToBlocks(q.kpIds, got, q.score);
  }

  let codingScore = 0;
  for (const c of exam.sections.coding) {
    const got = Math.min(c.score, Math.max(0, codingScores[c.id] ?? 0));
    codingScore += got;
    recordToBlocks(c.kpIds, got, c.score);
  }

  const totalScore = objectiveScore + codingScore;

  const blockStats: BlockMasteryStat[] = levelBlocks.map((b) => {
    const data = accum.get(b.blockId) || { earned: 0, total: 0, lessonIds: new Set() };
    const percent = data.total > 0 ? Math.round((data.earned / data.total) * 100) : 0;
    const status: BlockMasteryStat['status'] =
      percent >= 85 ? 'strong' : percent >= 60 ? 'consolidate' : 'weak';

    return {
      blockId: b.blockId,
      blockName: b.name,
      shortName: b.shortName,
      earned: data.earned,
      total: data.total,
      percent,
      status,
      recommendedLessonIds: Array.from(data.lessonIds),
    };
  });

  const exemption = cspExemptionNote(exam.level, totalScore);
  let verdict: ExamEvaluationResult['verdict'];
  if (totalScore >= exam.skipLevelScore) {
    verdict = {
      label: `卓越表现 · 具备跨级实力（≥${exam.skipLevelScore} 分）`,
      tone: 'excellent',
      message: `正式认证达到 ${exam.skipLevelScore} 分，可以跨一级报考。${exemption}`,
    };
  } else if (totalScore >= 80) {
    verdict = {
      label: '优秀通关（80–89 分）',
      tone: 'good',
      message: `已经明显高于合格线。跨级报考仍要 ${exam.skipLevelScore} 分。${exemption}`,
    };
  } else if (totalScore >= exam.passingScore) {
    verdict = {
      label: '认证合格（60–79 分）',
      tone: 'pass',
      message: `已达到 GESP ${exam.passingScore} 分合格线。跨级报考要 ${exam.skipLevelScore} 分。${exemption}`,
    };
  } else {
    verdict = {
      label: '继续加油（<60 分）',
      tone: 'weak',
      message: '模考就是帮我们提前发现漏洞的雷达！请按下方「定向补漏复练任务单」逐个击破薄弱知识块，很快就能逆袭！',
    };
  }

  return {
    objectiveScore,
    codingScore,
    totalScore,
    verdict,
    blockStats,
    wrongObjectiveIds,
  };
}
