import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Eye,
  HelpCircle,
  Lightbulb,
  ListChecks,
  XCircle,
} from 'lucide-react';
import { findLessonMeta, loadExercisesByLessonId } from '@/services/contentLoader';
import { checkObjectiveAnswer } from '@/services/diagnostics';
import { renderInlineMarkdown } from '@/services/markdownParser';
import { CodeBlock } from '@/components/common/CodeBlock';
import { useStudyStore } from '@/store/useStudyStore';
import type { CodingProblem, LessonExercises } from '@/types/content';
import type { CodingCompletionStatus } from '@/types/progress';

function CodingWorkbenchCard({ problem }: { problem: CodingProblem }) {
  const { parentModeUnlocked, codingProgress, updateCodingProgress } = useStudyStore();
  const saved = codingProgress[problem.id];

  const [showStarCard, setShowStarCard] = useState(false);
  const [unlockedHints, setUnlockedHints] = useState(0);
  const [showRefCode, setShowRefCode] = useState(false);
  const [copiedSampleIdx, setCopiedSampleIdx] = useState<number | null>(null);

  const checkedItems = saved?.checkedItems || [];
  const status: CodingCompletionStatus = saved?.status || 'todo';

  const toggleChecklist = (idx: number) => {
    const next = checkedItems.includes(idx)
      ? checkedItems.filter((i) => i !== idx)
      : [...checkedItems, idx];
    updateCodingProgress(problem.id, status, next);
  };

  const setStatus = (nextStatus: CodingCompletionStatus) => {
    updateCodingProgress(problem.id, nextStatus, checkedItems);
  };

  const copySample = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSampleIdx(idx);
      setTimeout(() => setCopiedSampleIdx(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                problem.tier === 'challenge'
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-teal-100 text-teal-800'
              }`}
            >
              {problem.tier === 'challenge' ? '选做 · 星辰挑战题' : '必做 · 基础编程题'}
            </span>
            {status === 'ac' && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                已独立 AC
              </span>
            )}
            {status === 'sample_passed' && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                样例已通过
              </span>
            )}
          </div>
          <h3 className="text-lg font-extrabold text-slate-900">{problem.title}</h3>
        </div>

        {problem.externalOj && (
          <a
            href={problem.externalOj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{problem.externalOj.label}</span>
          </a>
        )}
      </div>

      {/* Problem statement */}
      <div
        className="mt-4 space-y-2 text-sm leading-7 text-slate-700"
        dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(problem.description) }}
      />

      {/* Constraints warning */}
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-medium text-amber-950">
        <strong>数据范围与防坑提醒：</strong>
        {problem.constraintsHint}
      </div>

      {/* Optional STAR Breakdown Origami Card (PRD §8.2 F2) */}
      {problem.starBreakdown && (
        <div className="mt-4 rounded-2xl border border-indigo-200 bg-indigo-50/50">
          <button
            type="button"
            onClick={() => setShowStarCard((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold text-indigo-900"
          >
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-indigo-600" />
              <span>第 0 步：先别急着敲代码！点击展开 30 秒「STAR 破案审题折纸卡」</span>
            </span>
            {showStarCard ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showStarCard && (
            <div className="grid grid-cols-1 gap-2 border-t border-indigo-100 p-4 text-xs sm:grid-cols-2">
              <div className="rounded-xl bg-white p-3">
                <span className="font-bold text-indigo-700">S 已知背景与范围：</span>
                <p className="mt-1 text-slate-700">{problem.starBreakdown.S}</p>
              </div>
              <div className="rounded-xl bg-white p-3">
                <span className="font-bold text-indigo-700">T 最终输出目标：</span>
                <p className="mt-1 text-slate-700">{problem.starBreakdown.T}</p>
              </div>
              <div className="rounded-xl bg-white p-3">
                <span className="font-bold text-indigo-700">A 算法行动步骤：</span>
                <p className="mt-1 text-slate-700">{problem.starBreakdown.A}</p>
              </div>
              <div className="rounded-xl bg-white p-3">
                <span className="font-bold text-indigo-700">R 样例与边界核验：</span>
                <p className="mt-1 text-slate-700">{problem.starBreakdown.R}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Samples */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {problem.samples.map((smp, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <div className="mb-2 flex items-center justify-between font-bold text-slate-700">
              <span>样例 {idx + 1}</span>
              {smp.input !== '（本题无输入）' && (
                <button
                  type="button"
                  onClick={() => copySample(smp.input, idx)}
                  className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-teal-700 shadow-2xs hover:bg-teal-50"
                >
                  {copiedSampleIdx === idx ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>已复制输入</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>复制样例输入</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="mb-1 text-[11px] text-slate-400">输入</div>
                <pre className="overflow-x-auto rounded-lg bg-white p-2 font-mono text-slate-800">
                  {smp.input}
                </pre>
              </div>
              <div>
                <div className="mb-1 text-[11px] text-slate-400">期望输出</div>
                <pre className="overflow-x-auto rounded-lg bg-white p-2 font-mono text-emerald-800">
                  {smp.output}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Starter template */}
      {problem.templateCode && (
        <div className="mt-4">
          <CodeBlock code={problem.templateCode} title="Dev-C++ / 小熊猫 C++ 起步代码骨架" compact />
        </div>
      )}

      {/* 3-level progressive anti-spoiler hints */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            <span>卡壳锦囊：渐进式提示（已解锁 {unlockedHints} / {problem.hints.length} 级）</span>
          </span>
          <button
            type="button"
            disabled={unlockedHints >= problem.hints.length}
            onClick={() => setUnlockedHints((n) => Math.min(problem.hints.length, n + 1))}
            className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-bold text-white hover:bg-amber-600 disabled:opacity-40"
          >
            {unlockedHints >= problem.hints.length ? '提示已全部展开' : `解锁第 ${unlockedHints + 1} 级提示`}
          </button>
        </div>
        {unlockedHints > 0 && (
          <div className="mt-3 space-y-2">
            {problem.hints.slice(0, unlockedHints).map((h, i) => (
              <div
                key={i}
                className="rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700"
                dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(h) }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Self-check checklist + status */}
      <div className="mt-4 rounded-2xl border border-teal-200 bg-teal-50/40 p-4">
        <div className="mb-2 text-xs font-bold text-teal-900">本地 IDE 自检清单</div>
        <p className="mb-2 text-[11px] leading-relaxed text-teal-800">
          勾选「样例通过」只代表下面这些公开样例。正式考试还会看断开、全相等、n=1 和溢出等边界。
        </p>
        <div className="space-y-2">
          {problem.selfCheckChecklist.map((item, idx) => (
            <label key={idx} className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={checkedItems.includes(idx)}
                onChange={() => toggleChecklist(idx)}
                className="h-4 w-4 rounded accent-teal-600"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-teal-100 pt-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600">记录本题进度：</span>
            {(
              [
                { id: 'todo', label: '未完成' },
                { id: 'sample_passed', label: '样例通过' },
                { id: 'ac', label: '独立 AC 完成！' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatus(opt.id)}
                className={`rounded-lg px-3 py-1 font-bold transition ${
                  status === opt.id
                    ? opt.id === 'ac'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-teal-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowRefCode((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>
              {showRefCode
                ? '收起参考代码'
                : parentModeUnlocked
                ? '查看参考代码（家长伴学已解锁）'
                : '我已尝试，对照参考代码'}
            </span>
          </button>
        </div>

        {showRefCode && (
          <div className="mt-3">
            <CodeBlock code={problem.referenceCode} title="参考代码（C++11 零警告标准实现）" compact />
          </div>
        )}
      </div>
    </div>
  );
}

export function PracticePage() {
  const { lessonId = '' } = useParams();
  const [exercises, setExercises] = useState<LessonExercises | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'objective' | 'coding'>('objective');
  const [submittedObjective, setSubmittedObjective] = useState(false);

  const meta = findLessonMeta(lessonId);
  const {
    practiceObjectiveAnswers,
    saveObjectiveAnswer,
    recordMistake,
  } = useStudyStore();

  const savedAnswers = practiceObjectiveAnswers[lessonId] || {};

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSubmittedObjective(false);
    loadExercisesByLessonId(lessonId)
      .then((res) => {
        if (active) {
          setExercises(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setExercises(null);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [lessonId]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
        正在载入 30 分钟闯关练习...
      </div>
    );
  }

  if (!exercises || !meta) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-bold text-slate-800">该课时练习暂未上线</h2>
        <Link
          to="/map"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
        >
          返回闯关地图
        </Link>
      </div>
    );
  }

  const handleSubmitObjective = () => {
    setSubmittedObjective(true);
    for (const q of exercises.objectiveQuestions) {
      const ok = checkObjectiveAnswer(q, savedAnswers[q.id]);
      if (!ok) {
        recordMistake({
          questionId: q.id,
          sourceType: 'practice',
          sourceId: lessonId,
          level: meta.levelInfo.level || 1,
          kpIds: q.kpIds,
          stem: q.stem,
          questionType: q.type,
          options: q.options,
          correctAnswer: q.answer,
          explanation: q.explanation,
        });
      }
    }
  };

  const correctCount = exercises.objectiveQuestions.filter((q) =>
    checkObjectiveAnswer(q, savedAnswers[q.id])
  ).length;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/lesson/${lessonId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>回到本课课堂讲义</span>
        </Link>
        <Link
          to="/diagnostics"
          className="text-xs font-semibold text-indigo-700 hover:underline"
        >
          查看错题本与能力诊断 →
        </Link>
      </div>

      <header className="rounded-3xl border border-teal-200 bg-white p-6 shadow-xs">
        <div className="text-xs font-bold text-teal-700">
          30 分钟分层闯关练习 · {meta.levelInfo.shortName}
        </div>
        <h1 className="mt-1 text-xl font-extrabold text-slate-900">{meta.lesson.title}</h1>
        <div className="mt-4 inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('objective')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 transition ${
              activeTab === 'objective'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ListChecks className="h-4 w-4" />
            <span>热身客观题（{exercises.objectiveQuestions.length} 题 · 10m）</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('coding')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 transition ${
              activeTab === 'coding'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="h-4 w-4" />
            <span>Dev-C++ 编程实战（{exercises.codingProblems.length} 题 · 15m）</span>
          </button>
        </div>
      </header>

      {/* Tab A: Objective auto-graded questions */}
      {activeTab === 'objective' && (
        <div className="space-y-4">
          {exercises.objectiveQuestions.map((q, idx) => {
            const val = savedAnswers[q.id];
            const isCorrect = submittedObjective ? checkObjectiveAnswer(q, val) : null;

            return (
              <div
                key={q.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs ${
                  isCorrect === true
                    ? 'border-emerald-300'
                    : isCorrect === false
                    ? 'border-rose-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-teal-700">
                    第 {idx + 1} 题 ·{' '}
                    {q.type === 'singleChoice'
                      ? '单选题'
                      : q.type === 'trueFalse'
                      ? '判断题'
                      : '代码填空题'}
                  </span>
                  <div className="flex gap-1">
                    {q.kpIds.map((kp) => (
                      <span
                        key={kp}
                        className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500"
                      >
                        {kp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Render stem (support embedded ```cpp blocks inside stem) */}
                <div className="space-y-2 text-sm leading-relaxed text-slate-800">
                  {q.stem.split(/```cpp\n([\s\S]*?)```/).map((part, pIdx) =>
                    pIdx % 2 === 1 ? (
                      <CodeBlock key={pIdx} code={part.trim()} compact title="阅读程序" />
                    ) : (
                      <div
                        key={pIdx}
                        dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(part) }}
                      />
                    )
                  )}
                </div>

                {/* Options / Input */}
                <div className="mt-4">
                  {q.type === 'singleChoice' && q.options && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const letter = opt.trim().charAt(0);
                        const selected = val === letter;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => saveObjectiveAnswer(lessonId, q.id, letter)}
                            className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                              selected
                                ? 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-500'
                                : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'trueFalse' && (
                    <div className="flex gap-3">
                      {[
                        { label: '正确（√）', value: true },
                        { label: '错误（×）', value: false },
                      ].map((choice) => (
                        <button
                          key={choice.label}
                          type="button"
                          onClick={() => saveObjectiveAnswer(lessonId, q.id, choice.value)}
                          className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                            val === choice.value
                              ? 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-500'
                              : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {choice.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {q.type === 'fillBlank' && (
                    <input
                      type="text"
                      value={typeof val === 'string' ? val : ''}
                      onChange={(e) => saveObjectiveAnswer(lessonId, q.id, e.target.value)}
                      placeholder="在这里输入缺失的代码关键字或符号..."
                      className="w-full max-w-md rounded-xl border border-slate-300 px-3.5 py-2 font-mono text-sm focus:border-teal-500 focus:outline-none"
                    />
                  )}
                </div>

                {/* Explanation after submission */}
                {submittedObjective && (
                  <div
                    className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-rose-200 bg-rose-50 text-rose-950'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>回答正确！</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" />
                          <span>
                            答错啦（已自动收录至错题本）｜ 正确答案：
                            <code className="ml-1 rounded bg-white px-1.5 py-0.5 font-mono">
                              {typeof q.answer === 'boolean' ? (q.answer ? '正确' : '错误') : q.answer}
                            </code>
                          </span>
                        </>
                      )}
                    </div>
                    <p>{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-white p-5">
            {submittedObjective ? (
              <div className="text-sm font-bold text-slate-900">
                客观热身得分：<span className="text-teal-700">{correctCount}</span> /{' '}
                {exercises.objectiveQuestions.length} 题
                {correctCount === exercises.objectiveQuestions.length
                  ? ' 🎉 全对啦！立刻去敲代码实战吧！'
                  : '（错题已自动收进错题本，复习时记得用 PREP 讲明白哦）'}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <HelpCircle className="h-4 w-4" />
                <span>做完所有热身题后点击批改，错题将自动收录到错题本。</span>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSubmitObjective}
                className="rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
              >
                {submittedObjective ? '重新判分' : '提交自动批改'}
              </button>
              {submittedObjective && (
                <button
                  type="button"
                  onClick={() => setActiveTab('coding')}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  下一步：Dev-C++ 编程实战 →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab B: Dev-C++ Coding Problems */}
      {activeTab === 'coding' && (
        <div className="space-y-5">
          {exercises.codingProblems.map((prob) => (
            <CodingWorkbenchCard key={prob.id} problem={prob} />
          ))}
        </div>
      )}
    </div>
  );
}
