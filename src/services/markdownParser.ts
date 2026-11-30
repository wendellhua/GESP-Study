import yaml from 'js-yaml';
import katex from 'katex';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import type { LessonBlock, LessonFrontmatter, ParsedLesson, ThinkingModel } from '@/types/content';

function parseDirectiveAttrs(attrStr: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const regex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(attrStr)) !== null) {
    attrs[match[1]] = match[2];
  }
  return attrs;
}

export function highlightCpp(code: string, lang = 'cpp'): string {
  const grammar = Prism.languages[lang] || Prism.languages.cpp || Prism.languages.clike;
  return Prism.highlight(code, grammar, lang);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 渲染行内 Markdown（支持 KaTeX 数学公式、行内代码、加粗、斜体、链接与换行）
 */
export function renderInlineMarkdown(input: string): string {
  const tokens: string[] = [];
  const stash = (html: string) => {
    const key = `@@TOKEN_${tokens.length}@@`;
    tokens.push(html);
    return key;
  };

  let text = input;

  // 1. Stash inline code first so math/formatting doesn't alter code
  text = text.replace(/`([^`]+)`/g, (_, code: string) =>
    stash(`<code class="inline-code">${escapeHtml(code)}</code>`)
  );

  // 2. Stash display math $$...$$ and inline math $...$
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => {
    try {
      return stash(katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }));
    } catch {
      return stash(`<code>${escapeHtml(tex)}</code>`);
    }
  });

  text = text.replace(/\$([^$\n]+?)\$/g, (_, tex: string) => {
    try {
      return stash(katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }));
    } catch {
      return stash(`<code>${escapeHtml(tex)}</code>`);
    }
  });

  // 3. Escape raw HTML in normal text
  text = escapeHtml(text);

  // 4. Markdown links [text](url)
  text = text.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline decoration-teal-400 underline-offset-2 hover:text-teal-900">$1</a>'
  );

  // 5. Bold and italic
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');

  // 6. Line breaks
  text = text.replace(/\n/g, '<br />');

  // 7. Restore stashed tokens
  return text.replace(/@@TOKEN_(\d+)@@/g, (_, idx: string) => tokens[Number(idx)] ?? '');
}

/**
 * 解析包含 YAML Frontmatter 与 PRD §9.3 自定义指令的课程 Markdown 文件
 */
export function parseLessonMarkdown(rawContent: string): ParsedLesson {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  const fmMatch = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!fmMatch) {
    throw new Error('课程 Markdown 缺少标准 YAML Frontmatter 头信息');
  }

  const frontmatter = yaml.load(fmMatch[1]) as LessonFrontmatter;
  const body = fmMatch[2];
  const lines = body.split('\n');
  const blocks: LessonBlock[] = [];
  let seq = 0;
  const nextId = () => `blk-${++seq}`;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Custom container directive :::name{attrs} ... :::
    const dirStart = trimmed.match(/^:::([\w-]+)(?:\{([^}]*)\})?\s*$/);
    if (dirStart) {
      const dirName = dirStart[1];
      const attrs = parseDirectiveAttrs(dirStart[2] || '');
      i++;
      const innerLines: string[] = [];
      while (i < lines.length && lines[i].trim() !== ':::') {
        innerLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim() === ':::') {
        i++;
      }
      const innerRaw = innerLines.join('\n').trim();

      if (dirName === 'viz') {
        blocks.push({
          kind: 'viz',
          id: nextId(),
          name: attrs.name || 'MemoryBoxViz',
          preset: attrs.preset,
        });
      } else if (dirName === 'code-demo') {
        const fence = innerRaw.match(/^```(\w*)\n([\s\S]*?)```$/);
        blocks.push({
          kind: 'code-demo',
          id: nextId(),
          title: attrs.title || '示范代码',
          ttsSummary: attrs.ttsSummary,
          language: fence?.[1] || 'cpp',
          code: (fence ? fence[2] : innerRaw).trimEnd(),
        });
      } else if (dirName === 'thinking-card') {
        blocks.push({
          kind: 'thinking-card',
          id: nextId(),
          model: (attrs.model as ThinkingModel) || 'MECE',
          title: attrs.title || '系统思维小卡片',
          markdown: innerRaw,
        });
      } else if (
        dirName === 'story' ||
        dirName === 'tip' ||
        dirName === 'warning' ||
        dirName === 'parent-only'
      ) {
        blocks.push({
          kind: dirName,
          id: nextId(),
          markdown: innerRaw,
        });
      }
      continue;
    }

    // Standalone fenced code block ```cpp ... ```
    const codeStart = trimmed.match(/^```(\w*)\s*$/);
    if (codeStart) {
      const lang = codeStart[1] || 'cpp';
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({
        kind: 'code-demo',
        id: nextId(),
        title: '代码示例',
        language: lang,
        code: codeLines.join('\n').trimEnd(),
      });
      continue;
    }

    // Heading
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        kind: 'heading',
        id: nextId(),
        depth: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().match(/^\|[\s:|-]+\|$/)) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = splitRow(trimmed);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ kind: 'table', id: nextId(), headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ kind: 'blockquote', id: nextId(), markdown: quoteLines.join('\n') });
      continue;
    }

    // Ordered / Unordered List
    const listMatch = trimmed.match(/^(-|\*|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const ordered = /\d+\./.test(listMatch[1]);
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = ordered ? cur.match(/^\d+\.\s+(.+)$/) : cur.match(/^[-*]\s+(.+)$/);
        if (!m) break;
        items.push(m[1].trim());
        i++;
      }
      blocks.push({ kind: 'list', id: nextId(), ordered, items });
      continue;
    }

    // Standard Paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith(':::') ||
        cur.startsWith('```') ||
        cur.startsWith('#') ||
        cur.startsWith('>') ||
        cur.startsWith('|') ||
        /^(-|\*|\d+\.)\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ kind: 'paragraph', id: nextId(), markdown: paraLines.join('\n') });
    }
  }

  return { frontmatter, blocks };
}
