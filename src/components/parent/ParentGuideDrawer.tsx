import { AlertCircle, HelpCircle, MessageSquareQuote, ShieldCheck, X } from 'lucide-react';
import type { LessonFrontmatter } from '@/types/content';

interface ParentGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  frontmatter: LessonFrontmatter;
}

export function ParentGuideDrawer({ open, onClose, frontmatter }: ParentGuideDrawerProps) {
  if (!open || !frontmatter.parentGuide) return null;

  const { summary, commonPitfalls, guidingQuestions, prepPrompt } = frontmatter.parentGuide;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-5 py-4">
          <div className="flex items-center gap-2 text-amber-900">
            <ShieldCheck className="h-5 w-5 text-amber-700" />
            <div>
              <h3 className="text-base font-bold">3 分钟家长导学卡</h3>
              <p className="text-xs text-amber-700">陪伴引导，不直接报答案</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-amber-800 hover:bg-amber-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 text-sm leading-relaxed text-slate-700">
          <section>
            <h4 className="mb-1.5 font-bold text-slate-900">本课核心目标（家长白话版）</h4>
            <p className="rounded-xl bg-slate-50 p-3.5 text-slate-700">{summary}</p>
          </section>

          {commonPitfalls.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-1.5 font-bold text-rose-800">
                <AlertCircle className="h-4 w-4" />
                <span>孩子最易卡壳的 2 个地方</span>
              </h4>
              <ul className="space-y-2">
                {commonPitfalls.map((item, idx) => (
                  <li key={idx} className="rounded-xl border border-rose-100 bg-rose-50/70 p-3 text-rose-950">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guidingQuestions.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-1.5 font-bold text-teal-800">
                <HelpCircle className="h-4 w-4" />
                <span>卡壳启发话术（苏格拉底提问）</span>
              </h4>
              <ul className="space-y-2">
                {guidingQuestions.map((q, idx) => (
                  <li key={idx} className="rounded-xl border border-teal-100 bg-teal-50/70 p-3 text-teal-950">
                    “{q}”
                  </li>
                ))}
              </ul>
            </section>
          )}

          {prepPrompt && (
            <section>
              <h4 className="mb-2 flex items-center gap-1.5 font-bold text-indigo-800">
                <MessageSquareQuote className="h-4 w-4" />
                <span>Step 5 课末 1 分钟 PREP 口头抽查</span>
              </h4>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-indigo-950">
                <p>{prepPrompt}</p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs text-indigo-700">
                  <span className="rounded bg-white/80 px-2 py-1">P 观点：我觉得…</span>
                  <span className="rounded bg-white/80 px-2 py-1">R 理由：因为…</span>
                  <span className="rounded bg-white/80 px-2 py-1">E 例子：比如…</span>
                  <span className="rounded bg-white/80 px-2 py-1">P 确认：所以…</span>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
