import fs from 'node:fs';
import path from 'node:path';
import { writeLesson } from './render-level-lessons.mjs';
import { l7Lessons } from './data/l7-lessons.mjs';
import { l7CoreLessons } from './data/l7-core.mjs';
import { l7GraphLessons } from './data/l7-graph.mjs';
import { l7FinalLessons } from './data/l7-final.mjs';
import { l8Lessons } from './data/l8-lessons.mjs';
import { l8RestLessons } from './data/l8-rest.mjs';
import { l8GraphLessons } from './data/l8-graph.mjs';

const root = process.cwd();
const lessons = [...l7Lessons, ...l7CoreLessons, ...l7GraphLessons, ...l7FinalLessons, ...l8Lessons, ...l8RestLessons, ...l8GraphLessons];
for (const lesson of lessons) writeLesson(lesson);

const levelsPath = path.join(root, 'content', 'syllabus', 'levels.json');
const levels = JSON.parse(fs.readFileSync(levelsPath, 'utf8'));
for (const level of levels.levels) {
  for (const item of level.lessons) {
    const lesson = lessons.find((candidate) => candidate.id === item.id);
    if (!lesson) continue;
    item.title = lesson.title;
    item.subtitle = lesson.subtitle;
    item.type = lesson.type;
    item.kpIds = lesson.kpIds;
    item.thinkingModel = lesson.model;
    item.thinkingKidName = lesson.kidName;
  }
}
fs.writeFileSync(levelsPath, `${JSON.stringify(levels, null, 2)}\n`);

const kpPath = path.join(root, 'content', 'syllabus', 'knowledge-points.json');
const catalog = JSON.parse(fs.readFileSync(kpPath, 'utf8'));
const explicit = {
  'L7-K01-MATH-LIB': 'l7-01-math-functions',
  'L7-K02-DP-2D': 'l7-03-dp-2d-grid',
  'L7-K02-DP-LIS-LCS': 'l7-04-dp-lis-lcs',
  'L7-K02-DP-INTERVAL': 'l7-05-dp-interval',
  'L7-K03-GRAPH-BASIC': 'l7-07-graph-storage',
  'L7-K03-GRAPH-TRAV': 'l7-08-graph-dfs-bfs',
  'L7-K04-FLOOD-FILL': 'l7-09-flood-fill',
  'L7-K05-HASH-BASIC': 'l7-11-hash-theory',
  'L7-K05-HASH-APP': 'l7-12-hash-stl',
  'L8-K01-COUNT': 'l8-01-math-counting',
  'L8-K02-PERM': 'l8-05-permutation-counting',
  'L8-K03-PASCAL': 'l8-04-pascal-combination',
  'L8-K04-DOUBLING': 'l8-06-doubling-basics',
  'L8-K05-GEOMETRY': 'l8-08-geometry-vector',
  'L8-K06-MST': 'l8-10-mst-kruskal',
  'L8-K06-SHORTEST': 'l8-12-shortest-dijkstra',
  'L8-K07-COMPLEXITY': 'l8-14-complexity-selection',
  'L8-K08-OPTIMIZATION': 'l8-15-optimization-toolkit',
};
for (const point of catalog.points) if (explicit[point.id]) point.lessonId = explicit[point.id];
fs.writeFileSync(kpPath, `${JSON.stringify(catalog, null, 2)}\n`);

function syllabus(level, title) {
  const rows = lessons.filter((lesson) => lesson.level === level).map((lesson) => `| ${lesson.order} | ${lesson.title} | ${lesson.subtitle} |`);
  return `# ${title}\n\n| 课时 | 主题 | 学习目标 |\n| --- | --- | --- |\n${rows.join('\n')}\n\n本级课程均包含手算例子、独立代码、专属避坑、家长导学和可核对样例。\n`;
}
fs.writeFileSync(path.join(root, 'docs', 'L7_SYLLABUS.md'), syllabus(7, 'GESP 七级逐课教案大纲'), 'utf8');
fs.writeFileSync(path.join(root, 'docs', 'L8_SYLLABUS.md'), syllabus(8, 'GESP 八级逐课教案大纲'), 'utf8');

function choice(id, kp, stem, options, answer, explanation) {
  return { id, score: 2, kpIds: [kp], stem, options, answer, explanation };
}
function judge(id, kp, stem, answer, explanation) {
  return { id, score: 2, kpIds: [kp], stem, answer, explanation };
}
function program(id, kp, title, description, sample, code) {
  return {
    id, score: 25, kpIds: [kp], title, description, constraintsHint: '先写状态或数据结构含义，再按样例和边界实现。',
    templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}',
    starBreakdown: { S: '读入规模与数据', T: '输出题目要求', A: '使用对应模型', R: '核对样例和边界' },
    samples: [sample], hints: ['提示：先用手算样例，再对照代码。'], selfCheckChecklist: ['样例正确', '边界已测试'],
    rubric: [{ points: 0, label: '未完成' }, { points: 10, label: '部分逻辑正确' }, { points: 20, label: '模型正确但边界不足' }, { points: 25, label: '完全正确' }],
    referenceCode: code,
  };
}
const gridCode = fs.readFileSync(path.join(root, 'content', 'level-7', 'l7-03-dp-2d-grid', 'exercises.json'), 'utf8');
const gridRef = JSON.parse(gridCode).codingProblems[0].referenceCode;
const lcsRef = JSON.parse(fs.readFileSync(path.join(root, 'content', 'level-7', 'l7-06-dp-optimization', 'exercises.json'), 'utf8')).codingProblems[0].referenceCode;
const kruskalRef = JSON.parse(fs.readFileSync(path.join(root, 'content', 'level-8', 'l8-10-mst-kruskal', 'exercises.json'), 'utf8')).codingProblems[0].referenceCode;
const floydRef = JSON.parse(fs.readFileSync(path.join(root, 'content', 'level-8', 'l8-13-shortest-floyd', 'exercises.json'), 'utf8')).codingProblems[0].referenceCode;
const powRef = JSON.parse(fs.readFileSync(path.join(root, 'content', 'level-8', 'l8-06-doubling-basics', 'exercises.json'), 'utf8')).codingProblems[0].referenceCode;
const prefixRef = JSON.parse(fs.readFileSync(path.join(root, 'content', 'level-8', 'l8-15-optimization-toolkit', 'exercises.json'), 'utf8')).codingProblems[0].referenceCode;

