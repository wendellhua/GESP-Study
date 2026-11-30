import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw, Table2 } from 'lucide-react';

const ITEMS = [
  { id: 1, name: '宝石A', w: 2, v: 3 },
  { id: 2, name: '魔杖B', w: 3, v: 4 },
  { id: 3, name: '圣杯C', w: 4, v: 5 },
  { id: 4, name: '星冠D', w: 5, v: 8 },
];
const CAP = 7;

interface DpFrame {
  table: number[][];
  curI: number;
  curJ: number;
  depSkip: [number, number] | null;
  depTake: [number, number] | null;
  formula: string;
}

function buildDpFrames(): DpFrame[] {
  const n = ITEMS.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(CAP + 1).fill(0));
  const frames: DpFrame[] = [
    {
      table: dp.map((r) => [...r]),
      curI: 0,
      curJ: 0,
      depSkip: null,
      depTake: null,
      formula: '第 0 行（0 件宝物）全部价值为 0！点击「单步」看每件宝物如何按“不选 vs 选”填满决策表！',
    },
  ];

  for (let i = 1; i <= n; i++) {
    const item = ITEMS[i - 1];
    for (let j = 0; j <= CAP; j++) {
      const skipVal = dp[i - 1][j];
      if (j < item.w) {
        dp[i][j] = skipVal;
        frames.push({
          table: dp.map((r) => [...r]),
          curI: i,
          curJ: j,
          depSkip: [i - 1, j],
          depTake: null,
          formula: `考虑 ${item.name}(重${item.w},值${item.v})，当前背包容量 j=${j} < ${item.w} 装不下 → 直接照抄上方 dp[${i - 1}][${j}] = ${skipVal}。`,
        });
      } else {
        const takeVal = dp[i - 1][j - item.w] + item.v;
        dp[i][j] = Math.max(skipVal, takeVal);
        frames.push({
          table: dp.map((r) => [...r]),
          curI: i,
          curJ: j,
          depSkip: [i - 1, j],
          depTake: [i - 1, j - item.w],
          formula: `考虑 ${item.name}(重${item.w},值${item.v})，容量 j=${j}：max(不选 dp[${i - 1}][${j}]=${skipVal}, 选 dp[${i - 1}][${j - item.w}]+${item.v}=${takeVal}) = ${dp[i][j]}！`,
        });
      }
    }
  }
  return frames;
}

export function DpTableViz() {
  const frames = useMemo(() => buildDpFrames(), []);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => s + 1), 420);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, frames.length]);

  return (
    <div className="my-5 rounded-2xl border border-emerald-200 bg-gradient-to-br from-white to-emerald-50/50 p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Table2 className="h-5 w-5 text-emerald-600" />
          <h4 className="text-base font-bold text-slate-800">
            0-1 背包动态规划填表实验室（背包总容量 W = {CAP}）
          </h4>
        </div>
        <span className="font-mono text-xs text-slate-500">
          填表进度：{stepIdx + 1} / {frames.length}
        </span>
      </div>

      {/* Items preview */}
      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        {ITEMS.map((it) => (
          <span
            key={it.id}
            className={`rounded-lg border px-2.5 py-1 font-medium ${
              frame.curI === it.id
                ? 'border-emerald-500 bg-emerald-100 font-bold text-emerald-900'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {it.name}：重 {it.w} / 值 {it.v}
          </span>
        ))}
      </div>

      {/* DP Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
        <table className="w-full border-collapse text-center font-mono text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-500">
              <th className="border border-slate-200 px-2 py-1.5 text-left font-sans">前 i 件 \ 容量 j</th>
              {Array.from({ length: CAP + 1 }, (_, j) => (
                <th key={j} className="border border-slate-200 px-2 py-1.5">
                  j={j}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {frame.table.map((row, i) => (
              <tr key={i}>
                <td className="border border-slate-200 bg-slate-50 px-2 py-1.5 text-left font-sans text-[11px] font-bold text-slate-700">
                  {i === 0 ? 'i=0 (无宝物)' : `i=${i} (${ITEMS[i - 1].name})`}
                </td>
                {row.map((val, j) => {
                  const isCur = frame.curI === i && frame.curJ === j;
                  const isSkip = frame.depSkip && frame.depSkip[0] === i && frame.depSkip[1] === j;
                  const isTake = frame.depTake && frame.depTake[0] === i && frame.depTake[1] === j;
                  const cellCls = isCur
                    ? 'bg-emerald-600 text-white font-black ring-2 ring-emerald-300'
                    : isTake
                    ? 'bg-amber-200 text-amber-950 font-extrabold'
                    : isSkip
                    ? 'bg-sky-200 text-sky-950 font-extrabold'
                    : 'text-slate-700';

                  return (
                    <td
                      key={j}
                      className={`border border-slate-200 px-2 py-2 transition-colors ${cellCls}`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs">
        <div className="mb-1.5 flex flex-wrap gap-3 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-emerald-600" /> 当前计算格 dp[i][j]
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-sky-300" /> 不选来源 dp[i-1][j]
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-amber-300" /> 选它来源 dp[i-1][j-w]
          </span>
        </div>
        <p className="font-semibold text-slate-800">{frame.formula}</p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重置填表</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= frames.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? '暂停' : '自动填表'}</span>
          </button>
          <button
            type="button"
            disabled={stepIdx >= frames.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
          >
            <span>填下一格</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
