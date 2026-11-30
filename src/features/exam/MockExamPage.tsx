import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Dices,
  ExternalLink,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  findLessonMeta,
  getAllReadyMockExams,
  getLevelsWithQuestionBank,
  loadLevelQuestionPool,
  loadMockExamById,
} from '@/services/contentLoader';
import {
  checkObjectiveAnswer,
  evaluateMockExam,
  type ExamEvaluationResult,
} from '@/services/diagnostics';
import { generateSmartMockExam, type ExamGenerationMode } from '@/services/examGenerator';
import { renderInlineMarkdown } from '@/services/markdownParser';
import { CodeBlock } from '@/components/common/CodeBlock';
import { useStudyStore } from '@/store/useStudyStore';
import type { MockExam } from '@/types/content';
import type { StarReflection } from '@/types/progress';

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const readyExams = getAllReadyMockExams();
  const bankLevels = getLevelsWithQuestionBank();

  const [exam, setExam] = useState<MockExam | null>(null);
  const [loading, setLoading] = useState(false);
  const [poolStats, setPoolStats] = useState<
    Record<number, { sc: number; tf: number; cd: number }>
  >({});

  // Exam session state
  const [phase, setPhase] = useState<'intro' | 'taking' | 'report'>('intro');
  const [remainingSec, setRemainingSec] = useState(120 * 60);
  const [paused, setPaused] = useState(false);
  const [objectiveAnswers, setObjectiveAnswers] = useState<Record<string, string | boolean>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [codingScores, setCodingScores] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState<'sc' | 'tf' | 'code'>('sc');
  const [evaluation, setEvaluation] = useState<ExamEvaluationResult | null>(null);
  const [savedAttemptId, setSavedAttemptId] = useState<string | null>(null);
  const [reflection, setReflection] = useState<StarReflection>({ S: '', T: '', A: '', R: '' });
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const {
    saveMockExamAttempt,
    updateExamReflection,
    recordMistake,
    examAttempts,
    mistakes,
  } = useStudyStore();

  // Load pool sizes for Smart Generator cards
  useEffect(() => {
    let active = true;
    Promise.all(
      bankLevels.map(async (lvl) => {
        const pool = await loadLevelQuestionPool(lvl.level);
        return {
          level: lvl.level,
          counts: pool
            ? {
                sc: pool.singleChoice.length,
                tf: pool.trueFalse.length,
                cd: pool.coding.length,
              }
            : null,
        };
      })
    ).then((results) => {
      if (!active) return;
      const map: Record<number, { sc: number; tf: number; cd: number }> = {};
      for (const r of results) {
        if (r.counts) map[r.level] = r.counts;
      }
      setPoolStats(map);
    });
    return () => {
      active = false;
    };
  }, [bankLevels.length]);

  const resetSessionForExam = (nextExam: MockExam) => {
    setExam(nextExam);
    setRemainingSec(nextExam.durationMinutes * 60);
    setPhase('intro');
    setPaused(false);
    setObjectiveAnswers({});
    setFlagged({});
    setCodingScores({});
    setActiveTab('sc');
    setEvaluation(null);
    setSavedAttemptId(null);
    setReflection({ S: '', T: '', A: '', R: '' });
    setReflectionSaved(false);
  };

  useEffect(() => {
    if (!examId) {
      // Do not clobber a freshly generated in-memory exam unless user navigated back cleanly
      return;
    }
    let active = true;
    setLoading(true);
    loadMockExamById(examId)
      .then((res) => {
        if (active && res) {
          resetSessionForExam(res);
          setLoading(false);
        } else if (active) {
          setExam(null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [examId]);

  useEffect(() => {
    if (phase !== 'taking' || paused) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, paused]);

  const handleGenerateSmartExam = async (level: number, mode: ExamGenerationMode) => {
    setLoading(true);
    const pool = await loadLevelQuestionPool(level);
    setLoading(false);
    if (!pool) return;

    const latestForLevel = examAttempts.find((a) => a.level === level);
    const generated = generateSmartMockExam(level, pool, mode, {
      mistakes,
      latestAttempt: latestForLevel,
    });
    resetSessionForExam(generated);
    if (examId) {
      navigate('/exam', { replace: true });
    }
  };

  // Exam Center Lobby View (when no fixed examId AND no generated exam active)
  if (!examId && !exam) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">全真考级模拟考场</h1>
          <p className="mt-1 text-sm text-slate-600">
            采用「<strong>固定精品全真卷</strong> + <strong>静态题库一键智能组卷</strong>」双轨制，严格还原 CCF GESP 15 单选 + 10 判断 + 2 编程（满分 100 分）。
          </p>
        </div>

        {/* Smart Exam Generator Workshop */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-extrabold text-slate-900">静态题库 · 一键智能组卷工坊（可无限次刷题！）</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {bankLevels.map((lvl) => {
              const stats = poolStats[lvl.level];
              const latestAttempt = examAttempts.find((a) => a.level === lvl.level);
              const weakCount = latestAttempt
                ? latestAttempt.blockStats.filter((b) => b.status !== 'strong').length
                : 0;

              return (
                <div
                  key={lvl.code}
                  className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50/80 via-white to-indigo-50/40 p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-600 px-3 py-0.5 text-xs font-bold text-white">
                      {lvl.shortName} · 智能组卷引擎
                    </span>
                    {stats && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                        题池：{stats.sc} 单选 · {stats.tf} 判断 · {stats.cd} 编程
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                    {lvl.name} · 自由组卷刷题
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    每次点击都会按 CCF 官方双向细目表均衡抽取全部知识块，自动合成一份全新 100 分全真模拟卷，绝不偏科！
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleGenerateSmartExam(lvl.level, 'balanced')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-700"
                    >
                      <Dices className="h-4 w-4" />
                      <span>一键生成全真均衡新卷</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGenerateSmartExam(lvl.level, 'weakness')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100"
                    >
                      <Target className="h-4 w-4" />
                      <span>
                        薄弱点定向突击卷
                        {weakCount > 0 ? `（针对 ${weakCount} 个待强化块）` : '（加权错题）'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Fixed Curated Mock Exams */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-extrabold text-slate-900">固定精品全真模拟卷（适合摸底与考前终极验收）</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {readyExams.map((item) => {
              const history = examAttempts.filter((a) => a.examId === item.examId);
              const best = history.length > 0 ? Math.max(...history.map((h) => h.totalScore)) : null;
              return (
                <div
                  key={item.examId}
                  className="flex flex-col justify-between rounded-3xl border border-indigo-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-800">
                        GESP C++ {item.level} 级 · 固定精编卷
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {item.durationMinutes} 分钟
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      单选 15 题（30 分）+ 判断 10 题（20 分）+ 编程 2 题（50 分），60 分合格，90 分具备跨级水平。
                    </p>
                    {best !== null && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                        <Award className="h-3.5 w-3.5" />
                        <span>历史最高分：{best} 分（共考 {history.length} 次）</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <Link
                      to={`/exam/${item.examId}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      <span>进入本套模拟考场</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (loading || !exam) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
        正在载入模拟试卷...
      </div>
    );
  }

  const handleBackToLobby = () => {
    setExam(null);
    setPhase('intro');
    navigate('/exam');
  };

  const handleSubmitExam = () => {
    const res = evaluateMockExam(exam, objectiveAnswers, codingScores);
    setEvaluation(res);

    for (const q of exam.sections.singleChoice) {
      if (!checkObjectiveAnswer({ type: 'singleChoice', answer: q.answer }, objectiveAnswers[q.id])) {
        recordMistake({
          questionId: q.id,
          sourceType: 'exam',
          sourceId: exam.examId,
          level: exam.level,
          kpIds: q.kpIds,
          stem: q.stem,
          questionType: 'singleChoice',
          options: q.options,
          correctAnswer: q.answer,
          explanation: q.explanation,
        });
      }
    }
    for (const q of exam.sections.trueFalse) {
      if (!checkObjectiveAnswer({ type: 'trueFalse', answer: q.answer }, objectiveAnswers[q.id])) {
        recordMistake({
          questionId: q.id,
          sourceType: 'exam',
          sourceId: exam.examId,
          level: exam.level,
          kpIds: q.kpIds,
          stem: q.stem,
          questionType: 'trueFalse',
          correctAnswer: q.answer,
          explanation: q.explanation,
        });
      }
    }

    const attemptId = `${exam.examId}-${Date.now()}`;
    setSavedAttemptId(attemptId);
    saveMockExamAttempt({
      attemptId,
      examId: exam.examId,
      level: exam.level,
      examTitle: exam.title,
      completedAt: new Date().toISOString(),
      durationUsedSeconds: exam.durationMinutes * 60 - remainingSec,
      objectiveScore: res.objectiveScore,
      codingScore: res.codingScore,
      totalScore: res.totalScore,
      blockStats: res.blockStats,
    });
    setPhase('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFlag = (id: string) => {
    setFlagged((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Phase 1: Exam Intro Card
  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-indigo-200 bg-white p-8 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
            GESP C++ {exam.level} 级全真模拟考
          </span>
          {exam.isGenerated && (
            <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
              {exam.generationMode === 'weakness' ? '🎯 薄弱点定向组卷' : '🎲 智能全真随机组卷'}
            </span>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">{exam.title}</h1>
        {exam.subtitle && <p className="mt-1.5 text-sm text-slate-600">{exam.subtitle}</p>}

        <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-slate-500">考试时长</div>
            <div className="mt-1 text-xl font-black text-slate-900">{exam.durationMinutes} 分钟</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-slate-500">试卷满分</div>
            <div className="mt-1 text-xl font-black text-indigo-700">100 分</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-slate-500">合格 / 跨级线</div>
            <div className="mt-1 text-xl font-black text-emerald-700">
              {exam.passingScore} / {exam.skipLevelScore}
            </div>
          </div>
        </div>
        {exam.level >= 7 && (
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            跨级报考看 {exam.skipLevelScore} 分。七级 80 分、八级 60 分是免 CSP-J 第一轮的另一条规则，八级 80 分才涉及 CSP-S 第一轮。以 CCF 当年衔接办法为准。
          </p>
        )}

        <div className="mt-6 space-y-2 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
          <div className="font-bold">考前须知（还原线下机考流程）：</div>
          <ul className="list-disc space-y-1 pl-5">
            <li>请提前打开本地 <strong>小熊猫 C++</strong> 或 <strong>经典 Dev-C++ 5.11</strong>，准备好空白草稿纸。</li>
            <li>试卷包含 15 道单选题（30 分）、10 道判断题（20 分）和 2 道编程题（50 分）。</li>
            <li>作答期间系统自动隐藏参考答案；编程题请在本地 IDE 运行。平台不编译 C++，交卷时按「分档评分尺」勾选家长核验分。</li>
            <li>交卷后立即生成 <strong>官方知识块能力雷达图</strong>、<strong>定向补漏复练处方</strong>，错题自动收录错题本！</li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleBackToLobby}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              返回考场大厅
            </button>
            {exam.isGenerated && (
              <button
                type="button"
                onClick={() =>
                  handleGenerateSmartExam(exam.level, exam.generationMode || 'balanced')
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs font-bold text-teal-800 hover:bg-teal-100"
              >
                <Dices className="h-3.5 w-3.5" />
                <span>换一套新题</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setRemainingSec(exam.durationMinutes * 60);
              setPaused(false);
              setPhase('taking');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>开始计时并答题</span>
          </button>
        </div>
      </div>
    );
  }

  // Phase 3: Full Diagnostic Report with Radar Chart & STAR Reflection
  if (phase === 'report' && evaluation) {
    const radarData = evaluation.blockStats.map((b) => ({
      subject: b.shortName,
      score: b.percent,
      fullMark: 100,
    }));

    const weakBlocks = evaluation.blockStats.filter((b) => b.status === 'weak');
    const consolidateBlocks = evaluation.blockStats.filter((b) => b.status === 'consolidate');

    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                  evaluation.verdict.tone === 'excellent'
                    ? 'bg-amber-100 text-amber-900'
                    : evaluation.verdict.tone === 'good' || evaluation.verdict.tone === 'pass'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {evaluation.verdict.label}
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900">{exam.title} · 诊断报告</h1>
              <p className="max-w-2xl text-sm text-slate-600">{evaluation.verdict.message}</p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-4">
              <div className="text-center">
                <div className="text-xs text-slate-500">总分</div>
                <div className="text-4xl font-black text-indigo-700">{evaluation.totalScore}</div>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div className="space-y-1 text-xs text-slate-600">
                <div>客观题：{evaluation.objectiveScore} / 50</div>
                <div>编程题：{evaluation.codingScore} / 50</div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-1 text-base font-bold text-slate-900">知识块能力雷达图</h2>
            <p className="mb-4 text-xs text-slate-500">各官方知识块得分率（满值 100%）。编程题分数来自家长核验，不是机器评测。</p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#334155', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar
                    name="掌握度 (%)"
                    dataKey="score"
                    stroke="#0d9488"
                    fill="#14b8a6"
                    fillOpacity={0.38}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-1 text-base font-bold text-slate-900">薄弱点红黄绿诊断与补漏处方</h2>
            <p className="mb-4 text-xs text-slate-500">
              绿色 ≥85% 已熟练 · 黄色 60–84% 需巩固 · 红色 &lt;60% 高危薄弱
            </p>
            <div className="space-y-3">
              {evaluation.blockStats.map((b) => {
                const barColor =
                  b.status === 'strong'
                    ? 'bg-emerald-500'
                    : b.status === 'consolidate'
                    ? 'bg-amber-400'
                    : 'bg-rose-500';
                const badgeCls =
                  b.status === 'strong'
                    ? 'bg-emerald-100 text-emerald-800'
                    : b.status === 'consolidate'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800';
                return (
                  <div key={b.blockId} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">
                        {b.blockId} {b.blockName}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500">
                          {b.earned}/{b.total} 分
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badgeCls}`}>
                          {b.percent}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${barColor}`} style={{ width: `${b.percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {(weakBlocks.length > 0 || consolidateBlocks.length > 0) && (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/60 p-4 text-xs">
                <div className="font-bold text-rose-900">定向补漏复练任务单：</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[...weakBlocks, ...consolidateBlocks].flatMap((b) =>
                    b.recommendedLessonIds.map((lId) => {
                      const info = findLessonMeta(lId);
                      if (!info || info.lesson.status !== 'ready') return null;
                      return (
                        <Link
                          key={`${b.blockId}-${lId}`}
                          to={`/lesson/${lId}`}
                          className="rounded-lg bg-white px-2.5 py-1 font-semibold text-teal-800 shadow-2xs hover:bg-teal-50"
                        >
                          回炉：{info.lesson.title.split('：')[0]} →
                        </Link>
                      );
                    })
                  )}
                  <button
                    type="button"
                    onClick={() => handleGenerateSmartExam(exam.level, 'weakness')}
                    className="rounded-lg bg-indigo-600 px-3 py-1 font-bold text-white hover:bg-indigo-700"
                  >
                    🎯 一键生成薄弱点突击卷 →
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* STAR Post-Exam Reflection Card */}
        <section className="rounded-3xl border border-indigo-200 bg-indigo-50/40 p-6">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-950">
              <Compass className="h-5 w-5 text-indigo-600" />
              <h2 className="text-base font-bold">STAR 考后复盘四格便签（点亮「STAR 复盘指挥官」勋章）</h2>
            </div>
            {reflectionSaved && (
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-700">
                已保存至学习档案！
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { key: 'S', label: 'S（哪类题卡壳了？）', ph: '例如：switch 穿透阅读题和 T2 的 long long 溢出' },
                { key: 'T', label: 'T（本次主要丢分原因）', ph: '例如：审题太快漏看数据范围、判断条件忘写等号' },
                { key: 'A', label: 'A（考前补漏行动计划）', ph: '例如：回看薄弱课时，把错题本用 PREP 讲 2 遍' },
                { key: 'R', label: 'R（下次模拟/正式考目标）', ph: '例如：下次冲刺 85 分以上，两道编程题都测完极值' },
              ] as const
            ).map((field) => (
              <div key={field.key} className="rounded-xl bg-white p-3">
                <label className="block text-xs font-bold text-indigo-800">{field.label}</label>
                <input
                  type="text"
                  value={reflection[field.key]}
                  onChange={(e) => {
                    setReflection((prev) => ({ ...prev, [field.key]: e.target.value }));
                    setReflectionSaved(false);
                  }}
                  placeholder={field.ph}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-400 focus:outline-none"
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (savedAttemptId) {
                  updateExamReflection(savedAttemptId, reflection);
                  setReflectionSaved(true);
                }
              }}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              保存考后复盘记录
            </button>
          </div>
        </section>

        {/* Detailed Answer Key */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="mb-4 text-base font-bold text-slate-900">全卷逐题解析与参考代码</h2>
          <div className="space-y-4">
            {[
              ...exam.sections.singleChoice.map((q, i) => ({
                ...q,
                label: `单选 ${i + 1}`,
                type: 'singleChoice' as const,
              })),
              ...exam.sections.trueFalse.map((q, i) => ({
                ...q,
                label: `判断 ${i + 1}`,
                type: 'trueFalse' as const,
              })),
            ].map((q) => {
              const ok = checkObjectiveAnswer(q, objectiveAnswers[q.id]);
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 text-xs ${
                    ok ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      {ok ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600" />
                      )}
                      {q.label}（{ok ? `+${q.score}` : '0'} / {q.score} 分）
                    </span>
                    <span className="font-mono text-slate-500">
                      标准答案：
                      {typeof q.answer === 'boolean' ? (q.answer ? '正确' : '错误') : q.answer}
                    </span>
                  </div>
                  <p className="mt-1.5 text-slate-700">{q.explanation}</p>
                </div>
              );
            })}

            {exam.sections.coding.map((c) => (
              <div key={c.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {c.title}（本次核验：{codingScores[c.id] ?? 0} / {c.score} 分）
                  </span>
                  {c.externalOj && (
                    <a
                      href={c.externalOj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {c.externalOj.label}
                    </a>
                  )}
                </div>
                <CodeBlock code={c.referenceCode} title={`${c.title} · 参考代码（C++11）`} compact />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleBackToLobby}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                返回考场大厅
              </button>
              <button
                type="button"
                onClick={() => handleGenerateSmartExam(exam.level, 'balanced')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100"
              >
                <Dices className="h-3.5 w-3.5" />
                <span>一键再生成全新一套卷</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhase('intro');
                  setObjectiveAnswers({});
                  setCodingScores({});
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重考本套卷</span>
              </button>
            </div>
            <Link
              to="/diagnostics"
              className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700"
            >
              前往诊断与错题本中心 →
            </Link>
          </div>
        </section>
      </div>
    );
  }

  // Phase 2: Active Exam Room
  const allObjIds = [
    ...exam.sections.singleChoice.map((q) => q.id),
    ...exam.sections.trueFalse.map((q) => q.id),
  ];
  const answeredObjCount = allObjIds.filter((id) => objectiveAnswers[id] !== undefined).length;
  const lowTime = remainingSec <= 15 * 60;

  return (
    <div className="space-y-4">
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:top-16">
        <div>
          <div className="text-sm font-extrabold text-slate-900">{exam.title}</div>
          <div className="text-xs text-slate-500">
            客观题已答 {answeredObjCount} / {allObjIds.length} 题 · 编程题 2 题
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-extrabold ${
              lowTime ? 'bg-rose-100 text-rose-700' : 'bg-indigo-50 text-indigo-800'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatCountdown(remainingSec)}</span>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? '继续' : '暂停'}</span>
          </button>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-teal-700"
          >
            <Send className="h-3.5 w-3.5" />
            <span>交卷并生成诊断</span>
          </button>
        </div>
      </div>

      {lowTime && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-medium text-rose-800">
          <AlertTriangle className="h-4 w-4" />
          <span>温和提醒：距离模拟考结束不足 15 分钟啦，请抓紧核查漏选题与编程自评得分！</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-3">
          <div className="inline-flex rounded-xl bg-white p-1 text-xs font-bold shadow-2xs ring-1 ring-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab('sc')}
              className={`rounded-lg px-4 py-2 ${
                activeTab === 'sc' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              一、单选题（15 × 2 分）
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tf')}
              className={`rounded-lg px-4 py-2 ${
                activeTab === 'tf' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              二、判断题（10 × 2 分）
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`rounded-lg px-4 py-2 ${
                activeTab === 'code' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              三、编程题（2 × 25 分）
            </button>
          </div>

          {activeTab === 'sc' &&
            exam.sections.singleChoice.map((q, idx) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-700">
                    单选题 第 {idx + 1} 题（{q.score} 分）
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlag(q.id)}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ${
                      flagged[q.id]
                        ? 'bg-amber-100 text-amber-800'
                        : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Flag className="h-3 w-3" />
                    <span>{flagged[q.id] ? '已标存疑' : '标记存疑'}</span>
                  </button>
                </div>

                <div className="space-y-2 text-sm leading-relaxed text-slate-800">
                  {q.stem.split(/```cpp\n([\s\S]*?)```/).map((part, pIdx) =>
                    pIdx % 2 === 1 ? (
                      <CodeBlock key={pIdx} code={part.trim()} compact title="阅读程序" />
                    ) : (
                      <div key={pIdx} dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(part) }} />
                    )
                  )}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const letter = opt.trim().charAt(0);
                    const selected = objectiveAnswers[q.id] === letter;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setObjectiveAnswers((prev) => ({ ...prev, [q.id]: letter }))}
                        className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                          selected
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500'
                            : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

          {activeTab === 'tf' &&
            exam.sections.trueFalse.map((q, idx) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-700">
                    判断题 第 {idx + 1} 题（{q.score} 分）
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlag(q.id)}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ${
                      flagged[q.id]
                        ? 'bg-amber-100 text-amber-800'
                        : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Flag className="h-3 w-3" />
                    <span>{flagged[q.id] ? '已标存疑' : '标记存疑'}</span>
                  </button>
                </div>

                <div
                  className="text-sm leading-relaxed text-slate-800"
                  dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(q.stem) }}
                />

                <div className="mt-3 flex gap-3">
                  {[
                    { label: '正确（√）', value: true },
                    { label: '错误（×）', value: false },
                  ].map((choice) => (
                    <button
                      key={choice.label}
                      type="button"
                      onClick={() =>
                        setObjectiveAnswers((prev) => ({ ...prev, [q.id]: choice.value }))
                      }
                      className={`rounded-xl border px-5 py-2 text-sm font-semibold ${
                        objectiveAnswers[q.id] === choice.value
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

          {activeTab === 'code' &&
            exam.sections.coding.map((c) => (
              <div
                key={c.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {c.title}（{c.score} 分）
                  </h3>
                  <span className="rounded-full bg-teal-50 px-3 py-0.5 text-xs font-bold text-teal-800">
                    请在本地小熊猫 C++ / Dev-C++ 编写运行
                  </span>
                </div>
                <div
                  className="mt-3 space-y-2 text-sm leading-7 text-slate-700"
                  dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(c.description) }}
                />
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2 text-xs text-amber-950">
                  <strong>数据范围提醒：</strong>
                  {c.constraintsHint}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {c.samples.map((smp, sIdx) => (
                    <div key={sIdx} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                      <div className="mb-1.5 font-bold text-slate-700">样例 {sIdx + 1}</div>
                      <div className="grid grid-cols-2 gap-2">
                        <pre className="rounded bg-white p-2 font-mono">{smp.input}</pre>
                        <pre className="rounded bg-white p-2 font-mono text-emerald-800">{smp.output}</pre>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                  <div className="mb-2 text-xs font-bold text-indigo-950">
                    完成 Dev-C++ 测试后，请学生自评或家长协助按测试点档位录分：
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {c.rubric.map((r) => {
                      const active = (codingScores[c.id] ?? -1) === r.points;
                      return (
                        <button
                          key={r.points}
                          type="button"
                          onClick={() => setCodingScores((prev) => ({ ...prev, [c.id]: r.points }))}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                            active
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                          }`}
                        >
                          {r.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-36 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <h3 className="text-xs font-extrabold text-slate-800">答题卡导航</h3>
            <div className="mt-3 space-y-3 text-xs">
              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-slate-500">单选题 (1–15)</div>
                <div className="grid grid-cols-5 gap-1.5">
                  {exam.sections.singleChoice.map((q, i) => {
                    const ans = objectiveAnswers[q.id] !== undefined;
                    const flg = flagged[q.id];
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActiveTab('sc');
                          setTimeout(() => {
                            document
                              .getElementById(`q-${q.id}`)
                              ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }, 40);
                        }}
                        className={`rounded-lg py-1.5 font-mono text-xs font-bold ${
                          flg
                            ? 'bg-amber-200 text-amber-950'
                            : ans
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-slate-500">判断题 (1–10)</div>
                <div className="grid grid-cols-5 gap-1.5">
                  {exam.sections.trueFalse.map((q, i) => {
                    const ans = objectiveAnswers[q.id] !== undefined;
                    const flg = flagged[q.id];
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActiveTab('tf');
                          setTimeout(() => {
                            document
                              .getElementById(`q-${q.id}`)
                              ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }, 40);
                        }}
                        className={`rounded-lg py-1.5 font-mono text-xs font-bold ${
                          flg
                            ? 'bg-amber-200 text-amber-950'
                            : ans
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-slate-500">编程题 (2 题)</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {exam.sections.coding.map((c, i) => {
                    const scored = codingScores[c.id] !== undefined;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setActiveTab('code')}
                        className={`rounded-lg py-1.5 text-xs font-bold ${
                          scored ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        T{i + 1} {scored ? `(${codingScores[c.id]}分)` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-teal-600" /> 已答
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-amber-300" /> 存疑
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-slate-200" /> 未答
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
