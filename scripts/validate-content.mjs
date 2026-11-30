#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import yaml from 'js-yaml';

const rootDir = process.cwd();
const contentDir = path.join(rootDir, 'content');
const strictCpp = process.argv.includes('--strict-cpp');

const errors = [];
const warnings = [];
const cppSnippets = [];

function readJson(relPath) {
  const full = path.join(rootDir, relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function walkFiles(dir, matchName, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, matchName, results);
    } else if (matchName(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Load official knowledge-points dictionary
const kpCatalog = readJson('content/syllabus/knowledge-points.json');
const validKpIds = new Set(kpCatalog.points.map((p) => p.id));
const validBlockIds = new Set(kpCatalog.blocks.map((b) => b.blockId));

if (validBlockIds.size === 0 || validKpIds.size === 0) {
  errors.push('knowledge-points.json 缺少官方知识块或知识点字典');
}

function checkDuplicateStems(rel, items) {
  const seen = new Map();
  for (const item of items) {
    const stem = String(item.stem || item.title || '').trim();
    if (!stem) continue;
    if (seen.has(stem)) {
      errors.push(`${rel}: 题干重复「${stem.slice(0, 48)}」`);
    }
    seen.set(stem, item.id);
  }
}

// 2. Validate levels.json
const levelsCatalog = readJson('content/syllabus/levels.json');
const lessonIds = new Set();
for (const lvl of levelsCatalog.levels) {
  for (const ls of lvl.lessons) {
    for (const kpId of ls.kpIds || []) {
      if (!validKpIds.has(kpId)) {
        errors.push(`levels.json 中课时 ${ls.id} 引用了未注册的 kpId: ${kpId}`);
      }
    }
    lessonIds.add(ls.id);
    if (ls.status === 'ready' && ls.contentPath) {
      const mdPath = path.join(contentDir, ls.contentPath, 'lesson.md');
      const exPath = path.join(contentDir, ls.contentPath, 'exercises.json');
      if (!fs.existsSync(mdPath)) errors.push(`已就绪课时 ${ls.id} 缺少文件: ${mdPath}`);
      if (!fs.existsSync(exPath)) errors.push(`已就绪课时 ${ls.id} 缺少文件: ${exPath}`);
    }
  }
}

for (const point of kpCatalog.points) {
  if (point.lessonId && !lessonIds.has(point.lessonId)) {
    errors.push(`knowledge-points.json 中 ${point.id} 的 lessonId 不存在: ${point.lessonId}`);
  }
}

// 3. Validate all lesson.md files
const lessonFiles = walkFiles(contentDir, (n) => n === 'lesson.md');
for (const file of lessonFiles) {
  const rel = path.relative(rootDir, file);
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!fmMatch) {
    errors.push(`${rel}: 缺少 YAML Frontmatter`);
    continue;
  }
  const fm = yaml.load(fmMatch[1]);
  const body = fmMatch[2];

  for (const reqField of ['id', 'level', 'order', 'type', 'title', 'kpIds']) {
    if (fm[reqField] === undefined) {
      errors.push(`${rel}: Frontmatter 缺少必填字段 "${reqField}"`);
    }
  }

  for (const kpId of fm.kpIds || []) {
    if (!validKpIds.has(kpId)) {
      errors.push(`${rel}: 引用了未注册的 kpId: ${kpId}`);
    }
  }

  if (body.includes('> undefined')) {
    errors.push(`${rel}: 星图小结仍是 undefined，请补 summary 或 parentSummary 后重新生成`);
  }

  if (fm.thinkingTool) {
    const allowedModels = ['MECE', 'PYRAMID', 'STAR', 'PREP'];
    if (!allowedModels.includes(fm.thinkingTool.model)) {
      errors.push(`${rel}: 非法的 thinkingTool.model = ${fm.thinkingTool.model}`);
    }
  }

  for (const ref of fm.externalRefs || []) {
    if (ref.url === 'https://oi-wiki.org' || ref.url === 'https://oi-wiki.org/') {
      errors.push(`${rel}: externalRefs 不能只指向 OI Wiki 首页`);
    }
  }

  // Verify every :::code-demo block has ttsSummary and collect C++ code
  const codeDemoRe = /:::code-demo\{([^}]*)\}\s*\n```cpp\n([\s\S]*?)```\s*\n:::/g;
  let m;
  let demoIdx = 0;
  while ((m = codeDemoRe.exec(body)) !== null) {
    demoIdx++;
    const attrs = m[1];
    const code = m[2];
    if (!/ttsSummary="[^"]+"/.test(attrs)) {
      warnings.push(`${rel}: 第 ${demoIdx} 个 code-demo 建议补充 ttsSummary 口语摘要`);
    }
    cppSnippets.push({ source: `${rel}#demo-${demoIdx}`, code });
  }
}

// 4. Validate all exercises.json files
const exerciseFiles = walkFiles(contentDir, (n) => n === 'exercises.json');
for (const file of exerciseFiles) {
  const rel = path.relative(rootDir, file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const q of data.objectiveQuestions || []) {
    for (const kpId of q.kpIds || []) {
      if (!validKpIds.has(kpId)) errors.push(`${rel} (${q.id}): 未注册 kpId ${kpId}`);
    }
  }
  for (const c of data.codingProblems || []) {
    for (const kpId of c.kpIds || []) {
      if (!validKpIds.has(kpId)) errors.push(`${rel} (${c.id}): 未注册 kpId ${kpId}`);
    }
    if (c.referenceCode) {
      cppSnippets.push({ source: `${rel}#${c.id}`, code: c.referenceCode });
    }
  }
}