function exam(id, level, title, single, tf, coding) {
  return { examId: id, level, title, subtitle: '题干、答案和编程样例均按知识块单独设计。跨级报考为 90 分；七级 80 分、八级 60 分是 CSP 免一轮的另一条规则。', durationMinutes: 180, passingScore: 60, skipLevelScore: 90, sections: { singleChoice: single, trueFalse: tf, coding } };
}
const l7a = [
  choice('l7-m1-sc01', 'L7-K01-MATH-LIB', 'sin(30°) 的值是？', ['A. 0', 'B. 0.5', 'C. 1', 'D. 30'], 'B', '30 度是 π/6，正弦为 1/2。'),
  choice('l7-m1-sc02', 'L7-K01-MATH-LIB', 'log2(32) 等于？', ['A. 4', 'B. 8', 'C. 5', 'D. 16'], 'C', '2^5=32。'),
  choice('l7-m1-sc03', 'L7-K02-DP-2D', '2×3 空棋盘只向右或向下，有几条路线？', ['A. 2', 'B. 4', 'C. 6', 'D. 3'], 'D', 'C(3,1)=3。'),
  choice('l7-m1-sc04', 'L7-K02-DP-LIS-LCS', '序列 3、1、2 的 LIS 长度是？', ['A. 2', 'B. 3', 'C. 1', 'D. 0'], 'A', '1、2 长度为 2。'),
  choice('l7-m1-sc05', 'L7-K02-DP-LIS-LCS', 'ABC 与 AC 的 LCS 长度是？', ['A. 1', 'B. 3', 'C. 2', 'D. 0'], 'C', 'A、C 可以保留。'),
  choice('l7-m1-sc06', 'L7-K02-DP-INTERVAL', '石子 1、3、5、2 的最小合并代价是？', ['A. 11', 'B. 22', 'C. 28', 'D. 9'], 'B', '按最后一刀枚举得到 22。'),
  choice('l7-m1-sc07', 'L7-K03-GRAPH-BASIC', '无向边对度数的影响是？', ['A. 两端都加 1', 'B. 只加起点', 'C. 全部点加 1', 'D. 不加'], 'A', '无向边属于两个端点。'),
  choice('l7-m1-sc08', 'L7-K03-GRAPH-TRAV', '无权图最少边数应使用？', ['A. 哈希', 'B. DFS 第一条路', 'C. BFS', 'D. 排序'], 'C', 'BFS 按层扩展。'),
  choice('l7-m1-sc09', 'L7-K04-FLOOD-FILL', '四方向泛洪不包含？', ['A. 上', 'B. 对角线', 'C. 左', 'D. 下'], 'B', '对角线需题目明确八连通。'),
  choice('l7-m1-sc10', 'L7-K04-FLOOD-FILL', '多源 BFS 初始队列应包含？', ['A. 一个源点', 'B. 所有障碍', 'C. 终点', 'D. 全部源点'], 'D', '所有源点距离为 0。'),
  choice('l7-m1-sc11', 'L7-K05-HASH-BASIC', '7 和 12 对 5 取模落入？', ['A. 不同桶', 'B. 2 号桶', 'C. 0 号桶', 'D. 5 号桶'], 'B', '余数都是 2。'),
  choice('l7-m1-sc12', 'L7-K05-HASH-APP', 'unordered_map 的遍历顺序？', ['A. 字典序', 'B. 插入序', 'C. 不保证', 'D. 从大到小'], 'C', '哈希容器无序。'),
  choice('l7-m1-sc13', 'L7-K05-HASH-APP', 'abc 与 cba 的关系是？', ['A. 异位词', 'B. 长度不同', 'C. 没有公共字母', 'D. 互为前缀'], 'A', '字母次数相同。'),
  choice('l7-m1-sc14', 'L7-K03-GRAPH-TRAV', '图中防止环路的必要措施是？', ['A. 排序', 'B. 标记访问', 'C. 使用 double', 'D. 删除终点'], 'B', '访问标记阻止回到旧点。'),
  choice('l7-m1-sc15', 'L7-K02-DP-2D', '网格障碍格的路线数应是？', ['A. 1', 'B. -1', 'C. 邻居和', 'D. 0'], 'D', '障碍不可达。'),
];
const l7tf = [
  judge('l7-m1-tf01', 'L7-K01-MATH-LIB', 'cmath 的 sin 直接接收角度。', false, '它接收弧度。'),
  judge('l7-m1-tf02', 'L7-K02-DP-LIS-LCS', '子序列必须连续。', false, '连续的是子串。'),
  judge('l7-m1-tf03', 'L7-K02-DP-LIS-LCS', 'LCS 不等时取上方和左方较大值。', true, '不能斜向加一。'),
  judge('l7-m1-tf04', 'L7-K02-DP-INTERVAL', '区间 DP 应按长度从小到大计算。', true, '长区间依赖短区间。'),
  judge('l7-m1-tf05', 'L7-K03-GRAPH-BASIC', '邻接矩阵适合 10 万点的稀疏图。', false, '稀疏大图用邻接表。'),
  judge('l7-m1-tf06', 'L7-K03-GRAPH-TRAV', 'BFS 应在入队时记录距离。', true, '避免重复入队。'),
  judge('l7-m1-tf07', 'L7-K04-FLOOD-FILL', '同一座岛只在首次发现时计数。', true, '随后染色。'),
  judge('l7-m1-tf08', 'L7-K05-HASH-BASIC', '哈希冲突说明两个 key 一定相等。', false, '冲突后还要比较原值。'),
  judge('l7-m1-tf09', 'L7-K05-HASH-APP', '不存在的键经 operator[] 访问会得到默认值。', true, 'int 默认是 0。'),
  judge('l7-m1-tf10', 'L7-K02-DP-2D', '只能右移或下移时，从上到下从左到右填表满足依赖。', true, '依赖上和左。'),
];
const l7b = [
  choice('l7-m2-sc01', 'L7-K01-MATH-LIB', 'sin(90°) 最接近？', ['A. 0', 'B. 0.5', 'C. 1', 'D. 90'], 'C', '90 度是 π/2。'),
  choice('l7-m2-sc02', 'L7-K01-MATH-LIB', 'log10(1000) 等于？', ['A. 2', 'B. 3', 'C. 10', 'D. 100'], 'B', '10^3=1000。'),
  choice('l7-m2-sc03', 'L7-K02-DP-2D', '3×3 空棋盘向右或向下的路线数是？', ['A. 6', 'B. 3', 'C. 9', 'D. 4'], 'A', 'C(4,2)=6。'),
  choice('l7-m2-sc04', 'L7-K02-DP-LIS-LCS', '1、7、3、5 的 LIS 是？', ['A. 2', 'B. 4', 'C. 3', 'D. 1'], 'C', '1、3、5。'),
  choice('l7-m2-sc05', 'L7-K02-DP-LIS-LCS', 'ABCBDAB 与 BDCABA 的 LCS 长度是？', ['A. 4', 'B. 5', 'C. 3', 'D. 7'], 'A', '例如 BCBA。'),
  choice('l7-m2-sc06', 'L7-K02-DP-INTERVAL', '求最小区间代价时，未知状态应初始化为？', ['A. 0', 'B. 极大值', 'C. -1', 'D. 1'], 'B', '0 会被 min 误选。'),
  choice('l7-m2-sc07', 'L7-K03-GRAPH-BASIC', '链状 4 点 3 边的端点度数是？', ['A. 0', 'B. 2', 'C. 3', 'D. 1'], 'D', '端点只连一条边。'),
  choice('l7-m2-sc08', 'L7-K03-GRAPH-TRAV', '图 DFS 不标记访问的后果是？', ['A. 更快', 'B. 可能沿环死循环', 'C. 自动最短', 'D. 没有影响'], 'B', '图可以回到旧顶点。'),
  choice('l7-m2-sc09', 'L7-K04-FLOOD-FILL', '样例左上、中间、右下三块陆地的岛屿数是？', ['A. 1', 'B. 2', 'C. 3', 'D. 8'], 'C', '三块互不相连。'),
  choice('l7-m2-sc10', 'L7-K04-FLOOD-FILL', '同时蔓延时空地距离取？', ['A. 最远火源', 'B. 最近火源', 'C. 火源数量', 'D. 行列和'], 'B', '第一次到达即最近。'),
  choice('l7-m2-sc11', 'L7-K05-HASH-BASIC', '拉链法在冲突后要做什么？', ['A. 丢弃新键', 'B. 只比较桶号', 'C. 继续比较原始键', 'D. 清空哈希'], 'C', '桶号相同不代表键相同。'),
  choice('l7-m2-sc12', 'L7-K05-HASH-APP', 'apple 插入两次后次数是？', ['A. 0', 'B. 1', 'C. 2', 'D. 3'], 'C', '每次加一。'),
  choice('l7-m2-sc13', 'L7-K05-HASH-APP', '小写字母异位词计数数组长度是？', ['A. 2', 'B. 10', 'C. 26', 'D. 100'], 'C', '26 个字母。'),
  choice('l7-m2-sc14', 'L7-K03-GRAPH-BASIC', '稀疏大图优先使用？', ['A. 邻接表', 'B. n×n 矩阵', 'C. 三维数组', 'D. 字符串'], 'A', '只保存真实边。'),
  choice('l7-m2-sc15', 'L7-K02-DP-LIS-LCS', 'LIS 的答案应取？', ['A. dp[1]', 'B. dp[n]', 'C. 所有 dp[i] 的最大值', 'D. 数组和'], 'C', '最长结尾不一定在最后。'),
];
const l7tf2 = [
  judge('l7-m2-tf01', 'L7-K01-MATH-LIB', 'double 可以无条件用双等号比较。', false, '应使用误差。'),
  judge('l7-m2-tf02', 'L7-K02-DP-2D', '起点是障碍时路线数可以为 1。', false, '起点不可走则答案为 0。'),
  judge('l7-m2-tf03', 'L7-K02-DP-LIS-LCS', '严格上升不能连接相等元素。', true, '条件是小于。'),
  judge('l7-m2-tf04', 'L7-K02-DP-INTERVAL', '区间和可以用前缀和 O(1) 得到。', true, 'sum[r]-sum[l-1]。'),
  judge('l7-m2-tf05', 'L7-K03-GRAPH-BASIC', '无向边在邻接表中通常存两次。', true, '两个方向都要查询。'),
  judge('l7-m2-tf06', 'L7-K03-GRAPH-TRAV', 'DFS 第一次到达终点一定是无权最短路。', false, '最短路使用 BFS。'),
  judge('l7-m2-tf07', 'L7-K04-FLOOD-FILL', '多源 BFS 需要为每个源点重启搜索。', false, '同一队列即可。'),
  judge('l7-m2-tf08', 'L7-K05-HASH-BASIC', '负数取模可能得到负下标。', true, '需要修正到非负。'),
  judge('l7-m2-tf09', 'L7-K05-HASH-APP', '需要字典序输出所有键时应优先 unordered_map 遍历。', false, '它不保证顺序。'),
  judge('l7-m2-tf10', 'L7-K03-GRAPH-TRAV', '共同好友可以通过邻居集合查询得到。', true, '遍历一边并查询另一边。'),
];
const l8a = [
  choice('l8-m1-sc01', 'L8-K01-COUNT', '2 种杯型各配 3 种口味，有几种？', ['A. 5', 'B. 6', 'C. 8', 'D. 9'], 'B', '分步用乘法。'),
  choice('l8-m1-sc02', 'L8-K01-COUNT', '2 类与 3 类中只选一件，有几种？', ['A. 5', 'B. 6', 'C. 1', 'D. 23'], 'A', '分类用加法。'),
  choice('l8-m1-sc03', 'L8-K05-GEOMETRY', '2x+y=8 与 x+y=5 的 x 是？', ['A. 2', 'B. 4', 'C. 3', 'D. 5'], 'C', '相减得到 x=3。'),
  choice('l8-m1-sc04', 'L8-K08-OPTIMIZATION', '1 到 100 的和是？', ['A. 5050', 'B. 5000', 'C. 10000', 'D. 101'], 'A', '100×101/2。'),
  choice('l8-m1-sc05', 'L8-K03-PASCAL', 'C(6,2) 等于？', ['A. 12', 'B. 30', 'C. 15', 'D. 6'], 'C', '15。'),
  choice('l8-m1-sc06', 'L8-K02-PERM', '4! 等于？', ['A. 16', 'B. 24', 'C. 12', 'D. 256'], 'B', '24。'),
  choice('l8-m1-sc07', 'L8-K04-DOUBLING', '2^10 mod 1000 等于？', ['A. 1024', 'B. 2', 'C. 0', 'D. 24'], 'D', '末三位是 024。'),
  choice('l8-m1-sc08', 'L8-K04-DOUBLING', '链上 5 的第 3 个祖先是？', ['A. 4', 'B. 2', 'C. 1', 'D. 5'], 'B', '5→4→3→2。'),
  choice('l8-m1-sc09', 'L8-K05-GEOMETRY', '(0,0)、(1,0)、(1,1) 的转向是？', ['A. 左转', 'B. 右转', 'C. 共线', 'D. 重合'], 'A', '叉积为正。'),
  choice('l8-m1-sc10', 'L8-K05-GEOMETRY', '底 4 高 3 的面积是？', ['A. 12', 'B. 7', 'C. 6', 'D. 4'], 'C', '12/2=6。'),
  choice('l8-m1-sc11', 'L8-K06-MST', '边权 1、2、10 的生成树权值是？', ['A. 13', 'B. 10', 'C. 3', 'D. 12'], 'C', '选 1 和 2。'),
  choice('l8-m1-sc12', 'L8-K06-MST', 'n 个点的树有几条边？', ['A. n+1', 'B. n', 'C. 2n', 'D. n-1'], 'D', '连通无环。'),
  choice('l8-m1-sc13', 'L8-K06-SHORTEST', 'Dijkstra 要求边权？', ['A. 非负', 'B. 负数', 'C. 都是 1', 'D. 都相等'], 'A', '否则确定顺序失效。'),
  choice('l8-m1-sc14', 'L8-K06-SHORTEST', 'Floyd 的最外层 k 表示？', ['A. 中转点', 'B. 队列', 'C. 随机数', 'D. 边数'], 'A', '允许使用的中转点。'),
  choice('l8-m1-sc15', 'L8-K07-COMPLEXITY', 'n=100000 更合理的是？', ['A. O(n^3)', 'B. O(2^n)', 'C. O(n log n)', 'D. O(n^2)'], 'C', '平方约为 10^10。'),
];
const l8tf = [
  judge('l8-m1-tf01', 'L8-K01-COUNT', '两类对象一定使用乘法。', false, '也可能是互斥分类。'),
  judge('l8-m1-tf02', 'L8-K05-GEOMETRY', '叉积为负时面积仍取正。', true, '面积使用绝对值。'),
  judge('l8-m1-tf03', 'L8-K08-OPTIMIZATION', 'n×(n+1)/2 应先乘后除。', true, '避免整数截断。'),
  judge('l8-m1-tf04', 'L8-K03-PASCAL', '杨辉三角每行两端都是 1。', true, '组合边界。'),
  judge('l8-m1-tf05', 'L8-K02-PERM', '组合关心元素顺序。', false, '排列才关心顺序。'),
  judge('l8-m1-tf06', 'L8-K04-DOUBLING', '快速幂复杂度是 O(log 指数)。', true, '指数每次减半。'),
  judge('l8-m1-tf07', 'L8-K06-MST', '不连通图也一定有最小生成树。', false, '必须连接所有点。'),
  judge('l8-m1-tf08', 'L8-K06-MST', 'Prim 从不同起点得到的最优总权相同。', true, '连通无向图中成立。'),
  judge('l8-m1-tf09', 'L8-K06-SHORTEST', 'Floyd 循环顺序是 k、i、j。', true, '先定中转点。'),
  judge('l8-m1-tf10', 'L8-K08-OPTIMIZATION', 'prefix[r]-prefix[l] 正好是第 l 到 r 项。', false, '应减 prefix[l-1]。'),
];
const l8b = [
  choice('l8-m2-sc01', 'L8-K01-COUNT', '3 种主食加 4 种饮料，各选一种有几种？', ['A. 7', 'B. 12', 'C. 34', 'D. 1'], 'B', '3×4=12。'),
  choice('l8-m2-sc02', 'L8-K08-OPTIMIZATION', '1+2+4+8+16 等于？', ['A. 30', 'B. 32', 'C. 31', 'D. 16'], 'C', '2^5-1。'),
  choice('l8-m2-sc03', 'L8-K05-GEOMETRY', '方程解中 y 等于？', ['A. 2', 'B. 3', 'C. 5', 'D. 8'], 'A', 'x=3 代回得 y=2。'),
  choice('l8-m2-sc04', 'L8-K03-PASCAL', 'C(5,0) 等于？', ['A. 0', 'B. 5', 'C. 10', 'D. 1'], 'D', '不选也是一种。'),
  choice('l8-m2-sc05', 'L8-K02-PERM', '从 3 人中选 2 人且不计顺序，有几种？', ['A. 6', 'B. 3', 'C. 9', 'D. 1'], 'B', 'C(3,2)=3。'),
  choice('l8-m2-sc06', 'L8-K04-DOUBLING', '快速幂每次对底数做什么？', ['A. 加一', 'B. 平方', 'C. 开方', 'D. 清零'], 'B', '同时指数除以 2。'),
  choice('l8-m2-sc07', 'L8-K04-DOUBLING', 'up[j][x] 表示？', ['A. 第 2^j 个祖先', 'B. 儿子', 'C. 边权', 'D. 深度加 j'], 'A', '倍增定义。'),
  choice('l8-m2-sc08', 'L8-K05-GEOMETRY', '叉积为 0 表示？', ['A. 共线', 'B. 正三角形', 'C. 面积 2', 'D. 垂直'], 'A', '没有左右偏转。'),
  choice('l8-m2-sc09', 'L8-K06-MST', 'Prim 每次新增的是？', ['A. 一个最近新点', 'B. 一条最长边', 'C. 一个环', 'D. 一个随机排列'], 'A', '向外扩张。'),
  choice('l8-m2-sc10', 'L8-K06-SHORTEST', '样例 1→2→3 的最短路是？', ['A. 10', 'B. 13', 'C. 3', 'D. 2'], 'C', '1+2。'),
  choice('l8-m2-sc11', 'L8-K06-SHORTEST', '两个无穷距离相加前应该？', ['A. 直接加', 'B. 判断都不是无穷', 'C. 变成 0', 'D. 删除图'], 'B', '防止溢出。'),
  choice('l8-m2-sc12', 'L8-K07-COMPLEXITY', 'n=1000 的二重循环通常？', ['A. 可以接受', 'B. 一定超时', 'C. 无法编译', 'D. 需要 Floyd'], 'A', '约 10^6 次。'),
  choice('l8-m2-sc13', 'L8-K08-OPTIMIZATION', '前缀 0、1、3、6、10、15 的 2 到 4 项之和是？', ['A. 10', 'B. 6', 'C. 9', 'D. 4'], 'C', '10-1=9。'),
  choice('l8-m2-sc14', 'L8-K06-MST', '3 点只有 1 边时应输出？', ['A. YES', 'B. NO', 'C. 0', 'D. 1'], 'B', '不足以连通。'),
  choice('l8-m2-sc15', 'L8-K07-COMPLEXITY', '八级考试时长是？', ['A. 90 分钟', 'B. 120 分钟', 'C. 180 分钟', 'D. 60 分钟'], 'C', '五到八级 180 分钟。'),
];
const l8tf2 = [
  judge('l8-m2-tf01', 'L8-K01-COUNT', '分步都要完成时使用乘法。', true, '每一步的选择相乘。'),
  judge('l8-m2-tf02', 'L8-K05-GEOMETRY', '共线三点面积为 0。', true, '没有高度。'),
  judge('l8-m2-tf03', 'L8-K04-DOUBLING', '连续跳 k 次父指针与倍增结果相同。', true, '但倍增更快。'),
  judge('l8-m2-tf04', 'L8-K02-PERM', '交换排列中的两个位置通常得到新方案。', true, '顺序重要。'),
  judge('l8-m2-tf05', 'L8-K03-PASCAL', 'C(n,k)=C(n-1,k-1)+C(n-1,k)。', true, '杨辉三角递推。'),
  judge('l8-m2-tf06', 'L8-K06-MST', '边数达到 n-1 就一定连通。', false, '边可能集中并成环。'),
  judge('l8-m2-tf07', 'L8-K06-SHORTEST', '负边可以直接用 Dijkstra。', false, '贪心确定顺序失效。'),
  judge('l8-m2-tf08', 'L8-K06-SHORTEST', 'Floyd 可以一次计算所有点对。', true, '它是全源算法。'),
  judge('l8-m2-tf09', 'L8-K08-OPTIMIZATION', '静态区间和适合前缀和。', true, '预处理后每次 O(1)。'),
  judge('l8-m2-tf10', 'L8-K07-COMPLEXITY', 'CSP 复赛通常没有 GESP 的实时分数。', true, '需要自己构造测试。'),
];

