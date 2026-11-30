import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass, Pause, Play, RotateCcw } from 'lucide-react';

type SearchMode = 'bfs' | 'dfs';

// 5x6 Starship Maze: 0=open, 1=wall
const MAZE = [
  [0, 0, 0, 1, 0, 0],
  [0, 1, 0, 1, 0, 1],
  [0, 1, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 0],
  [1, 0, 0, 0, 0, 0],
];
const ROWS = 5;
const COLS = 6;
const START = { r: 0, c: 0 };
const GOAL = { r: 4, c: 5 };
const DR = [0, 1, 0, -1]; // 右、下、左、上
const DC = [1, 0, -1, 0];

interface SearchFrame {
  visited: Record<string, number>;
  current: string | null;
  frontier: string[];
  path: string[];
  found: boolean;
  note: string;
}

const keyOf = (r: number, c: number) => `${r},${c}`;

function buildSearchFrames(mode: SearchMode): SearchFrame[] {
  const frames: SearchFrame[] = [
    {
      visited: { [keyOf(START.r, START.c)]: 0 },
      current: keyOf(START.r, START.c),
      frontier: ['(0,0)'],
      path: [],
      found: false,
      note:
        mode === 'bfs'
          ? 'BFS 广度优先搜索准备就绪：起点 (0,0) 入队，像水波纹一样逐层向外扩散！'
          : 'DFS 深度优先搜索准备就绪：起点 (0,0) 压栈，沿着一条路一头扎到底，撞墙再回溯！',
    },
  ];

  const visited: Record<string, number> = { [keyOf(START.r, START.c)]: 0 };
  const parent: Record<string, string | null> = { [keyOf(START.r, START.c)]: null };
  const container: Array<{ r: number; c: number; dist: number }> = [
    { r: START.r, c: START.c, dist: 0 },
  ];

  const reconstructPath = (endKey: string): string[] => {
    const p: string[] = [];
    let cur: string | null = endKey;
    while (cur) {
      p.push(cur);
      cur = parent[cur] ?? null;
    }
    return p.reverse();
  };

  while (container.length > 0) {
    const cur = mode === 'bfs' ? container.shift()! : container.pop()!;
    const curKey = keyOf(cur.r, cur.c);

    if (cur.r === GOAL.r && cur.c === GOAL.c) {
      const finalPath = reconstructPath(curKey);
      frames.push({
        visited: { ...visited },
        current: curKey,
        frontier: container.map((x) => `(${x.r},${x.c})`),
        path: finalPath,
        found: true,
        note: `到达终点 (4,5)！本次找到的路径长度 = ${finalPath.length - 1} 步（${
          mode === 'bfs' ? 'BFS 必为全局最短步数 9 步！' : 'DFS 先撞到哪条算哪条，不一定最短！'
        }）`,
      });
      break;
    }

    const dirs = mode === 'bfs' ? [0, 1, 2, 3] : [3, 2, 1, 0];
    for (const d of dirs) {
      const nr = cur.r + DR[d];
      const nc = cur.c + DC[d];
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (MAZE[nr][nc] === 1) continue;
      const nk = keyOf(nr, nc);
      if (visited[nk] !== undefined) continue;
      visited[nk] = cur.dist + 1;
      parent[nk] = curKey;
      container.push({ r: nr, c: nc, dist: cur.dist + 1 });
    }

    frames.push({
      visited: { ...visited },
      current: curKey,
      frontier: container.map((x) => `(${x.r},${x.c})`),
      path: [],
      found: false,
      note:
        mode === 'bfs'
          ? `队头 (${cur.r},${cur.c})（第 ${cur.dist} 层）出队，将相邻未访问格依次加入队尾。`
          : `栈顶 (${cur.r},${cur.c})（深度 ${cur.dist}）弹出探索，优先沿着单条分支继续深入！`,
    });
  }

  return frames;
}

export function GridSearchViz({ preset }: { preset?: string }) {
  const [mode, setMode] = useState<SearchMode>(preset === 'dfs' ? 'dfs' : 'bfs');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => buildSearchFrames(mode), [mode]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => s + 1), 500);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, frames.length]);

  const switchMode = (next: SearchMode) => {
    setPlaying(false);
    setMode(next);
    setStepIdx(0);
  };

  return (
    <div className="my-5 rounded-2xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50/50 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-indigo-600" />
          <h4 className="text-base font-bold text-slate-800">
            迷宫搜索动画实验室：DFS 深搜 vs BFS 广搜对比
          </h4>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => switchMode('dfs')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'dfs' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            DFS 深度优先（栈/递归）
          </button>
          <button
            type="button"
            onClick={() => switchMode('bfs')}
            className={`rounded-md px-3 py-1 transition ${
              mode === 'bfs' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            BFS 广度优先（队列·最短路）
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Maze grid */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 md:col-span-2">
          <div className="grid grid-cols-6 gap-1.5">
            {MAZE.map((row, r) =>
              row.map((cell, c) => {
                const k = keyOf(r, c);
                const isStart = r === START.r && c === START.c;
                const isGoal = r === GOAL.r && c === GOAL.c;
                const isCur = frame.current === k;
                const inPath = frame.path.includes(k);
                const dist = frame.visited[k];

                let cls = 'bg-slate-50 border-slate-200 text-slate-400';
                if (cell === 1) cls = 'bg-slate-800 border-slate-800 text-slate-600';
                else if (inPath) cls = 'bg-emerald-500 border-emerald-600 text-white font-extrabold';
                else if (isCur) cls = 'bg-amber-400 border-amber-500 text-amber-950 font-extrabold ring-2 ring-amber-200';
                else if (dist !== undefined) cls = 'bg-sky-100 border-sky-300 text-sky-900 font-bold';

                return (
                  <div
                    key={k}
                    className={`flex h-10 w-10 flex-col items-center justify-center rounded-lg border text-xs transition-all sm:h-11 sm:w-11 ${cls}`}
                  >
                    {cell === 1 ? (
                      '🧱'
                    ) : isStart ? (
                      <span>S</span>
                    ) : isGoal ? (
                      <span>E</span>
                    ) : dist !== undefined ? (
                      <span className="font-mono">{dist}</span>
                    ) : (
                      ''
                    )}
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span>S 起点(0,0) · E 终点(4,5) · 🧱 障碍墙</span>
            <span>格内数字 = 探索步数/层数</span>
          </div>
        </div>

        {/* Live Stack / Queue view */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
          <div>
            <div className="font-bold text-slate-800">
              {mode === 'bfs' ? '当前队列 Queue（先进先出）' : '当前栈 Stack（后进先出）'}
            </div>
            <div className="mt-2 flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
              {frame.frontier.length === 0 ? (
                <span className="text-slate-400">（空）</span>
              ) : (
                frame.frontier.map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-800"
                  >
                    {item}
                  </span>
                ))
              )}
            </div>
          </div>
          <div className="mt-3 border-t border-slate-100 pt-2 font-mono text-[11px] text-slate-500">
            步数进度：{stepIdx + 1} / {frames.length}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-800">
        {frame.note}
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
            <span>{playing ? '暂停' : '自动演示'}</span>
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
