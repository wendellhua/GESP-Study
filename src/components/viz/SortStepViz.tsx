import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BarChart3, Pause, Play, RotateCcw } from 'lucide-react';

type SortAlgo = 'bubble' | 'selection' | 'insertion';

interface SortFrame {
  arr: number[];
  comparing: number[];
  swapped: number[];
  sortedIndices: number[];
  comparisons: number;
  swaps: number;
  note: string;
}

const INITIAL_DATA = [38, 15, 52, 24, 15, 45];

function generateFrames(algo: SortAlgo, source: number[]): SortFrame[] {
  const a = [...source];
  const n = a.length;
  const frames: SortFrame[] = [
    {
      arr: [...a],
      comparing: [],
      swapped: [],
      sortedIndices: [],
      comparisons: 0,
      swaps: 0,
      note: '初始乱序队列准备完毕！点击「单步」或「自动播放」观察排序过程。',
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  if (algo === 'bubble') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let didSwap = false;
      for (let j = 0; j < n - 1 - i; j++) {
        comparisons++;
        frames.push({
          arr: [...a],
          comparing: [j, j + 1],
          swapped: [],
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: `第 ${i + 1} 趟：比较相邻元素 a[${j}]=${a[j]} 与 a[${j + 1}]=${a[j + 1]}。`,
        });
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps++;
          didSwap = true;
          frames.push({
            arr: [...a],
            comparing: [],
            swapped: [j, j + 1],
            sortedIndices: [...sorted],
            comparisons,
            swaps,
            note: `左边更大！交换 a[${j}] 和 a[${j + 1}]，大泡泡继续往右冒！`,
          });
        }
      }
      sorted.push(n - 1 - i);
      if (!didSwap) {
        for (let k = 0; k < n; k++) if (!sorted.includes(k)) sorted.push(k);
        frames.push({
          arr: [...a],
          comparing: [],
          swapped: [],
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: '本趟零交换，说明已经完全有序，冒泡排序提前结束！',
        });
        break;
      }
    }
    if (sorted.length < n) {
      frames.push({
        arr: [...a],
        comparing: [],
        swapped: [],
        sortedIndices: Array.from({ length: n }, (_, idx) => idx),
        comparisons,
        swaps,
        note: '冒泡排序全部完成！（相同数值 15 相对前后顺序未打乱 → 稳定排序！）',
      });
    }
  } else if (algo === 'selection') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        comparisons++;
        frames.push({
          arr: [...a],
          comparing: [minIdx, j],
          swapped: [],
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: `第 ${i + 1} 轮找剩余最小值：当前最小 a[${minIdx}]=${a[minIdx]}，对比 a[${j}]=${a[j]}。`,
        });
        if (a[j] < a[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [a[i], a[minIdx]] = [a[minIdx], a[i]];
        swaps++;
        frames.push({
          arr: [...a],
          comparing: [],
          swapped: [i, minIdx],
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: `找到剩余最小值 ${a[i]}，一步跨距交换放到位置 a[${i}]！`,
        });
      }
      sorted.push(i);
    }
    frames.push({
      arr: [...a],
      comparing: [],
      swapped: [],
      sortedIndices: Array.from({ length: n }, (_, idx) => idx),
      comparisons,
      swaps,
      note: '选择排序完成！交换次数最少，但跨距交换可能打乱相同数先后顺序（不稳定排序）。',
    });
  } else {
    // insertion sort
    const sorted = [0];
    for (let i = 1; i < n; i++) {
      const key = a[i];
      let j = i - 1;
      frames.push({
        arr: [...a],
        comparing: [i],
        swapped: [],
        sortedIndices: [...sorted],
        comparisons,
        swaps,
        note: `摸起新牌 key = a[${i}] = ${key}，准备向左插入已排好的有序扑克区！`,
      });
      while (j >= 0 && a[j] > key) {
        comparisons++;
        a[j + 1] = a[j];
        swaps++;
        frames.push({
          arr: [...a],
          comparing: [j],
          swapped: [j + 1],
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          note: `a[${j}]=${a[j]} 比 ${key} 大，往右挪一格腾位置！`,
        });
        j--;
      }
      if (j >= 0) comparisons++;
      a[j + 1] = key;
      sorted.push(i);
      frames.push({
        arr: [...a],
        comparing: [],
        swapped: [j + 1],
        sortedIndices: [...sorted],
        comparisons,
        swaps,
        note: `把新牌 ${key} 稳稳插进位置 a[${j + 1}]！前 ${i + 1} 张牌全部有序。`,
      });
    }
    frames.push({
      arr: [...a],
      comparing: [],
      swapped: [],
      sortedIndices: Array.from({ length: n }, (_, idx) => idx),
      comparisons,
      swaps,
      note: '插入排序全部完成！（严格只把 > key 的往后挪，相等不越过 → 稳定排序！）',
    });
  }

  return frames;
}

