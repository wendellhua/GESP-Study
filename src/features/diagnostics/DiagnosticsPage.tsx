import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareQuote,
  RotateCcw,
  Sparkles,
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
import { checkObjectiveAnswer } from '@/services/diagnostics';
import { renderInlineMarkdown } from '@/services/markdownParser';
import { CodeBlock } from '@/components/common/CodeBlock';
import { BADGE_CATALOG, useStudyStore } from '@/store/useStudyStore';
import type { MistakeRecord } from '@/types/progress';

function MistakeReviewCard({ record }: { record: MistakeRecord }) {
  const { markMistakeReviewCorrect, markMistakeReviewWrong, toggleMistakePrepSpoken } =
    useStudyStore();
  const [answer, setAnswer] = useState<string | boolean | undefined>(undefined);
  const [result, setResult] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [showPrep, setShowPrep] = useState(false);

  const handleCheck = () => {
    const ok = checkObjectiveAnswer(
      { type: record.questionType, answer: record.correctAnswer },
      answer
    );
    if (ok) {
      setResult('right');
      markMistakeReviewCorrect(record.questionId);
    } else {
      setResult('wrong');
      markMistakeReviewWrong(record.questionId);
    }
  };

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-xs ${
        record.mastered ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200'
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-teal-100 px-2 py-0.5 font-bold text-teal-800">
            L{record.level}
          </span>
          {record.kpIds.map((kp) => (
            <span key={kp} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
              {kp}
            </span>
          ))}
          <span className="text-slate-400">累计做错 {record.wrongCount} 次</span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-bold ${
            record.mastered
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {record.mastered ? '已攻克（连对 2 次）' : `连续答对 ${record.consecutiveCorrect}/2`}
        </span>
      </div>

      {/* Stem */}
      <div className="space-y-2 text-sm leading-relaxed text-slate-800">
        {record.stem.split(/```cpp\n([\s\S]*?)```/).map((part, idx) =>
          idx % 2 === 1 ? (
            <CodeBlock key={idx} code={part.trim()} compact title="错题程序" />
          ) : (
            <div key={idx} dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(part) }} />
          )
        )}
      </div>

      {/* Re-practice interaction */}
      <div className="mt-3">
        {record.questionType === 'singleChoice' && record.options && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {record.options.map((opt) => {
              const letter = opt.trim().charAt(0);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setAnswer(letter);
                    setResult('idle');
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-left text-xs font-medium ${
                    answer === letter
                      ? 'border-teal-600 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {record.questionType === 'trueFalse' && (
          <div className="flex gap-2">
            {[
              { label: '正确（√）', val: true },
              { label: '错误（×）', val: false },
            ].map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => {
                  setAnswer(c.val);
                  setResult('idle');
                }}
                className={`rounded-xl border px-4 py-1.5 text-xs font-semibold ${
                  answer === c.val
                    ? 'border-teal-600 bg-teal-50 text-teal-900'
                    : 'border-slate-200 bg-slate-50/50 text-slate-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        {record.questionType === 'fillBlank' && (
          <input
            type="text"
            value={typeof answer === 'string' ? answer : ''}
            onChange={(e) => {
              setAnswer(e.target.value);
              setResult('idle');
            }}
            placeholder="重新填写答案..."
            className="w-full max-w-sm rounded-xl border border-slate-300 px-3 py-1.5 font-mono text-xs"
          />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={answer === undefined}
            onClick={handleCheck}
            className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>提交复练验证</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPrep((v) => !v)}
            className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100"
          >
            <MessageSquareQuote className="h-3.5 w-3.5" />
            <span>PREP 小小讲师复盘卡</span>
          </button>
        </div>
      </div>

      {result !== 'idle' && (
        <div
          className={`mt-3 rounded-xl border p-3 text-xs ${
            result === 'right'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-rose-200 bg-rose-50 text-rose-950'
          }`}
        >
          <div className="mb-1 flex items-center gap-1.5 font-bold">
            {result === 'right' ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>复练答对！再连对 1 次就彻底攻克啦（已连对 2 次即自动归档）！</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-600" />
                <span>还是掉坑里啦！看看解析，再用 PREP 讲给爸爸妈妈听一遍～</span>
              </>
            )}
          </div>
          <p>{record.explanation}</p>
        </div>
      )}

      {/* PREP Feynman Spoken Card (PRD §8.2 F3) */}
      {showPrep && (
        <div className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs text-indigo-950">
          <div className="font-bold">用「小小讲师四句话」把这道错题讲给爸爸妈妈或自己听：</div>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-700">
            <li>
              <strong>P（结论）</strong>：“这道题的正确答案是{' '}
              <code className="inline-code">
                {typeof record.correctAnswer === 'boolean'
                  ? record.correctAnswer
                    ? '正确'
                    : '错误'
                  : record.correctAnswer}
              </code>
              。”
            </li>
            <li>
              <strong>R（理由）</strong>：“因为……”（用自己的大白话复述：{record.explanation}）
            </li>
            <li>
              <strong>E（举个小例子）</strong>：“比如我把数字换成 XXX 代进去算一遍……”
            </li>
            <li>
              <strong>P（再确认）</strong>：“所以我现在彻底明白，下次绝不会再掉这个坑啦！”
            </li>
          </ol>
          <label className="mt-3 inline-flex cursor-pointer items-center gap-2 font-bold text-indigo-800">
            <input
              type="checkbox"
              checked={Boolean(record.prepSpokenDone)}
              onChange={() => toggleMistakePrepSpoken(record.questionId)}
              className="h-4 w-4 rounded accent-indigo-600"
            />
            <span>我已对着家长/自己用四句话讲明白了！（解锁「PREP 金牌小讲师」勋章）</span>
          </label>
        </div>
      )}
    </div>
  );
}

export function DiagnosticsPage() {
  const { mistakes, examAttempts, earnedBadges } = useStudyStore();
  const [filter, setFilter] = useState<'active' | 'mastered' | 'all'>('active');

  const allMistakes = Object.values(mistakes);
  const filteredMistakes = allMistakes.filter((m) => {
    if (filter === 'active') return !m.mastered;
    if (filter === 'mastered') return m.mastered;
    return true;
  });

  const latestAttempt = examAttempts[0];
  const radarData = latestAttempt
    ? latestAttempt.blockStats.map((b) => ({
        subject: b.shortName,
        score: b.percent,
        fullMark: 100,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">能力诊断、错题本与勋章墙</h1>
        <p className="mt-1 text-sm text-slate-600">
          汇总全真模拟考雷达图、自动收录的课后与考场错题，以及成长勋章收藏。
        </p>
      </div>

      {/* Latest Exam Radar Overview */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">最新考级诊断快照</h2>
            <p className="text-xs text-slate-500">
              {latestAttempt
                ? `${latestAttempt.examTitle} · 总分 ${latestAttempt.totalScore} 分`
                : '尚未完成全真模拟考，完成一次即可绘制 7 维能力雷达图'}
            </p>
          </div>
          <Link
            to="/exam/l1-mock-01"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>去参加 L1 全真模拟考</span>
          </Link>
        </div>

        {latestAttempt ? (
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#334155', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar dataKey="score" stroke="#0d9488" fill="#14b8a6" fillOpacity={0.4} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 text-xs">
              {latestAttempt.blockStats.map((b) => (
                <div key={b.blockId} className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2">
                  <span className="font-semibold text-slate-700">
                    {b.blockId} {b.blockName}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      b.status === 'strong'
                        ? 'bg-emerald-100 text-emerald-700'
                        : b.status === 'consolidate'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {b.percent}%（{b.earned}/{b.total}分）
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center text-xs text-slate-500">
            完成第一场全真模拟考后，这里会自动展示你的官方考纲知识块能力雷达图与历次成长曲线！
          </div>
        )}
      </section>

      {/* Smart Mistake Book */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">智能错题本</h2>
            <p className="text-xs text-slate-500">
              同一道错题在复练中<strong>连续答对 2 次</strong>即自动标记为「已攻克」
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-white p-1 text-xs font-bold ring-1 ring-slate-200">
            {[
              { id: 'active' as const, label: `待攻克 (${allMistakes.filter((m) => !m.mastered).length})` },
              { id: 'mastered' as const, label: `已攻克 (${allMistakes.filter((m) => m.mastered).length})` },
              { id: 'all' as const, label: `全部 (${allMistakes.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`rounded-lg px-3 py-1.5 ${
                  filter === t.id ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {filteredMistakes.length > 0 ? (
          <div className="space-y-3">
            {filteredMistakes.map((rec) => (
              <MistakeReviewCard key={rec.questionId} record={rec} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            <Sparkles className="mx-auto mb-2 h-7 w-7 text-teal-500" />
            {filter === 'active'
              ? '太棒了，当前没有待攻克的错题！去刷课后练习或全真模拟考检验实力吧～'
              : '这里还没有错题记录。'}
          </div>
        )}
      </section>

      {/* Badge Wall */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          <h2 className="text-base font-bold text-slate-900">
            成长与系统思维勋章墙（已点亮 {earnedBadges.length} / {Object.keys(BADGE_CATALOG).length}）
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(BADGE_CATALOG).map(([id, badge]) => {
            const owned = earnedBadges.includes(id);
            return (
              <div
                key={id}
                className={`rounded-2xl border p-4 text-center transition ${
                  owned
                    ? 'border-amber-300 bg-gradient-to-b from-amber-50/90 to-white shadow-2xs'
                    : 'border-slate-200 bg-slate-50/70 opacity-55 grayscale'
                }`}
              >
                <div className="text-3xl">{badge.emoji}</div>
                <div className="mt-2 text-xs font-extrabold text-slate-900">{badge.title}</div>
                <p className="mt-1 text-[11px] leading-snug text-slate-500">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
