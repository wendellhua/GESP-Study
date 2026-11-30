import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

export function writeLesson(lesson) {
  const dir = path.join(root, 'content', `level-${lesson.level}`, lesson.id);
  fs.mkdirSync(dir, { recursive: true });
  const refs = (lesson.refs || [])
    .map((ref) => `  - title: "${ref.title}"\n    url: "${ref.url}"`)
    .join('\n');
  const extra = lesson.extraCode
    ? `\n\n再看第二个独立模板，它解决的是本课的另一个模型：\n\n:::code-demo{title="${lesson.extraTitle}" ttsSummary="${lesson.extraTts}"}\n\`\`\`cpp\n${lesson.extraCode}\n\`\`\`\n:::`
    : '';
  const markdown = `---
id: "${lesson.id}"
level: ${lesson.level}
order: ${lesson.order}
type: "${lesson.type}"
title: "${lesson.title}"
subtitle: "${lesson.subtitle}"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
${lesson.kpIds.map((id) => `  - "${id}"`).join('\n')}
thinkingTool:
  model: "${lesson.model}"
  kidName: "${lesson.kidName}"
  applyScene: "${lesson.applyScene}"
devcppSkills:
  - "${lesson.skill}"
parentGuide:
  summary: "${lesson.parentSummary}"
  commonPitfalls:
${lesson.pitfalls.map((item) => `    - "${item}"`).join('\n')}
  guidingQuestions:
${lesson.questions.map((item) => `    - "${item}"`).join('\n')}
  prepPrompt: "${lesson.prep}"
externalRefs:
${refs}
---

:::story
${lesson.story}
:::

## 一、先把最小例子算在纸上

${lesson.worked}

## 二、${lesson.kidName}

:::thinking-card{model="${lesson.model}" title="${lesson.cardTitle}"}
${lesson.card}
:::

## 三、跟着敲一敲

:::code-demo{title="${lesson.codeTitle}" ttsSummary="${lesson.tts}"}
\`\`\`cpp
${lesson.code}
\`\`\`
:::${extra}

:::parent-only
**家长陪伴提示**：${lesson.parentNote}
:::

## 四、星图小结

> ${lesson.summary || lesson.parentSummary || lesson.subtitle}
`;
  fs.writeFileSync(path.join(dir, 'lesson.md'), markdown, 'utf8');
  fs.writeFileSync(path.join(dir, 'exercises.json'), `${JSON.stringify({
    lessonId: lesson.id,
    objectiveQuestions: lesson.objective,
    codingProblems: [lesson.coding],
  }, null, 2)}\n`, 'utf8');
}

export function choice(id, kpIds, stem, options, answer, explanation) {
  return { id, type: 'singleChoice', kpIds, stem, options, answer, explanation };
}

export function judge(id, kpIds, stem, answer, explanation) {
  return { id, type: 'trueFalse', kpIds, stem, answer, explanation };
}

export function codingTask(spec) {
  return {
    tier: 'required',
    samples: [spec.sample, ...(spec.extraSamples || [])].filter(Boolean),
    hints: spec.hints,
    selfCheckChecklist: spec.checks,
    rubric: spec.rubric || [
      { points: 0, label: '无法编译或没有实现核心模型' },
      { points: 10, label: '输入输出完整，但边界或模型有误' },
      { points: 20, label: '核心算法正确，个别边界未处理' },
      { points: 25, label: '模型、样例、边界与复杂度全部正确' },
    ],
    ...spec,
    score: spec.score || undefined,
  };
}
