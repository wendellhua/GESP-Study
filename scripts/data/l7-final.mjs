import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const names = { MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）', PYRAMID: '搭积木金字塔（金字塔原理）' };
const app = 'L7-K05-HASH-APP';
const travel = 'L7-K03-GRAPH-TRAV';
const flood = 'L7-K04-FLOOD-FILL';
const grid = 'L7-K02-DP-2D';
const seq = 'L7-K02-DP-LIS-LCS';
const lesson = (item) => ({ level: 7, type: item.order >= 15 ? 'review' : 'lesson', kidName: names[item.model], ...item });

const anaCode = `#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int count[26] = {};
    if (a.size() != b.size()) {
        cout << "NO\\n";
        return 0;
    }
    for (char ch : a) count[ch - 'a']++;
    for (char ch : b) count[ch - 'a']--;
    for (int i = 0; i < 26; i++) if (count[i] != 0) {
        cout << "NO\\n";
        return 0;
    }
    cout << "YES\\n";
    return 0;
}`;

const friendCode = `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    vector<unordered_set<int> > g(n + 1);
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0;
        cin >> u >> v;
        g[u].insert(v);
        g[v].insert(u);
    }
    int x = 0, y = 0;
    cin >> x >> y;
    int common = 0;
    for (int person : g[x]) if (g[y].count(person)) common++;
    cout << common << endl;
    return 0;
}`;

export const l7FinalLessons = [
  lesson({
    id: 'l7-13-hash-string', order: 13, model: 'MECE', kpIds: [app],
    title: '字母频次签名：判断异位词',
    subtitle: '两串字符排序后相同，或 26 个字母计数互相抵消',
    applyScene: '把长度、字符种类和剩余次数分开检查',
    skill: '用固定数组完成小写字母计数',
    story: '两枚星章上的字母顺序不同。星仔不逐对比较位置，而是数每种字母的个数。',
    worked: 'abc 与 cba 的 a、b、c 都是 1 次，所以是异位词。ab 与 a 的长度不同，直接否决。',
    cardTitle: '异位词三刀',
    card: '- 长度不同一定不是。\n- 长度相同再比较 26 个字母次数。\n- 位置不同没有关系，次数不同才是否决。',
    codeTitle: '26 个字母的异位词判断',
    tts: '先比较长度，再让第一串的字母加一、第二串减一，最后检查是否全部回到零。',
    code: anaCode,
    pitfalls: ['只排序其中一个字符串无法比较。', '大写和小写在本题要按题目约定，不能混用同一下标。'],
    questions: ['为什么长度不同可以直接输出 NO？', '计数数组为什么比双重循环逐字符查找更稳？'],
    prep: '请用切蛋糕法则判断 abc、cba 和 ab、a 两组。',
    refs: [{ title: 'OI Wiki：字符串简介', url: 'https://oi-wiki.org/string/basic/' }],
    parentSummary: '本课用频次签名解决异位词，不把字符串哈希讲成无法验证的魔数。',
    parentNote: '用字母磁贴打乱顺序，让孩子只数数量不看位置。',
    objective: [
      choice('l7-13-q1', [app], 'abc 与 cba 的关系是？', ['A. 完全相同', 'B. 异位词', 'C. 长度不同', 'D. 没有公共字母'], 'B', '字母次数相同而位置不同。'),
      choice('l7-13-q2', [app], '判断小写字母异位词，计数数组长度至少是？', ['A. 2', 'B. 10', 'C. 26', 'D. 128'], 'C', '26 个小写字母各需要一个计数位。'),
      judge('l7-13-q3', [app], '两串长度不同时仍可能是异位词。', false, '异位词包含的字符次数必须完全相同。'),
    ],
    coding: codingTask({
      id: 'l7-13-code-1', title: '星章异位词判断', kpIds: [app],
      description: '输入两串小写字母，若互为异位词输出 YES，否则输出 NO。',
      constraintsHint: '先比长度，再用 26 个计数器抵消。',
      templateCode: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n    \n    return 0;\n}',
      starBreakdown: { S: '两串字母', T: '判断异位词', A: '计数抵消', R: '样例输出 YES' },
      sample: { input: 'abc cba', output: 'YES' },
      hints: ['提示：ab 与 a 应输出 NO。'],
      checks: ['abc cba 输出 YES', 'ab a 输出 NO'],
      referenceCode: anaCode,
    }),
  }),
  lesson({
    id: 'l7-14-graph-hash-combo', order: 14, model: 'STAR', kpIds: [travel, app],
    title: '共同好友：邻接表加上哈希集合',
    subtitle: '遍历一人的朋友，在另一人的集合里 O(1) 询问',
    applyScene: '先定图，再定查询，最后选择集合',
    skill: '用 unordered_set 保存无向好友关系',
    story: '星仔要知道两名同学有多少位共同好友。邻接表负责关系，哈希集合负责快速询问。',
    worked: '1 的朋友是 2 和 3，2 的朋友是 1 和 3。查询 1 与 2 的共同好友只有 3，答案是 1。',
    cardTitle: '共同好友四步',
    card: 'S：无向好友图。\nT：查询两人的共同邻居数。\nA：遍历较小的好友表，在另一表中 count。\nR：本人不把自己算成共同好友。',
    codeTitle: '共同好友计数',
    tts: '用哈希集合保存每个点的邻居，遍历第一个点的邻居并询问第二个集合。',
    code: friendCode,
    pitfalls: ['用 vector 线性查找每个朋友会把复杂度乘上好友数。', '无向边只插入一次，会漏掉另一侧的共同好友。'],
    questions: ['为什么共同好友要查邻居的邻居，而不是直接比较两人编号？', '哈希集合在这里替代了什么慢操作？'],
    prep: '请用破案四步卡讲样例中 3 为什么被计入。',
    refs: [{ title: 'OI Wiki：图的存储', url: 'https://oi-wiki.org/graph/save/' }],
    parentSummary: '本课把图和哈希合成一个可讲清的社交问题。',
    parentNote: '画三个点和两条边，让孩子用手指同时指向两边的朋友名单。',
    objective: [
      choice('l7-14-q1', [travel], '1 连着 2 和 3，2 连着 1 和 3。1 与 2 的共同好友数是？', ['A. 0', 'B. 1', 'C. 2', 'D. 3'], 'B', '只有 3 同时出现在两边。'),
      choice('l7-14-q2', [app], '在好友集合中查找一个人，平均时间是？', ['A. O(1)', 'B. O(n²)', 'C. O(2^n)', 'D. 必须排序'], 'A', '哈希集合平均常数时间查询。'),
      judge('l7-14-q3', [travel], '无向好友关系只需要在其中一个端点的集合里插入。', false, '两边都要能查到这条关系。'),
    ],
    coding: codingTask({
      id: 'l7-14-code-1', title: '两位同学的共同好友', kpIds: [travel],
      description: '输入 n、m、m 条无向好友边，以及查询 x y。输出共同好友人数。',
      constraintsHint: '每个顶点用 unordered_set 保存邻居。',
      templateCode: '#include <iostream>\n#include <unordered_set>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '好友图和两人', T: '共同邻居数', A: '集合查询', R: '样例输出 1' },
      sample: { input: '3 2\\n1 3\\n2 3\\n1 2', output: '1' },
      hints: ['提示：3 是 1 和 2 的共同好友。'],
      checks: ['样例输出 1', '没有把查询者本人算进去'],
      referenceCode: friendCode,
    }),
  }),
  lesson({
    id: 'l7-15-l7-review', order: 15, model: 'PREP', kpIds: [grid, seq, travel, flood, app],
    title: '七级复盘：十条真正会丢分的红灯',
    subtitle: '用一张选型表区分 DP、BFS、泛洪和哈希',
    applyScene: '每条红灯都说出错误结果和修正动作',
    skill: '根据题面关键词选择模型',
    story: '出征 180 分钟考试前，阿尔法导师不再讲新算法，而是逐条点亮七级最容易丢分的红灯。',
    worked: '路线数看右和下；LIS 看一个序列的结尾；LCS 看两个序列的末尾；无权最短路用 BFS；同时蔓延用多源 BFS；计数查询用哈希。样例 1 7 3 5 的 LIS 是 3。',
    cardTitle: '十条红灯',
    card: '1. sin 直接传入角度。\n2. 浮点用双等号。\n3. 无向边只存一端。\n4. 图不标记访问。\n5. BFS 出队才标记。\n6. LIS 输出 dp[n]。\n7. LCS 不等时斜向加一。\n8. 区间 DP 初值设 0。\n9. 对角线误作四连通。\n10. 依赖 unordered_map 的遍历顺序。',
    codeTitle: '复盘题：再写一次 LIS',
    tts: '复盘时重新计算以每个位置结尾的上升长度，并取全局最大值。',
    code: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    int a[1005] = {}, dp[1005] = {}, ans = 0;
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        dp[i] = 1;
        for (int j = 1; j < i; j++) if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        ans = max(ans, dp[i]);
    }
    cout << ans << endl;
    return 0;
}`,
    pitfalls: ['复盘只背模板名，不写状态含义，考试换一层外壳就不会做。', '十条红灯一次都想用上，反而没有针对本题选择模型。'],
    questions: ['看到同时蔓延应该联想到哪种 BFS？', '看到两个字符串保持顺序应联想到 LIS 还是 LCS？'],
    prep: '请孩子任选一条红灯，用四句话讲错例、原因、修正和检查。',
    refs: [{ title: 'CCF GESP 官网', url: 'https://gesp.ccf.org.cn/' }],
    parentSummary: '复盘课把七级模型收成一张选型表，并用旧题重新手算。',
    parentNote: '盖住代码，只留题面，让孩子先说出该用哪一种模型。',
    objective: [
      choice('l7-15-q1', [seq], '序列 1、7、3、5 的 LIS 长度是？', ['A. 2', 'B. 3', 'C. 4', 'D. 1'], 'B', '1、3、5 的长度是 3。'),
      choice('l7-15-q2', [flood], '多处火焰同时蔓延，应选择？', ['A. 单源 DFS', 'B. 多源 BFS', 'C. LCS', 'D. 区间 DP'], 'B', '所有源点同时入队。'),
      judge('l7-15-q3', [travel], '无向图的一条边在邻接表中通常要保存两个方向。', true, '这是七级建图的基本检查。'),
    ],
    coding: codingTask({
      id: 'l7-15-code-1', title: '复盘手算：LIS 长度', kpIds: [seq],
      description: '输入 n 和序列，输出最长严格上升子序列长度。',
      constraintsHint: '答案取所有 dp[i] 的最大值。',
      templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: '序列', T: 'LIS 长度', A: '结尾状态', R: '样例输出 3' },
      sample: { input: '4\\n1 7 3 5', output: '3' },
      hints: ['提示：1、3、5 可以跳过 7。'],
      checks: ['样例输出 3', '没有只输出最后一个 dp'],
      referenceCode: `#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    int a[1005] = {}, dp[1005] = {}, ans = 0;\n    for (int i = 1; i <= n; i++) {\n        cin >> a[i];\n        dp[i] = 1;\n        for (int j = 1; j < i; j++) if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);\n        ans = max(ans, dp[i]);\n    }\n    cout << ans << endl;\n    return 0;\n}`,
    }),
  }),
  lesson({
    id: 'l7-16-csp-bridge', order: 16, model: 'STAR', kpIds: [travel, grid],
    title: 'CSP-J 衔接：先看 n 再写算法',
    subtitle: 'GESP 可多次提交，CSP 复赛没有实时分数',
    applyScene: '用数据范围决定能不能使用平方算法',
    skill: '为自己的程序设计极小、极大和重复边界',
    story: '星仔习惯提交后立刻看分。阿尔法导师提醒：CSP 复赛提交后没有实时反馈，所以进考场前要先算时间预算。',
    worked: 'n=1000 时 n² 是 10^6，通常可以；n=100000 时 n² 是 10^10，不能通过。此时应寻找 O(n log n) 或线性做法，并自己准备空图、单点和重复边。',
    cardTitle: '迁移四步',
    card: 'S：读 n、m 和时限。\nT：选择能在预算内完成的模型。\nA：先写可证明的朴素版本，再替换慢循环。\nR：自己构造边界，不依赖实时评测。',
    codeTitle: '判断平方算法是否安全',
    tts: '当 n 不超过 5000 时认为平方算法安全，否则输出 NO。',
    code: `#include <iostream>
using namespace std;

int main() {
    long long n = 0;
    cin >> n;
    cout << (n <= 5000 ? "YES" : "NO") << endl;
    return 0;
}`,
    pitfalls: ['看到熟悉模板就不看数据范围。', '只测试样例，不测试 n=1、不可达和重复输入。'],
    questions: ['n=100000 时为什么不能直接写二重循环？', '没有实时分数时，自己至少要准备哪三类边界？'],
    prep: '请用破案四步卡说明 1000 和 100000 两个规模的不同选择。',
    refs: [{ title: 'OI Wiki：复杂度', url: 'https://oi-wiki.org/basic/complexity/' }],
    parentSummary: '衔接课训练的是赛制差异和数据范围反射，不额外增加新算法。',
    parentNote: '让孩子先口算 n²，再决定是否打开编辑器。',
    objective: [
      choice('l7-16-q1', [grid], 'n=100000 时，O(n²) 算法大约执行多少次基本操作？', ['A. 10^5', 'B. 10^8', 'C. 10^10', 'D. 10^3'], 'C', '100000 的平方是 10^10。'),
      choice('l7-16-q2', [travel], 'CSP 复赛与 GESP 机考最关键的差别是？', ['A. 不能使用 C++', 'B. 提交后没有实时分数', 'C. 没有编程题', 'D. 不需要复杂度'], 'B', '复赛更依赖自己构造测试。'),
      judge('l7-16-q3', [grid], 'n=1000 的二重循环通常可以在一秒时限内完成。', true, '约 10^6 次操作，远低于常见 10^8 预算。'),
    ],
    coding: codingTask({
      id: 'l7-16-code-1', title: '平方算法安全检查', kpIds: [grid],
      description: '输入 n。若 n 不超过 5000，输出 YES，否则输出 NO。',
      constraintsHint: '这是复杂度预算的最小练习，用 long long 读取 n。',
      templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: '数据规模', T: '判断平方算法', A: '与 5000 比较', R: '1000 输出 YES，100000 输出 NO' },
      sample: { input: '1000', output: 'YES' },
      hints: ['提示：100000 应输出 NO。'],
      checks: ['1000 输出 YES', '100000 输出 NO'],
      referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n = 0;\n    cin >> n;\n    cout << (n <= 5000 ? "YES" : "NO") << endl;\n    return 0;\n}`,
    }),
  }),
  lesson({
    id: 'l7-17-l7-mock-prep', order: 17, model: 'PREP', kpIds: [app, grid],
    title: '180 分钟节奏：50、110、20',
    subtitle: '先稳 50 分客观题，再分层完成两道编程题',
    applyScene: '用四句话复述考场时间分配',
    skill: '统计客观题与编程题得分是否跨过 80',
    story: '星仔把 180 分钟画成三段：前 50 分钟客观题，中间 110 分钟编程题，最后 20 分钟检查边界和 long long。',
    worked: '客观题 30 分，两道编程题各 25 分，总分 80，正好跨过 CSP-J 免初赛参考线。若编程题只拿到部分分，也要先保证可编译和样例正确。',
    cardTitle: '考场四句话',
    card: '结论：先拿稳的分。\n原因：客观题每题只有 2 分，但总分为 50。\n例子：30 加 25 加 25 等于 80。\n确认：最后 20 分钟检查溢出、不可达和重复数据。',
    codeTitle: '判断总分是否达到 80',
    tts: '把客观题和两道编程题的得分相加，大于等于 80 就输出 YES。',
    code: `#include <iostream>
using namespace std;

int main() {
    int objective = 0, first = 0, second = 0;
    cin >> objective >> first >> second;
    cout << (objective + first + second >= 80 ? "YES" : "NO") << endl;
    return 0;
}`,
    pitfalls: ['一开始死磕第二道编程题，导致客观题 50 分没有涂完。', '最后不留时间检查 int 溢出和样例格式。'],
    questions: ['为什么部分分也值得先提交一个正确的慢版本？', '80 分在七级备考中代表哪条衔接线？'],
    prep: '请孩子用四句话讲 50、110、20 的时间安排。',
    refs: [{ title: 'CCF GESP 考试说明', url: 'https://gesp.ccf.org.cn/' }],
    parentSummary: '本课训练考场节奏和 80 分目标，不引入新知识。',
    parentNote: '用闹钟做一次 15 分钟客观题小模拟，练习涂卡速度。',
    objective: [
      choice('l7-17-q1', [grid], '建议的 180 分钟三段时间是？', ['A. 50、110、20', 'B. 10、10、160', 'C. 180、0、0', 'D. 0、180、0'], 'A', '客观、编程、检查三段。'),
      choice('l7-17-q2', [app], '30 加 25 加 25 的总分是？', ['A. 60', 'B. 75', 'C. 80', 'D. 100'], 'C', '正好达到 80 分目标。'),
      judge('l7-17-q3', [grid], '编程题即使暂时不是最优复杂度，也可以先保证样例和部分数据正确。', true, '分层得分比空着不交更稳。'),
    ],
    coding: codingTask({
      id: 'l7-17-code-1', title: '七级目标分检查', kpIds: [app],
      description: '输入客观题和两道编程题得分，总分达到 80 输出 YES，否则输出 NO。',
      constraintsHint: '三数相加后与 80 比较。',
      templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 0, b = 0, c = 0;\n    cin >> a >> b >> c;\n    \n    return 0;\n}',
      starBreakdown: { S: '三项得分', T: '判断是否达到 80', A: '求和比较', R: '样例输出 YES' },
      sample: { input: '30 25 25', output: 'YES' },
      hints: ['提示：30 25 20 应输出 NO。'],
      checks: ['样例输出 YES', '边界 30 25 25 与 30 25 24 都已测试'],
      referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 0, b = 0, c = 0;\n    cin >> a >> b >> c;\n    cout << (a + b + c >= 80 ? "YES" : "NO") << endl;\n    return 0;\n}`,
    }),
  }),
  lesson({
    id: 'l7-18-l7-mock-exam', order: 18, model: 'STAR', kpIds: [grid, travel, app],
    title: '星际航路网终极试炼',
    subtitle: '进入 180 分钟双套模拟卷，交卷后看知识块雷达图',
    applyScene: '用四步完成读题、建模、编码和复盘',
    skill: '在 Dev-C++ 中独立完成一套编程题',
    story: '航路网的终点不是再看一个模板，而是在限时环境里独立做出选择、判断和编程。',
    worked: '第一套卷检查数学库、二维 DP、图和哈希；第二套卷更换数据但使用同一批知识块。交卷后优先复盘错题所属 kpId，而不是只看总分。',
    cardTitle: '模考四步',
    card: 'S：确认 180 分钟和 100 分结构。\nT：客观题稳定，编程题分层。\nA：先写状态或图的含义。\nR：用雷达图回到对应课时。',
    codeTitle: '模考热身：三个数的最大值',
    tts: '读入三个整数并输出最大值，用来检查输入输出状态。',
    code: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int a = 0, b = 0, c = 0;
    cin >> a >> b >> c;
    cout << max(a, max(b, c)) << endl;
    return 0;
}`,
    pitfalls: ['模考时翻开课程模板逐行抄，无法发现自己是否真正会选模型。', '交卷后只看总分，不记录错在哪一个知识块。'],
    questions: ['雷达图上的低分知识块应该回到哪一课？', '热身题通过后，正式考试的第一步是什么？'],
    prep: '请用破案四步卡说出今天模考的时间、目标和复盘方式。',
    refs: [{ title: '本平台七级模拟卷', url: 'https://gesp.ccf.org.cn/' }],
    parentSummary: '本课是考试入口，正文不再扩展新算法。',
    parentNote: '模考期间不要提示答案；结束后只问孩子错题属于哪一个模型。',
    objective: [
      choice('l7-18-q1', [grid], '七级模拟卷的总分结构是？', ['A. 50 分', 'B. 15 道单选、10 道判断、2 道编程，共 100 分', 'C. 只有编程题', 'D. 10 道大题'], 'B', '与 GESP 官方结构一致。'),
      choice('l7-18-q2', [travel], '交卷后最先查看的诊断是？', ['A. 知识块雷达图', 'B. 字体大小', 'C. 安装目录', 'D. 随机颜色'], 'A', '雷达图指向需要回炉的课时。'),
      judge('l7-18-q3', [app], '两套模拟卷应该使用完全相同的题干。', false, '第二套用于检验是否只会记忆第一套答案。'),
    ],
    coding: codingTask({
      id: 'l7-18-code-1', title: '输入输出热身：三个数最大值', kpIds: [grid],
      description: '输入三个整数，输出最大值。',
      constraintsHint: '使用 max，注意三个数都要参与比较。',
      templateCode: '#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 0, b = 0, c = 0;\n    cin >> a >> b >> c;\n    \n    return 0;\n}',
      starBreakdown: { S: '三个整数', T: '最大值', A: '两次 max', R: '样例输出 9' },
      sample: { input: '4 9 2', output: '9' },
      hints: ['提示：负数样例 -1 -5 -3 应输出 -1。'],
      checks: ['样例输出 9', '全负数样例已测试'],
      referenceCode: `#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 0, b = 0, c = 0;\n    cin >> a >> b >> c;\n    cout << max(a, max(b, c)) << endl;\n    return 0;\n}`,
    }),
  }),
];
