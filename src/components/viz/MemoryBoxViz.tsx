import { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles, AlertTriangle } from 'lucide-react';

interface StepSnapshot {
  code: string;
  explain: string;
  a: number;
  b: number;
  t: number | null;
  highlight: Array<'a' | 'b' | 't'>;
  lostOldValue?: boolean;
}

const WRONG_STEPS: StepSnapshot[] = [
  {
    code: 'int a = 3, b = 8;',
    explain: '初始状态：盒子 a 装着 3 颗红宝石，盒子 b 装着 8 颗蓝宝石。',
    a: 3,
    b: 8,
    t: null,
    highlight: ['a', 'b'],
  },
  {
    code: 'a = b; // 直接把 b 装进 a',
    explain: '糟糕！a 原来的 3 被 8 直接覆盖抹掉了，现在两个盒子里都是 8！',
    a: 8,
    b: 8,
    t: null,
    highlight: ['a'],
    lostOldValue: true,
  },
  {
    code: 'b = a; // 再把 a 装进 b',
    explain: '因为 a 早就变成 8 了，所以 b 依然是 8——3 颗红宝石彻底找不回来了！',
    a: 8,
    b: 8,
    t: null,
    highlight: ['b'],
    lostOldValue: true,
  },
];

const RIGHT_STEPS: StepSnapshot[] = [
  {
    code: 'int a = 3, b = 8;',
    explain: '初始状态：盒子 a = 3，盒子 b = 8。我们准备请出第三个空盒子 t！',
    a: 3,
    b: 8,
    t: null,
    highlight: ['a', 'b'],
  },
  {
    code: 'int t = a; // 第1步：先把 a 备份到空盒 t',
    explain: '稳妥！把 3 复制一份放进空盒 t 保管起来，这样一会儿不怕被覆盖。',
    a: 3,
    b: 8,
    t: 3,
    highlight: ['t'],
  },
  {
    code: 'a = b; // 第2步：放心地把 b 装进 a',
    explain: '现在可以把 b 里的 8 装进 a 了！虽然 a 里的旧值被覆盖，但 t 还存着 3！',
    a: 8,
    b: 8,
    t: 3,
    highlight: ['a'],
  },
  {
    code: 'b = t; // 第3步：把备份 t 倒回给 b',
    explain: '完美通关！现在 a = 8、b = 3，两盒宝石毫发无损地完成了交换！',
    a: 8,
    b: 3,
    t: 3,
    highlight: ['b'],
  },
];

export function MemoryBoxViz() {
  const [mode, setMode] = useState<'right' | 'wrong'>('right');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = mode === 'right' ? RIGHT_STEPS : WRONG_STEPS;
  const current = steps[stepIdx];

  const switchMode = (next: 'right' | 'wrong') => {
    setMode(next);
    setStepIdx(0);
  };

  return (
    <div className="my-5 rounded-2xl border border-teal-200 bg-gradient-to-br from-white to-teal-50/50 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-teal-600" />
          <h4 className="text-base font-bold text-slate-800">互动实验室：内存收纳盒赋值与交换</h4>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => switchMode('right')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'right' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            正确三步交换（借空盒 t）
          </button>
          <button
            type="button"
            onClick={() => switchMode('wrong')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'wrong' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            错误直接赋值（对比看翻车）
          </button>
        </div>
      </div>

      {/* Boxes */}
      <div className="grid grid-cols-3 gap-4 py-4">
        {[
          { key: 'a' as const, label: '盒子 a（红宝石）', val: current.a, color: 'rose' },
          { key: 'b' as const, label: '盒子 b（蓝宝石）', val: current.b, color: 'sky' },
          { key: 't' as const, label: '临时空盒 t', val: current.t, color: 'amber' },
        ].map((box) => {
          const isHot = current.highlight.includes(box.key);
          const hidden = mode === 'wrong' && box.key === 't';
          return (
            <div
              key={box.key}
              className={`flex flex-col items-center justify-center rounded-xl border-2 p-4 transition-all duration-300 ${
                hidden
                  ? 'border-dashed border-slate-200 bg-slate-50/50 opacity-40'
                  : isHot
                  ? 'scale-[1.03] border-teal-500 bg-white shadow-md ring-2 ring-teal-200'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className="text-xs font-medium text-slate-500">{box.label}</span>
              <div
                className={`mt-2 flex h-14 w-14 items-center justify-center rounded-xl font-mono text-2xl font-bold ${
                  box.val === null
                    ? 'bg-slate-100 text-slate-400'
                    : box.color === 'rose'
                    ? 'bg-rose-100 text-rose-700'
                    : box.color === 'sky'
                    ? 'bg-sky-100 text-sky-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {box.val === null ? '空' : box.val}
              </div>
              <span className="mt-1.5 font-mono text-xs text-slate-400">int {box.key}</span>
            </div>
          );
        })}
      </div>

      {/* Current code & explanation */}
      <div
        className={`rounded-xl border p-3.5 text-sm ${
          current.lostOldValue
            ? 'border-rose-200 bg-rose-50 text-rose-900'
            : 'border-slate-200 bg-white text-slate-700'
        }`}
      >
        <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-teal-700">
          <span className="rounded bg-teal-100 px-2 py-0.5">
            第 {stepIdx + 1} / {steps.length} 步
          </span>
          <code className="text-slate-800">{current.code}</code>
        </div>
        <p className="flex items-start gap-1.5 leading-relaxed">
          {current.lostOldValue && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />}
          <span>{current.explain}</span>
        </p>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重新演示</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            上一步
          </button>
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-teal-700 disabled:opacity-40"
          >
            <span>执行下一步</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
