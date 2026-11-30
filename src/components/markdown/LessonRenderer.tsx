import { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Compass,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import type { LessonBlock, ThinkingModel } from '@/types/content';
import { renderInlineMarkdown } from '@/services/markdownParser';
import { CodeBlock } from '@/components/common/CodeBlock';
import { MemoryBoxViz } from '@/components/viz/MemoryBoxViz';
import { ThinkingMapViz } from '@/components/viz/ThinkingMapViz';
import { BinaryBitViz } from '@/components/viz/BinaryBitViz';
import { SortStepViz } from '@/components/viz/SortStepViz';
import { GridSearchViz } from '@/components/viz/GridSearchViz';
import { DpTableViz } from '@/components/viz/DpTableViz';
import type { FontScale } from '@/types/progress';

interface LessonRendererProps {
  blocks: LessonBlock[];
  parentModeUnlocked: boolean;
  fontScale: FontScale;
  activeTtsBlockId: string | null;
  onSpeakBlock: (blockId: string) => void;
}

const THINKING_BADGE: Record<ThinkingModel, { label: string; color: string }> = {
  MECE: { label: '切蛋糕法则 · 不重不漏', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  PYRAMID: { label: '搭积木金字塔 · 自顶向下', color: 'bg-sky-100 text-sky-800 border-sky-200' },
  STAR: { label: '破案四步卡 · 审题复盘', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  PREP: { label: '小小讲师四句话 · 清晰表达', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
};

const FONT_SCALE_CLASS: Record<FontScale, string> = {
  sm: 'text-[15px] leading-7',
  md: 'text-[17px] leading-8',
  lg: 'text-[19px] leading-9',
};

export function LessonRenderer({
  blocks,
  parentModeUnlocked,
  fontScale,
  activeTtsBlockId,
  onSpeakBlock,
}: LessonRendererProps) {
  const blockRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!activeTtsBlockId) return;
    const el = blockRefs.current[activeTtsBlockId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeTtsBlockId]);

  return (
    <div className={`space-y-4 ${FONT_SCALE_CLASS[fontScale]} text-slate-700`}>
      {blocks.map((block) => {
        if (block.kind === 'parent-only' && !parentModeUnlocked) {
          return null;
        }

        const isActive = activeTtsBlockId === block.id;
        const wrapClass = `group relative rounded-xl transition ${
          isActive ? 'tts-active-block p-2 -mx-2' : ''
        }`;

        const speakerBtn = (
          <button
            type="button"
            title="从这一段开始朗读"
            onClick={() => onSpeakBlock(block.id)}
            className="absolute -left-8 top-1.5 hidden h-6 w-6 items-center justify-center rounded-full text-slate-300 opacity-0 transition hover:bg-teal-100 hover:text-teal-700 group-hover:opacity-100 lg:flex"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
        );

        return (
          <div
            key={block.id}
            ref={(el) => {
              blockRefs.current[block.id] = el;
            }}
            className={wrapClass}
          >
            {speakerBtn}

            {block.kind === 'heading' && (
              <h2
                className={
                  block.depth <= 2
                    ? 'mt-7 border-b border-teal-100 pb-2 text-xl font-bold text-slate-900'
                    : 'mt-5 text-lg font-bold text-slate-800'
                }
                dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.text) }}
              />
            )}

            {block.kind === 'paragraph' && (
              <p dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }} />
            )}

            {block.kind === 'blockquote' && (
              <blockquote
                className="rounded-r-xl border-l-4 border-teal-500 bg-teal-50/70 px-4 py-3 font-medium text-teal-950"
                dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }}
              />
            )}

            {block.kind === 'list' &&
              (block.ordered ? (
                <ol className="list-decimal space-y-1.5 pl-6">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(item) }}
                    />
                  ))}
                </ol>
              ) : (
                <ul className="list-disc space-y-1.5 pl-6">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(item) }}
                    />
                  ))}
                </ul>
              ))}

            {block.kind === 'table' && (
              <div className="my-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-slate-700">
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i} className="border-b border-slate-200 px-4 py-2.5 font-semibold">
                          <span dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(h) }} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/60">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5">
                            <span dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(cell) }} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {block.kind === 'story' && (
              <div className="rounded-2xl border border-teal-200 bg-gradient-to-r from-teal-50/90 via-white to-sky-50/80 p-5 shadow-xs">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide text-teal-700">
                  <Rocket className="h-4 w-4" />
                  <span>星域冒险引子</span>
                </div>
                <div
                  className="text-slate-700"
                  dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }}
                />
              </div>
            )}

            {block.kind === 'tip' && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-950">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <Lightbulb className="h-4 w-4" />
                  <span>阿尔法导师小贴士</span>
                </div>
                <div dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }} />
              </div>
            )}

            {block.kind === 'warning' && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-rose-950">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-700">
                  <AlertTriangle className="h-4 w-4" />
                  <span>高频易错红灯警报</span>
                </div>
                <div dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }} />
              </div>
            )}

            {block.kind === 'thinking-card' && (
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 text-slate-800">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                      THINKING_BADGE[block.model].color
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    {THINKING_BADGE[block.model].label}
                  </span>
                  <span className="text-sm font-bold text-indigo-950">{block.title}</span>
                </div>
                <div
                  className="space-y-1 text-[0.95em]"
                  dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }}
                />
              </div>
            )}

            {block.kind === 'parent-only' && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-4 text-amber-950">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <ShieldCheck className="h-4 w-4" />
                  <span>家长伴学专属提示（仅伴学模式可见）</span>
                </div>
                <div dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.markdown) }} />
              </div>
            )}

            {block.kind === 'code-demo' && (
              <div className="my-3">
                <CodeBlock code={block.code} language={block.language} title={block.title} />
              </div>
            )}

            {block.kind === 'viz' && (
              <div>
                {block.name === 'MemoryBoxViz' ? (
                  <MemoryBoxViz />
                ) : block.name === 'ThinkingMapViz' ? (
                  <ThinkingMapViz />
                ) : block.name === 'BinaryBitViz' ? (
                  <BinaryBitViz preset={block.preset} />
                ) : block.name === 'SortStepViz' ? (
                  <SortStepViz preset={block.preset} />
                ) : block.name === 'GridSearchViz' ? (
                  <GridSearchViz preset={block.preset} />
                ) : block.name === 'DpTableViz' ? (
                  <DpTableViz />
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
                    交互演示组件（{block.name}）将在对应阶段上线。
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