export function SortStepViz({ preset }: { preset?: string }) {
  const initialAlgo: SortAlgo =
    preset === 'selection' || preset === 'insertion' ? preset : 'bubble';
  const [algo, setAlgo] = useState<SortAlgo>(initialAlgo);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => generateFrames(algo, INITIAL_DATA), [algo]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];
  const maxVal = Math.max(...INITIAL_DATA);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((s) => Math.min(frames.length - 1, s + 1));
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, frames.length]);

  const switchAlgo = (next: SortAlgo) => {
    setPlaying(false);
    setAlgo(next);
    setStepIdx(0);
  };

  const algoMeta: Record<SortAlgo, { name: string; stable: string }> = {
    bubble: { name: '冒泡排序', stable: '稳定 · O(n²)' },
    selection: { name: '选择排序', stable: '不稳定 · O(n²)' },
    insertion: { name: '插入排序', stable: '稳定 · O(n²)' },
  };

  return (
    <div className="my-5 rounded-2xl border border-teal-200 bg-gradient-to-br from-white to-teal-50/50 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-teal-600" />
          <h4 className="text-base font-bold text-slate-800">
            排序动画实验室：三大基础排序分步对比
          </h4>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          {(['bubble', 'selection', 'insertion'] as SortAlgo[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => switchAlgo(k)}
              className={`rounded-md px-3 py-1 transition ${
                algo === k
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {algoMeta[k].name}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700">
          {algoMeta[algo].name}（{algoMeta[algo].stable}）
        </span>
        <div className="flex gap-3 font-mono">
          <span>
            比较次数：<strong className="text-slate-900">{frame.comparisons}</strong>
          </span>
          <span>
            交换/挪动：<strong className="text-teal-700">{frame.swaps}</strong>
          </span>
          <span>
            进度：{stepIdx + 1} / {frames.length}
          </span>
        </div>
      </div>

      {/* Bar chart visualization */}
      <div className="flex h-48 items-end justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 pb-4 pt-6">
        {frame.arr.map((val, idx) => {
          const isSwapped = frame.swapped.includes(idx);
          const isComp = frame.comparing.includes(idx);
          const isSorted = frame.sortedIndices.includes(idx);
          const barColor = isSwapped
            ? 'bg-rose-500 text-white'
            : isComp
            ? 'bg-amber-400 text-amber-950'
            : isSorted
            ? 'bg-emerald-500 text-white'
            : 'bg-sky-500 text-white';

          const heightPct = Math.max(20, Math.round((val / maxVal) * 100));

          return (
            <div key={idx} className="flex h-full w-12 flex-col items-center justify-end">
              <div
                className={`flex w-full items-start justify-center rounded-t-lg pt-1.5 font-mono text-xs font-extrabold transition-all duration-300 ${barColor}`}
                style={{ height: `${heightPct}%` }}
              >
                {val}
              </div>
              <span className="mt-1 font-mono text-[10px] text-slate-400">a[{idx}]</span>
            </div>
          );
        })}
      </div>

      {/* Legend + Note */}
      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
        <div className="mb-1.5 flex flex-wrap gap-3 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-sky-500" /> 待排序
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-amber-400" /> 正在比较
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-rose-500" /> 发生交换/挪动
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-emerald-500" /> 已归位有序
          </span>
        </div>
        <p className="font-medium text-slate-800">{frame.note}</p>
      </div>

      {/* Controls */}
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
          <span>重置</span>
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
            <span>{playing ? '暂停播放' : '自动演示'}</span>
          </button>

          <button
            type="button"
            disabled={stepIdx >= frames.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40"
          >
            <span>单步前进</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