const exams = [
  exam('l7-mock-01', 7, 'GESP C++ 七级全真模拟卷（第一套）', l7a, l7tf, [
    program('l7-m1-code01', 'L7-K02-DP-2D', '带障碍路线数', '输入棋盘，输出从左上到右下只向右或向下的路线数。', { input: '3 3\n...\n.#.\n...', output: '2' }, gridRef),
    program('l7-m1-code02', 'L7-K02-DP-LIS-LCS', '日志 LCS', '输入两串大写字母，输出 LCS 长度。', { input: 'ABCBDAB BDCABA', output: '4' }, lcsRef),
  ]),
  exam('l7-mock-02', 7, 'GESP C++ 七级全真模拟卷（第二套）', l7b, l7tf2, [
    program('l7-m2-code01', 'L7-K04-FLOOD-FILL', '岛屿数量', '输出四方向岛屿数。', { input: '4 5\n11000\n11000\n00100\n00011', output: '3' }, JSON.parse(fs.readFileSync(path.join(root, 'content/level-7/l7-09-flood-fill/exercises.json'), 'utf8')).codingProblems[0].referenceCode),
    program('l7-m2-code02', 'L7-K03-GRAPH-TRAV', '最少航段', '输出 1 到 n 的最少边数。', { input: '4 4\n1 2\n2 4\n1 3\n3 4', output: '2' }, JSON.parse(fs.readFileSync(path.join(root, 'content/level-7/l7-08-graph-dfs-bfs/exercises.json'), 'utf8')).codingProblems[0].referenceCode),
  ]),
  exam('l8-mock-01', 8, 'GESP C++ 八级全真模拟卷（第一套）', l8a, l8tf, [
    program('l8-m1-code01', 'L8-K06-MST', '最小生成树', '输出最小生成树权值，不连通输出 NO。', { input: '3 3\n1 2 1\n2 3 2\n1 3 10', output: '3' }, kruskalRef),
    program('l8-m1-code02', 'L8-K04-DOUBLING', '快速幂', '输出 a^b mod p。', { input: '2 10 1000', output: '24' }, powRef),
  ]),
  exam('l8-mock-02', 8, 'GESP C++ 八级全真模拟卷（第二套）', l8b, l8tf2, [
    program('l8-m2-code01', 'L8-K06-SHORTEST', 'Floyd 最短路', '输出 1 到 n 的最短路。边权非负，走不到时输出 -1。', { input: '3 3\n1 2 1\n2 3 2\n1 3 10', output: '3' }, floydRef),
    program('l8-m2-code02', 'L8-K08-OPTIMIZATION', '区间和', '输出每个询问区间和。', { input: '5 1\n1 2 3 4 5\n2 4', output: '9' }, prefixRef),
  ]),
];
for (const paper of exams) fs.writeFileSync(path.join(root, 'content', `level-${paper.level}`, paper.examId.endsWith('01') ? 'mock-exam-01.json' : 'mock-exam-02.json'), `${JSON.stringify(paper, null, 2)}\n`);

