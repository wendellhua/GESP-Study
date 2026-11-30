import { useState } from 'react';
import { Binary, Lightbulb, Sparkles } from 'lucide-react';

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

type BitOp = '&' | '|' | '^' | '<<' | '>>';

function to8BitArray(n: number): number[] {
  const clamped = ((n % 256) + 256) % 256;
  return BIT_WEIGHTS.map((w) => ((clamped & w) !== 0 ? 1 : 0));
}

export function BinaryBitViz({ preset }: { preset?: string }) {
  const [tab, setTab] = useState<'lamps' | 'bitwise'>(
    preset === 'bitwise' ? 'bitwise' : 'lamps'
  );

  // Tab 1: 8 interactive lamps
  const [bits, setBits] = useState<number[]>([0, 0, 1, 0, 1, 0, 1, 0]); // 42

  // Tab 2: bitwise lab
  const [numA, setNumA] = useState(12); // 00001100
  const [numB, setNumB] = useState(10); // 00001010
  const [op, setOp] = useState<BitOp>('&');

  const decimalVal = bits.reduce((acc, b, idx) => acc + b * BIT_WEIGHTS[idx], 0);
  const binStr = bits.join('');
  const octStr = decimalVal.toString(8);
  const hexStr = decimalVal.toString(16).toUpperCase();

  const toggleBit = (idx: number) => {
    setBits((prev) => prev.map((b, i) => (i === idx ? (b === 1 ? 0 : 1) : b)));
  };

  const applyPresetDecimal = (val: number) => {
    setBits(to8BitArray(val));
  };

  // Compute Tab 2 result
  const shiftK = Math.min(4, Math.max(0, numB));
  const resultVal =
    op === '&'
      ? numA & numB
      : op === '|'
      ? numA | numB
      : op === '^'
      ? numA ^ numB
      : op === '<<'
      ? (numA << shiftK) & 255
      : numA >> shiftK;

  const bitsA = to8BitArray(numA);
  const bitsB = to8BitArray(op === '<<' || op === '>>' ? shiftK : numB);
  const bitsR = to8BitArray(resultVal);

  const opExplanation: Record<BitOp, string> = {
    '&': '按位与（&）：上下两位「都是 1」结果才亮 1，否则为 0！（常用于 x & 1 判奇偶）',
    '|': '按位或（|）：上下两位「只要有一个 1」结果就亮 1！',
    '^': '按位异或（^）：上下两位「不同为 1，相同为 0」！（神奇规律：a ^ a = 0，a ^ 0 = a）',
    '<<': `左移（<< ${shiftK}）：整体向左移动 ${shiftK} 格，右边补 0（相当于乘以 2 的 ${shiftK} 次方 = ${1 << shiftK}！）`,
    '>>': `右移（>> ${shiftK}）：整体向右移动 ${shiftK} 格，挤掉右边位（相当于整除 2 的 ${shiftK} 次方 = ${1 << shiftK}！）`,
  };

  return (
    <div className="my-5 rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/60 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Binary className="h-5 w-5 text-sky-600" />
          <h4 className="text-base font-bold text-slate-800">
            互动实验室：二进制开关灯 &amp; 位运算魔法台
          </h4>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setTab('lamps')}
            className={`rounded-md px-3 py-1 transition ${
              tab === 'lamps' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            8 盏灯泡 · 进制转换
          </button>
          <button
            type="button"
            onClick={() => setTab('bitwise')}
            className={`rounded-md px-3 py-1 transition ${
              tab === 'bitwise' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            位运算逐位实验
          </button>
        </div>
      </div>

      {tab === 'lamps' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>点击任意一盏灯泡开关（1=亮、0=灭），观察四种进制同步变化：</span>
            <div className="flex flex-wrap gap-1.5">
              {[0, 7, 10, 42, 100, 255].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => applyPresetDecimal(n)}
                  className="rounded-md bg-white px-2 py-0.5 font-mono font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-50"
                >
                  试试 {n}
                </button>
              ))}
            </div>
          </div>

          {/* 8 interactive lamps */}
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {bits.map((b, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => toggleBit(idx)}
                className={`flex flex-col items-center rounded-xl border-2 p-2.5 transition ${
                  b === 1
                    ? 'border-amber-400 bg-amber-50 text-amber-900 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="font-mono text-[10px] text-slate-400">
                  2^{7 - idx}
                </span>
                <Lightbulb
                  className={`my-1 h-5 w-5 ${
                    b === 1 ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                  }`}
                />
                <span className="font-mono text-lg font-black">{b}</span>
                <span className="mt-0.5 text-[11px] font-semibold">
                  位权 {BIT_WEIGHTS[idx]}
                </span>
              </button>
            ))}
          </div>

          {/* Live 4-base conversion readout */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-[11px] text-slate-500">二进制 (Base 2)</div>
              <div className="mt-1 font-mono text-base font-extrabold text-sky-700">{binStr}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-[11px] text-slate-500">十进制 (Base 10)</div>
              <div className="mt-1 font-mono text-base font-extrabold text-teal-700">{decimalVal}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-[11px] text-slate-500">八进制 (Base 8)</div>
              <div className="mt-1 font-mono text-base font-extrabold text-indigo-700">0{octStr}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-[11px] text-slate-500">十六进制 (Base 16)</div>
              <div className="mt-1 font-mono text-base font-extrabold text-purple-700">0x{hexStr}</div>
            </div>
          </div>

          {/* Expansion equation */}
          <div className="rounded-xl bg-white/90 px-3.5 py-2.5 text-xs text-slate-700 ring-1 ring-slate-200">
            <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-amber-500" />
            <strong>按权展开算式：</strong>
            <span className="font-mono">
              {bits.every((b) => b === 0)
                ? '0'
                : bits
                    .map((b, i) => (b === 1 ? `${BIT_WEIGHTS[i]}` : null))
                    .filter(Boolean)
                    .join(' + ')}{' '}
              = {decimalVal}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-xs">
            <label className="flex items-center gap-1.5 font-semibold text-slate-700">
              <span>整数 A：</span>
              <input
                type="number"
                min={0}
                max={255}
                value={numA}
                onChange={(e) => setNumA(Math.max(0, Math.min(255, Number(e.target.value) || 0)))}
                className="w-16 rounded-lg border border-slate-300 px-2 py-1 font-mono"
              />
            </label>

            <div className="inline-flex gap-1">
              {(['&', '|', '^', '<<', '>>'] as BitOp[]).map((symbol) => (
                <button
                  key={symbol}
                  type="button"
                  onClick={() => setOp(symbol)}
                  className={`rounded-lg px-2.5 py-1 font-mono font-bold ${
                    op === symbol
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-indigo-100'
                  }`}
                >
                  {symbol}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-1.5 font-semibold text-slate-700">
              <span>{op === '<<' || op === '>>' ? '移动位数 (0~4)：' : '整数 B：'}</span>
              <input
                type="number"
                min={0}
                max={op === '<<' || op === '>>' ? 4 : 255}
                value={op === '<<' || op === '>>' ? shiftK : numB}
                onChange={(e) => setNumB(Math.max(0, Math.min(255, Number(e.target.value) || 0)))}
                className="w-16 rounded-lg border border-slate-300 px-2 py-1 font-mono"
              />
            </label>
          </div>

          {/* Aligned 8-bit visual table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs">
            <table className="w-full text-center">
              <thead>
                <tr className="text-[10px] text-slate-400">
                  <th className="text-left">变量</th>
                  {BIT_WEIGHTS.map((w) => (
                    <th key={w} className="px-1 py-1">
                      {w}
                    </th>
                  ))}
                  <th className="text-right">十进制</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                <tr>
                  <td className="py-1.5 text-left font-bold text-slate-700">A</td>
                  {bitsA.map((b, i) => (
                    <td key={i} className="py-1">
                      <span
                        className={`inline-block w-6 rounded py-0.5 font-bold ${
                          b ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {b}
                      </span>
                    </td>
                  ))}
                  <td className="text-right font-bold text-slate-700">{numA}</td>
                </tr>

                {op !== '<<' && op !== '>>' && (
                  <tr>
                    <td className="py-1.5 text-left font-bold text-slate-700">B ({op})</td>
                    {bitsB.map((b, i) => (
                      <td key={i} className="py-1">
                        <span
                          className={`inline-block w-6 rounded py-0.5 font-bold ${
                            b ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {b}
                        </span>
                      </td>
                    ))}
                    <td className="text-right font-bold text-slate-700">{numB}</td>
                  </tr>
                )}

                <tr className="border-t-2 border-indigo-200">
                  <td className="py-2 text-left font-extrabold text-teal-700">
                    结果 ({op})
                  </td>
                  {bitsR.map((b, i) => (
                    <td key={i} className="py-1.5">
                      <span
                        className={`inline-block w-6 rounded py-0.5 font-extrabold ${
                          b ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {b}
                      </span>
                    </td>
                  ))}
                  <td className="text-right text-sm font-black text-teal-700">{resultVal}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-indigo-950">
            {opExplanation[op]}
          </div>
        </div>
      )}
    </div>
  );
}
