import type { LessonBlock } from '@/types/content';
import type { TtsCodeStrategy } from '@/types/progress';
import type { TtsSegment } from './types';

const OPERATOR_SPEECH_MAP: Array<[RegExp, string]> = [
  [/O\s*\(\s*n\s*\\?log\s*n\s*\)/gi, '大 O n 乘以 log n'],
  [/O\s*\(\s*log\s*n\s*\)/gi, '大 O log n'],
  [/O\s*\(\s*n\^2\s*\)/gi, '大 O n 的平方'],
  [/!=/g, ' 不等于 '],
  [/==/g, ' 等于判断 '],
  [/<=/g, ' 小于等于 '],
  [/>=/g, ' 大于等于 '],
  [/&&/g, ' 并且 '],
  [/\|\|/g, ' 或者 '],
  [/\+\+/g, ' 自增一 '],
  [/--/g, ' 自减一 '],
  [/<</g, ' 流向 '],
  [/>>/g, ' 读入到 '],
  [/%.2lf/g, ' 保留两位小数占位符 '],
  [/%lld/g, ' 长整数占位符 '],
  [/%lf/g, ' 双精度小数占位符 '],
  [/%d/g, ' 整数占位符 '],
  [/%c/g, ' 字符占位符 '],
  [/%%/g, ' 百分号 '],
  [/\s%\s/g, ' 取余 '],
];

/**
 * 清洗 Markdown 与符号，让小学生听起来像老师在自然讲课，而不是念一堆标点符号。
 */
export function cleanTextForSpeech(raw: string, strategy: TtsCodeStrategy): string {
  let text = raw;

  // 移除 LaTeX 数学定界符并口语化常见符号
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  text = text.replace(/\$([^$]+)\$/g, '$1');
  text = text.replace(/\\le/g, ' 小于等于 ');
  text = text.replace(/\\ge/g, ' 大于等于 ');
  text = text.replace(/\\times/g, ' 乘以 ');
  text = text.replace(/\\pm/g, ' 正负 ');
  text = text.replace(/\\pi/g, ' 圆周率派 ');
  text = text.replace(/10\^\{?(\d+)\}?/g, '10 的 $1 次方');

  // 移除 Markdown 链接，仅保留可见文字
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // 处理行内反引号代码
  text = text.replace(/`([^`]+)`/g, (_, inner: string) => {
    let spoken = inner;
    if (strategy === 'verbalize' || inner.length <= 24) {
      for (const [pattern, replacement] of OPERATOR_SPEECH_MAP) {
        spoken = spoken.replace(pattern, replacement);
      }
      return ` ${spoken} `;
    }
    return ' 代码片段 ';
  });

  // 移除加粗、斜体、删除线、引用等 Markdown 符号
  text = text.replace(/[*_~#>]/g, ' ');

  // 过滤装饰性 Emoji，避免浏览器读出冗长英文描述
  text = text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');

  // 对策略 B 做更彻底的运算符口语转写
  if (strategy === 'verbalize') {
    for (const [pattern, replacement] of OPERATOR_SPEECH_MAP) {
      text = text.replace(pattern, replacement);
    }
  }

  return text.replace(/\s+/g, ' ').trim();
}

export function buildSpeechSegmentsFromBlocks(
  blocks: LessonBlock[],
  includeParentOnly: boolean,
  strategy: TtsCodeStrategy
): TtsSegment[] {
  const segments: TtsSegment[] = [];

  for (const block of blocks) {
    if (block.kind === 'parent-only' && !includeParentOnly) continue;
    if (block.kind === 'viz') {
      segments.push({
        blockId: block.id,
        text: '请看屏幕上的互动演示组件，动手点一点观察规律吧。',
      });
      continue;
    }

    if (block.kind === 'code-demo') {
      if (strategy === 'skip-summary') {
        const summary =
          block.ttsSummary?.trim() ||
          `请看屏幕上的示例代码：${block.title || '示范程序'}。`;
        segments.push({ blockId: block.id, text: summary });
      } else {
        const summary = block.ttsSummary?.trim()
          ? `${block.ttsSummary}。`
          : `示例代码：${block.title || ''}。`;
        const briefLines = block.code
          .split('\n')
          .map((l) => l.trim())
          .filter((l) => l && !l.startsWith('#include') && !l.startsWith('using namespace'))
          .slice(0, 6)
          .join('；');
        segments.push({
          blockId: block.id,
          text: cleanTextForSpeech(`${summary} 核心语句包括：${briefLines}`, 'verbalize'),
        });
      }
      continue;
    }

    if (block.kind === 'heading') {
      const cleaned = cleanTextForSpeech(block.text, strategy);
      if (cleaned) segments.push({ blockId: block.id, text: cleaned });
      continue;
    }

    if (block.kind === 'list') {
      const joined = block.items
        .map((item, idx) => (block.ordered ? `第 ${idx + 1} 点，${item}` : item))
        .join('。');
      const cleaned = cleanTextForSpeech(joined, strategy);
      if (cleaned) segments.push({ blockId: block.id, text: cleaned });
      continue;
    }

    if (block.kind === 'table') {
      const cleaned = cleanTextForSpeech(
        `对照表格包含 ${block.headers.join('、')} 等栏目，共 ${block.rows.length} 行，请对照屏幕查看细节。`,
        strategy
      );
      if (cleaned) segments.push({ blockId: block.id, text: cleaned });
      continue;
    }

    if (block.kind === 'thinking-card') {
      const cleaned = cleanTextForSpeech(`${block.title}。${block.markdown}`, strategy);
      if (cleaned) segments.push({ blockId: block.id, text: cleaned });
      continue;
    }

    const cleaned = cleanTextForSpeech(block.markdown, strategy);
    if (cleaned) {
      segments.push({ blockId: block.id, text: cleaned });
    }
  }

  return segments;
}