// 5. Validate all mock-exam-*.json files
const mockFiles = walkFiles(contentDir, (n) => /^mock-exam-.*\.json$/.test(n));
for (const file of mockFiles) {
  const rel = path.relative(rootDir, file);
  const exam = JSON.parse(fs.readFileSync(file, 'utf8'));
  const sc = exam.sections?.singleChoice || [];
  const tf = exam.sections?.trueFalse || [];
  const cd = exam.sections?.coding || [];

  if (sc.length !== 15) errors.push(`${rel}: 单选题必须为 15 题（当前 ${sc.length}）`);
  if (tf.length !== 10) errors.push(`${rel}: 判断题必须为 10 题（当前 ${tf.length}）`);
  if (cd.length !== 2) errors.push(`${rel}: 编程题必须为 2 题（当前 ${cd.length}）`);

  const totalScore =
    sc.reduce((s, q) => s + q.score, 0) +
    tf.reduce((s, q) => s + q.score, 0) +
    cd.reduce((s, q) => s + q.score, 0);

  if (totalScore !== 100) {
    errors.push(`${rel}: 试卷总分必须为 100 分（当前 ${totalScore}）`);
  }

  for (const item of [...sc, ...tf, ...cd]) {
    for (const kpId of item.kpIds || []) {
      if (!validKpIds.has(kpId)) errors.push(`${rel} (${item.id}): 未注册 kpId ${kpId}`);
    }
  }
  checkDuplicateStems(rel, [...sc, ...tf, ...cd]);
  if ((exam.level || 0) >= 7) {
    const letters = new Set(sc.map((item) => item.answer));
    if (letters.size < 3) {
      errors.push(`${rel}: 七级及以上单选答案至少覆盖 3 个选项（当前 ${[...letters].join('、') || '空'}）`);
    }
  }
  for (const c of cd) {
    if (c.referenceCode) {
      cppSnippets.push({ source: `${rel}#${c.id}`, code: c.referenceCode });
    }
  }
}

// 5b. Validate all question-bank.json files
const bankFiles = walkFiles(contentDir, (n) => n === 'question-bank.json');
for (const file of bankFiles) {
  const rel = path.relative(rootDir, file);
  const bank = JSON.parse(fs.readFileSync(file, 'utf8'));
  const allItems = [
    ...(bank.singleChoice || []),
    ...(bank.trueFalse || []),
    ...(bank.coding || []),
  ];
  const seenIds = new Set();
  for (const item of allItems) {
    if (seenIds.has(item.id)) {
      errors.push(`${rel}: 题库存在重复题目 ID ${item.id}`);
    }
    seenIds.add(item.id);
    for (const kpId of item.kpIds || []) {
      if (!validKpIds.has(kpId)) errors.push(`${rel} (${item.id}): 未注册 kpId ${kpId}`);
    }
  }
  checkDuplicateStems(rel, allItems);
  if ((bank.level || 0) >= 7) {
    const letters = new Set((bank.singleChoice || []).map((item) => item.answer));
    if (letters.size < 3) {
      errors.push(`${rel}: 七级及以上单选答案至少覆盖 3 个选项（当前 ${[...letters].join('、') || '空'}）`);
    }
  }
  for (const c of bank.coding || []) {
    if (c.referenceCode) {
      cppSnippets.push({ source: `${rel}#${c.id}`, code: c.referenceCode });
    }
  }
}

// 6. Optional/CI g++ -std=c++11 syntax check on extracted C++ snippets
let hasGpp = false;
try {
  execFileSync('g++', ['--version'], { stdio: 'ignore' });
  hasGpp = true;
} catch {
  hasGpp = false;
}

if (hasGpp) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gesp-cpp-check-'));
  try {
    for (let i = 0; i < cppSnippets.length; i++) {
      const snip = cppSnippets[i];
      const tmpFile = path.join(tmpDir, `snip_${i}.cpp`);
      fs.writeFileSync(tmpFile, snip.code, 'utf8');
      try {
        execFileSync('g++', ['-std=c++11', '-Wall', '-Wextra', '-fsyntax-only', tmpFile], {
          stdio: 'pipe',
        });
      } catch (err) {
        const stderr = err.stderr ? err.stderr.toString('utf8') : String(err);
        errors.push(`C++11 编译校验失败 [${snip.source}]:\n${stderr.trim()}`);
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
} else if (strictCpp) {
  errors.push('未检测到 g++，但开启了 --strict-cpp 模式');
} else {
  warnings.push(`本机未检测到 g++，已跳过 ${cppSnippets.length} 段 C++11 代码语法检查（GitHub Actions CI 将自动执行严格编译校验）`);
}

console.log(`✅ 校验完成：${lessonFiles.length} 节课程，${exerciseFiles.length} 份练习，${mockFiles.length} 套全真模拟卷，${bankFiles.length} 个阶段题库，${cppSnippets.length} 段 C++11 代码。`);

if (warnings.length > 0) {
  console.log('\n⚠️  提示：');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\n❌ 发现以下内容校验错误：');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
