import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { highlightCpp } from '@/services/markdownParser';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  compact?: boolean;
}

export function CodeBlock({ code, language = 'cpp', title, compact = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = code.replace(/\n$/, '').split('\n');
  const highlightedLines = lines.map((line) => highlightCpp(line, language));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/70 bg-[#182232] shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-700/80 bg-[#111927] px-3.5 py-2 text-xs text-slate-300">
        <div className="flex items-center gap-2 font-medium">
          <Terminal className="h-3.5 w-3.5 text-teal-400" />
          <span>{title || `${language.toUpperCase()} 代码`}</span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-teal-300">C++11</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-teal-600 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-300" />
              <span>已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>一键复制</span>
            </>
          )}
        </button>
      </div>
      <div className={`code-surface overflow-x-auto ${compact ? 'p-3 text-xs' : 'p-4 text-sm'} leading-6 text-slate-100`}>
        <table className="w-full border-collapse">
          <tbody>
            {highlightedLines.map((html, idx) => (
              <tr key={idx} className="hover:bg-white/5">
                <td className="select-none pr-4 text-right align-top text-xs text-slate-500" style={{ width: '2.2rem' }}>
                  {idx + 1}
                </td>
                <td
                  className="whitespace-pre font-mono"
                  dangerouslySetInnerHTML={{ __html: html || ' ' }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
