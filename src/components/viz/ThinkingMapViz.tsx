import { useState } from 'react';
import { AlertCircle, CheckCircle2, GitBranch } from 'lucide-react';

interface BranchRule {
  id: string;
  label: string;
  code: string;
  result: string;
  test: (score: number) => boolean;
}

const GOOD_BRANCHES: BranchRule[] = [
  { id: 'b1', label: '优秀档', code: 'if (score >= 90)', result: '输出：优秀 ⭐', test: (s) => s >= 90 },
  {
    id: 'b2',
    label: '合格档',
    code: 'else if (score >= 60)',
    result: '输出：合格 👍',
    test: (s) => s >= 60 && s < 90,
  },
  { id: 'b3', label: '加油档', code: 'else', result: '输出：继续加油 💪', test: (s) => s < 60 },
];

const BUGGY_BRANCHES: BranchRule[] = [
  { id: 'w1', label: '优秀档（漏等号！）', code: 'if (score > 90)', result: '输出：优秀 ⭐', test: (s) => s > 90 },
  {
    id: 'w2',
    label: '合格档（漏了 60 和 90！）',
    code: 'if (score > 60 && score < 90)',
    result: '输出：合格 👍',
    test: (s) => s > 60 && s < 90,
  },
  {
    id: 'w3',
    label: '加油档（也漏了 60！）',
    code: 'if (score < 60)',
    result: '输出：继续加油 💪',
    test: (s) => s < 60,
  },
];

const QUICK_SCORES = [59, 60, 75, 89, 90, 100];

export function ThinkingMapViz() {
  const [mode, setMode] = useState<'good' | 'buggy'>('good');
  const [score, setScore] = useState<number>(60);

  const branches = mode === 'good' ? GOOD_BRANCHES : BUGGY_BRANCHES;
  const matched = branches.filter((b) => b.test(score));

  return (
    <div className="my-5 rounded-2xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50/40 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-5 w-5 text-indigo-600" />
          <h4 className="text-base font-bold text-slate-800">互动逻辑树：切蛋糕法则（不重不漏检查器）</h4>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode('good')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'good' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            正确切法（不重不漏）
          </button>
          <button
            type="button"
            onClick={() => setMode('buggy')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'buggy' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            漏洞切法（漏掉等号！）
          </button>
        </div>
      </div>

      {/* Input score selector */}
      <div className="mb-4 rounded-xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-slate-700">
            输入测试成绩 <code className="inline-code">score = {score}</code>（点一点临界值试试！）
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_SCORES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScore(s)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  score === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-indigo-100'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
      </div>

      {/* Tree root -> branches */}
      <div className="flex flex-col items-center">
        <div className="rounded-xl border-2 border-indigo-400 bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-xs">
          塔尖入口：输入成绩 score = {score}
        </div>
        <div className="h-5 w-0.5 bg-indigo-300" />
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
          {branches.map((branch) => {
            const active = branch.test(score);
            return (
              <div
                key={branch.id}
                className={`rounded-xl border-2 p-3.5 transition-all ${
                  active
                    ? 'border-teal-500 bg-teal-50/80 shadow-sm ring-2 ring-teal-200'
                    : 'border-slate-200 bg-white/80 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{branch.label}</span>
                  {active && (
                    <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                      命中！
                    </span>
                  )}
                </div>
                <div className="mt-2 rounded bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-teal-300">
                  {branch.code}
                </div>
                <div className="mt-2 text-xs font-medium text-slate-700">{branch.result}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MECE verdict banner */}
      <div
        className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${
          matched.length === 1
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
            : 'border-rose-300 bg-rose-50 text-rose-900'
        }`}
      >
        {matched.length === 1 ? (
          <>
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              <strong>检查通过（不重不漏）</strong>：当 <code className="inline-code">score = {score}</code> 时，恰好命中 <strong>1</strong> 条分支（{matched[0].label}）。
            </span>
          </>
        ) : (
          <>
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>
              <strong>发现切蛋糕漏洞！</strong>当 <code className="inline-code">score = {score}</code> 时，竟然有 <strong>0</strong> 个分支认领它——临界值掉进缝隙里啦！记得补上 <code className="inline-code">&gt;=</code> 或使用 <code className="inline-code">else if / else</code>！
            </span>
          </>
        )}
      </div>
    </div>
  );
}
