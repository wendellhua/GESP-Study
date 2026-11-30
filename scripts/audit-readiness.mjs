import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const root = process.cwd();
const content = path.join(root, 'content');
const levels = JSON.parse(fs.readFileSync(path.join(content, 'syllabus/levels.json'), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(content, 'syllabus/knowledge-points.json'), 'utf8'));
const issues = [];
const notes = [];

function blockOf(kp) {
  const parts = kp.split('-');
  return parts.length >= 2 ? `${parts[0]}-${parts[1]}` : kp;
}

const lessons = [];
for (const level of levels.levels) {
  for (const lesson of level.lessons) lessons.push({ level: level.level, ...lesson });
}
notes.push(`课时 ${lessons.length}，级别 ${levels.levels.map((l) => `${l.level}:${l.lessons.length}`).join(' ')}`);
const notReady = lessons.filter((l) => l.status !== 'ready' || !l.contentPath);
if (notReady.length) issues.push(`未就绪课时 ${notReady.map((l) => l.id).join(', ')}`);

const lessonIds = new Set(lessons.map((l) => l.id));
for (const point of catalog.points) {
  if (!point.lessonId || !lessonIds.has(point.lessonId)) {
    issues.push(`知识点 ${point.id} 的 lessonId 无效: ${point.lessonId}`);
  }
}

const coveredBlocks = new Set();
const stories = new Map();
const thin = [];
for (const lesson of lessons) {
  if (!lesson.contentPath) {
    issues.push(`没有 contentPath: ${lesson.id}`);
    continue;
  }
  const mdPath = path.join(content, lesson.contentPath, 'lesson.md');
  const exPath = path.join(content, lesson.contentPath, 'exercises.json');
  if (!fs.existsSync(mdPath) || !fs.existsSync(exPath)) {
    issues.push(`缺文件 ${lesson.id}`);
    continue;
  }
  const raw = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    issues.push(`frontmatter 损坏 ${lesson.id}`);
    continue;
  }
  const fm = yaml.load(match[1]);
  const body = match[2];
  for (const kp of fm.kpIds || []) coveredBlocks.add(blockOf(kp));
  const story = (body.match(/:::story\n([\s\S]*?)\n:::/) || [])[1] || '';
  const key = story.trim().slice(0, 80);
  if (!story.trim()) issues.push(`缺少故事 ${lesson.id}`);
  else if (stories.has(key)) issues.push(`故事重复 ${lesson.id} 与 ${stories.get(key)}`);
  else stories.set(key, lesson.id);
  for (const marker of [':::thinking-card', ':::code-demo', ':::parent-only', '## 四、星图小结']) {
    if (!body.includes(marker)) issues.push(`${lesson.id} 缺少 ${marker}`);
  }
  if (!fm.thinkingTool?.kidName) issues.push(`${lesson.id} 缺少儿童思维工具名`);
  if ((fm.level || 0) >= 7) {
    for (const ref of fm.externalRefs || []) {
      if (ref.url === 'https://oi-wiki.org/' || ref.url === 'https://oi-wiki.org') issues.push(`${lesson.id} 外链是首页`);
    }
  }
  if (body.length < 900) thin.push(`${lesson.id}(${body.length})`);
  const exercises = JSON.parse(fs.readFileSync(exPath, 'utf8'));
  if ((exercises.objectiveQuestions || []).length < 3) issues.push(`${lesson.id} 客观题少于 3`);
  if ((exercises.codingProblems || []).length < 1) issues.push(`${lesson.id} 没有编程题`);
  for (const problem of exercises.codingProblems || []) {
    if (!problem.samples?.length || !problem.referenceCode || !problem.rubric) {
      issues.push(`${lesson.id}/${problem.id} 编程题缺样例、参考代码或评分尺`);
    }
    if ((problem.hints || []).length < 1) issues.push(`${lesson.id}/${problem.id} 没有提示`);
  }
}

const allBlocks = catalog.blocks.map((b) => b.blockId);
const missingLessonBlocks = allBlocks.filter((id) => !coveredBlocks.has(id));
if (missingLessonBlocks.length) issues.push(`没有任何课时覆盖的知识块: ${missingLessonBlocks.join(', ')}`);

for (const level of levels.levels) {
  if ((level.mockExams || []).filter((m) => m.status === 'ready').length < 2) {
    issues.push(`${level.level} 级固定卷少于 2 套`);
  }
  const pool = { single: [], tf: [], code: [], blocks: new Set() };
  const add = (item, bucket) => {
    pool[bucket].push(item);
    for (const kp of item.kpIds || []) pool.blocks.add(blockOf(kp));
  };
  if (level.questionBankPath) {
    const bank = JSON.parse(fs.readFileSync(path.join(content, level.questionBankPath), 'utf8'));
    for (const q of bank.singleChoice || []) add(q, 'single');
    for (const q of bank.trueFalse || []) add(q, 'tf');
    for (const q of bank.coding || []) add(q, 'code');
  }
  for (const examRef of level.mockExams || []) {
    const exam = JSON.parse(fs.readFileSync(path.join(content, examRef.path), 'utf8'));
    const sc = exam.sections.singleChoice;
    const answers = new Set(sc.map((q) => q.answer));
    if (answers.size < 3) issues.push(`${exam.examId} 单选答案只有 ${[...answers].join('')}`);
    const stems = new Set();
    for (const item of [...sc, ...exam.sections.trueFalse, ...exam.sections.coding]) {
      const stem = item.stem || item.title;
      if (stems.has(stem)) issues.push(`${exam.examId} 题干重复`);
      stems.add(stem);
      add(item, item.stem ? (typeof item.answer === 'boolean' ? 'tf' : 'single') : 'code');
    }
    if (exam.durationMinutes !== level.examDurationMinutes) {
      issues.push(`${exam.examId} 时长 ${exam.durationMinutes} 与级别 ${level.examDurationMinutes} 不一致`);
    }
    if (exam.skipLevelScore !== 90) issues.push(`${exam.examId} 跨级线不是 90`);
  }
  const levelBlocks = catalog.blocks.filter((b) => b.level === level.level).map((b) => b.blockId);
  const uncovered = levelBlocks.filter((id) => !pool.blocks.has(id));
  if (uncovered.length) issues.push(`${level.level} 级题池未覆盖知识块 ${uncovered.join(', ')}`);
  if (pool.single.length < 15 || pool.tf.length < 10 || pool.code.length < 2) {
    issues.push(`${level.level} 级题池不足: 单选${pool.single.length} 判断${pool.tf.length} 编程${pool.code.length}`);
  } else {
    notes.push(`${level.level} 级题池 单选${pool.single.length} 判断${pool.tf.length} 编程${pool.code.length}`);
  }
}

notes.push(`偏短正文 ${thin.length} 节: ${thin.slice(0, 20).join(', ')}`);
console.log(notes.join('\n'));
console.log(`\n问题 ${issues.length}`);
for (const issue of issues) console.log(`- ${issue}`);