function bank(level, title, singles, judges, codes) {
  return { level, title, description: '用于均衡组卷和薄弱点组卷，题干不与固定卷重复。', singleChoice: singles, trueFalse: judges, coding: codes };
}
fs.writeFileSync(path.join(root, 'content/level-7/question-bank.json'), `${JSON.stringify(bank(7, 'GESP 七级扩展题库', [
  choice('l7-bk-sc01', 'L7-K01-MATH-LIB', 'log2(8) 等于？', ['A. 2', 'B. 3', 'C. 4', 'D. 8'], 'B', '2^3=8。'),
  choice('l7-bk-sc02', 'L7-K02-DP-2D', '1×1 空棋盘路线数是？', ['A. 0', 'B. 1', 'C. 2', 'D. 4'], 'B', '起点即终点。'),
  choice('l7-bk-sc03', 'L7-K02-DP-LIS-LCS', '全相等序列的严格 LIS 是？', ['A. 1', 'B. 序列长度', 'C. 0', 'D. 2'], 'A', '严格上升不能连接相等项。'),
  choice('l7-bk-sc04', 'L7-K02-DP-INTERVAL', '两堆石子 4 和 6 的合并代价是？', ['A. 4', 'B. 6', 'C. 24', 'D. 10'], 'D', '代价是两堆之和。'),
  choice('l7-bk-sc05', 'L7-K03-GRAPH-BASIC', '有向边 u→v 会增加谁的出度？', ['A. u', 'B. v', 'C. 所有点', 'D. 无人'], 'A', '出度属于起点。'),
  choice('l7-bk-sc06', 'L7-K03-GRAPH-TRAV', 'dist 初始 -1 同时表示？', ['A. 距离为零', 'B. 未访问或不可达', 'C. 有环', 'D. 权值为负'], 'B', '到达后会被改写。'),
  choice('l7-bk-sc07', 'L7-K04-FLOOD-FILL', '全是 0 的网格岛屿数是？', ['A. 0', 'B. 1', 'C. n', 'D. n×m'], 'A', '没有陆地。'),
  choice('l7-bk-sc08', 'L7-K04-FLOOD-FILL', '火源格初始距离是？', ['A. 1', 'B. 无穷', 'C. 0', 'D. -2'], 'C', '火源已经燃烧。'),
  choice('l7-bk-sc09', 'L7-K05-HASH-BASIC', '开放定址与拉链法都在解决？', ['A. 冲突', 'B. 排序', 'C. 负环', 'D. 浮点误差'], 'A', '两者都是冲突策略。'),
  choice('l7-bk-sc10', 'L7-K05-HASH-APP', '查询从未出现的单词应输出？', ['A. -1', 'B. 1', 'C. 0', 'D. 单词长度'], 'C', '默认次数为 0。'),
  choice('l7-bk-sc11', 'L7-K05-HASH-APP', 'ab 与 a 是异位词吗？', ['A. 是', 'B. 不是', 'C. 只有大写时是', 'D. 无法判断'], 'B', '长度不同。'),
  choice('l7-bk-sc12', 'L7-K03-GRAPH-TRAV', '1 连 3、2 连 3，共同好友数是？', ['A. 0', 'B. 1', 'C. 2', 'D. 3'], 'B', '共同好友是 3。'),
  choice('l7-bk-sc13', 'L7-K02-DP-LIS-LCS', 'AA 与 AAA 的 LCS 长度是？', ['A. 1', 'B. 2', 'C. 3', 'D. 0'], 'B', '只能按较短串保留两个 A。'),
  choice('l7-bk-sc14', 'L7-K03-GRAPH-BASIC', '邻接矩阵查直接边的时间是？', ['A. O(n)', 'B. O(1)', 'C. O(n^2)', 'D. O(log n)'], 'B', '直接看对应格子。'),
  choice('l7-bk-sc15', 'L7-K01-MATH-LIB', '比较浮点相等应使用？', ['A. 双等号', 'B. 误差范围', 'C. 字符串长度', 'D. 哈希桶'], 'B', '浮点有舍入误差。'),
  choice('l7-bk-sc16', 'L7-K02-DP-2D', '滚动数组适用于？', ['A. 只依赖上一行的 DP', 'B. 任意递归', 'C. 图的负环', 'D. 浮点三角函数'], 'A', '旧行可以覆盖。'),
  choice('l7-bk-sc17', 'L7-K04-FLOOD-FILL', '染色的作用是？', ['A. 让同一连通块不再重复计数', 'B. 增加路线', 'C. 排序', 'D. 取模'], 'A', '标记已处理。'),
  choice('l7-bk-sc18', 'L7-K03-GRAPH-TRAV', 'BFS 使用的容器是？', ['A. 栈', 'B. 队列', 'C. 集合排序', 'D. 矩阵对角线'], 'B', '先进先出保证按层。'),
], [
  judge('l7-bk-tf01', 'L7-K01-MATH-LIB', 'exp 与 log 描述增长和还原增长的互逆关系。', true, '这是 M08 的核心。'),
  judge('l7-bk-tf02', 'L7-K02-DP-2D', '障碍格可以向后传递路线。', false, '障碍路线数为 0。'),
  judge('l7-bk-tf03', 'L7-K02-DP-LIS-LCS', 'LIS 的 dp[i] 至少为 1。', true, '单个元素本身是序列。'),
  judge('l7-bk-tf04', 'L7-K02-DP-INTERVAL', '最小代价 DP 可以把未知值设为 0。', false, '0 会被当成更优。'),
  judge('l7-bk-tf05', 'L7-K03-GRAPH-BASIC', '孤立点度数为 0。', true, '没有边相连。'),
  judge('l7-bk-tf06', 'L7-K03-GRAPH-TRAV', '出队后才标记访问可能重复入队。', true, '应提前标记。'),
  judge('l7-bk-tf07', 'L7-K04-FLOOD-FILL', '八连通需要题目明确说明。', true, '默认四方向不含对角线。'),
  judge('l7-bk-tf08', 'L7-K05-HASH-BASIC', '拉链法允许一个桶保存多个键。', true, '这是冲突处理。'),
  judge('l7-bk-tf09', 'L7-K05-HASH-APP', 'unordered_set 适合快速判断元素是否存在。', true, '平均 O(1) 查询。'),
  judge('l7-bk-tf10', 'L7-K02-DP-LIS-LCS', 'LCS 可以改变其中一串的字符顺序。', false, '必须保持原顺序。'),
  judge('l7-bk-tf11', 'L7-K03-GRAPH-BASIC', '邻接表遍历某个点时只访问真实邻居。', true, '不会扫描所有顶点。'),
  judge('l7-bk-tf12', 'L7-K04-FLOOD-FILL', '多源 BFS 的源点可以分属不同位置。', true, '它们同时入队。'),
], [
  program('l7-bk-code01', 'L7-K05-HASH-APP', '单词次数', '输出查询单词次数。', { input: '3\napple banana apple\napple', output: '2' }, JSON.parse(fs.readFileSync('content/level-7/l7-12-hash-stl/exercises.json', 'utf8')).codingProblems[0].referenceCode),
  program('l7-bk-code02', 'L7-K02-DP-LIS-LCS', 'LIS 长度', '输出严格 LIS 长度。', { input: '7\n1 7 3 5 9 4 8', output: '4' }, JSON.parse(fs.readFileSync('content/level-7/l7-04-dp-lis-lcs/exercises.json', 'utf8')).codingProblems[0].referenceCode),
  program('l7-bk-code03', 'L7-K04-FLOOD-FILL', '最近火焰最大时间', '输出多源蔓延最大距离。', { input: '3 4\nF..#\n....\n...F', output: '3' }, JSON.parse(fs.readFileSync('content/level-7/l7-10-multi-source-flood/exercises.json', 'utf8')).codingProblems[0].referenceCode),
]), null, 2)}\n`);
fs.writeFileSync(path.join(root, 'content/level-8/question-bank.json'), `${JSON.stringify(bank(8, 'GESP 八级扩展题库', [
  choice('l8-bk-sc01', 'L8-K01-COUNT', '4×5 的分步选择有多少种？', ['A. 9', 'B. 20', 'C. 45', 'D. 1'], 'B', '4×5=20。'),
  choice('l8-bk-sc02', 'L8-K02-PERM', '3! 等于？', ['A. 3', 'B. 9', 'C. 6', 'D. 27'], 'C', '6。'),
  choice('l8-bk-sc03', 'L8-K03-PASCAL', 'C(4,1) 等于？', ['A. 1', 'B. 4', 'C. 6', 'D. 24'], 'B', '四个元素各选一个。'),
  choice('l8-bk-sc04', 'L8-K04-DOUBLING', '2^3 mod 5 等于？', ['A. 3', 'B. 8', 'C. 1', 'D. 2'], 'A', '8 mod 5=3。'),
  choice('l8-bk-sc05', 'L8-K04-DOUBLING', '链上 4 的第 1 个祖先是？', ['A. 4', 'B. 2', 'C. 3', 'D. 1'], 'C', '父亲是 3。'),
  choice('l8-bk-sc06', 'L8-K05-GEOMETRY', '点 (0,0)、(2,0)、(0,2) 的面积是？', ['A. 4', 'B. 2', 'C. 8', 'D. 1'], 'B', '2×2/2=2。'),
  choice('l8-bk-sc07', 'L8-K05-GEOMETRY', '三点共线时转向输出？', ['A. LEFT', 'B. RIGHT', 'C. COLLINEAR', 'D. AREA'], 'C', '叉积为 0。'),
  choice('l8-bk-sc08', 'L8-K06-MST', 'Kruskal 跳过同一集合的边是为了？', ['A. 防止成环', 'B. 增加负环', 'C. 排序点', 'D. 计算面积'], 'A', '同一集合已连通。'),
  choice('l8-bk-sc09', 'L8-K06-MST', 'Prim 起点的初始距离记为？', ['A. 第一条边权', 'B. 0', 'C. 无穷', 'D. n'], 'B', '起点已在连通块中。'),
  choice('l8-bk-sc10', 'L8-K06-SHORTEST', '直达 10、中转 1+2，最短是？', ['A. 10', 'B. 12', 'C. 3', 'D. 1'], 'C', '选择中转。'),
  choice('l8-bk-sc11', 'L8-K06-SHORTEST', 'Floyd 适合？', ['A. 点数较小的全源最短路', 'B. 只能单源且必须负环', 'C. 排序字符串', 'D. 计算阶乘'], 'A', '三重循环是 O(n^3)。'),
  choice('l8-bk-sc12', 'L8-K07-COMPLEXITY', 'n=10000000 更应追求？', ['A. 立方', 'B. 平方', 'C. 线性或 n log n', 'D. 指数'], 'C', '平方已远超预算。'),
  choice('l8-bk-sc13', 'L8-K08-OPTIMIZATION', '1 到 5 的公式和是？', ['A. 10', 'B. 15', 'C. 25', 'D. 5'], 'B', '5×6/2=15。'),
  choice('l8-bk-sc14', 'L8-K08-OPTIMIZATION', '区间和应减去哪个前缀？', ['A. prefix[l]', 'B. prefix[r]', 'C. prefix[l-1]', 'D. prefix[0] 以外的随机项'], 'C', '这样才能包含第 l 项。'),
  choice('l8-bk-sc15', 'L8-K01-COUNT', '鸽巢原理关注的是？', ['A. 最坏情况下某个容器至少有多少', 'B. 图形面积', 'C. 负边', 'D. 快速幂'], 'A', '它给出必然性而不是具体编号。'),
  choice('l8-bk-sc16', 'L8-K04-DOUBLING', '快速幂指数为 0 时结果是？', ['A. 0', 'B. 底数', 'C. 1', 'D. 模数'], 'C', '任何非零数的 0 次幂为 1。'),
  choice('l8-bk-sc17', 'L8-K06-MST', '生成树算法结束后 used 应等于？', ['A. n', 'B. n-1', 'C. m', 'D. 0'], 'B', '否则没有连通全部点。'),
  choice('l8-bk-sc18', 'L8-K07-COMPLEXITY', '自测至少应包含？', ['A. 只有公开样例', 'B. 极小、重复和断开等边界', 'C. 随机音乐', 'D. 编辑器主题'], 'B', 'CSP 没有实时分数。'),
], [
  judge('l8-bk-tf01', 'L8-K01-COUNT', '互斥分类使用加法原理。', true, '只完成其中一类。'),
  judge('l8-bk-tf02', 'L8-K02-PERM', '组合数 C(n,k) 等于 n!。', false, '还要除掉重复顺序。'),
  judge('l8-bk-tf03', 'L8-K03-PASCAL', '组合递推可以用 long long 降低溢出风险。', true, '中间值可能很大。'),
  judge('l8-bk-tf04', 'L8-K04-DOUBLING', 'up 表必须按幂次从小到大填写。', true, '大幂次依赖小幂次。'),
  judge('l8-bk-tf05', 'L8-K05-GEOMETRY', '面积可以直接输出带符号叉积。', false, '面积应为非负。'),
  judge('l8-bk-tf06', 'L8-K05-GEOMETRY', '整数坐标应优先用整数叉积。', true, '避免浮点误差。'),
  judge('l8-bk-tf07', 'L8-K06-MST', 'Kruskal 与 Prim 在连通图上的最优权值相同。', true, '过程可以不同。'),
  judge('l8-bk-tf08', 'L8-K06-SHORTEST', 'Dijkstra 的过期队列记录应跳过。', true, '比较弹出值与当前 dist。'),
  judge('l8-bk-tf09', 'L8-K06-SHORTEST', 'Floyd 可以不判断无穷直接相加。', false, '可能溢出。'),
  judge('l8-bk-tf10', 'L8-K07-COMPLEXITY', '数据范围是选题算法的第一依据。', true, '先预算再编码。'),
  judge('l8-bk-tf11', 'L8-K08-OPTIMIZATION', '高斯求和可以替代逐个数循环。', true, '公式是 O(1)。'),
  judge('l8-bk-tf12', 'L8-K06-MST', '输出 MAYBE 表示仅凭边数还不能证明连通。', true, '边可能分布不均。'),
], [
  program('l8-bk-code01', 'L8-K03-PASCAL', '组合数', '输出 C(n,k)。', { input: '6 2', output: '15' }, JSON.parse(fs.readFileSync('content/level-8/l8-04-pascal-combination/exercises.json', 'utf8')).codingProblems[0].referenceCode),
  program('l8-bk-code02', 'L8-K06-MST', 'Prim 生成树', '输出 Prim 权值或不连通 NO。', { input: '3 3\n1 2 1\n2 3 2\n1 3 10', output: '3' }, JSON.parse(fs.readFileSync('content/level-8/l8-11-mst-prim/exercises.json', 'utf8')).codingProblems[0].referenceCode),
  program('l8-bk-code03', 'L8-K04-DOUBLING', '第 k 个祖先', '输出链上第 k 祖。', { input: '5 5 3', output: '2' }, JSON.parse(fs.readFileSync('content/level-8/l8-07-doubling-tree/exercises.json', 'utf8')).codingProblems[0].referenceCode),
]), null, 2)}\n`);

console.log(`Rebuilt ${lessons.length} high-level lessons and exams.`);
