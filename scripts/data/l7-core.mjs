import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const names = { PYRAMID: '搭积木金字塔（金字塔原理）', MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）' };
const grid = 'L7-K02-DP-2D';
const seq = 'L7-K02-DP-LIS-LCS';
const interval = 'L7-K02-DP-INTERVAL';
const graph = 'L7-K03-GRAPH-BASIC';
const travel = 'L7-K03-GRAPH-TRAV';
const flood = 'L7-K04-FLOOD-FILL';
const hash = 'L7-K05-HASH-BASIC';
const app = 'L7-K05-HASH-APP';

function lesson(item) {
  return { level: 7, type: item.order >= 15 ? 'review' : 'lesson', kidName: names[item.model], ...item };
}
function task(item) { return codingTask(item); }

const gridCode = `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    string g[35];
    for (int i = 0; i < n; i++) cin >> g[i];
    long long dp[35][35] = {};
    if (g[0][0] == '.') dp[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (g[i][j] == '#') continue;
            if (i > 0) dp[i][j] += dp[i - 1][j];
            if (j > 0) dp[i][j] += dp[i][j - 1];
        }
    }
    cout << dp[n - 1][m - 1] << endl;
    return 0;
}`;

const lisCode = `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    int a[1005] = {}, dp[1005] = {};
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        dp[i] = 1;
        for (int j = 1; j < i; j++) if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        ans = max(ans, dp[i]);
    }
    cout << ans << endl;
    return 0;
}`;

const lcsCode = `#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int dp[505][505] = {};
    for (int i = 1; i <= (int)a.size(); i++) {
        for (int j = 1; j <= (int)b.size(); j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    cout << dp[a.size()][b.size()] << endl;
    return 0;
}`;

const stoneCode = `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    long long a[105] = {}, sum[105] = {}, dp[105][105] = {};
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        sum[i] = sum[i - 1] + a[i];
    }
    for (int len = 2; len <= n; len++) {
        for (int l = 1; l + len - 1 <= n; l++) {
            int r = l + len - 1;
            dp[l][r] = 1000000000000000000LL;
            for (int k = l; k < r; k++) dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + sum[r] - sum[l - 1]);
        }
    }
    cout << dp[1][n] << endl;
    return 0;
}`;

export const l7CoreLessons = [
  lesson({
    id: 'l7-03-dp-2d-grid', order: 3, model: 'PYRAMID', kpIds: [grid],
    title: '二维路径 DP：只能向右或向下',
    subtitle: '定义 dp[i][j] 为到达该格的路线数，障碍格保持为 0',
    applyScene: '把二维表拆成起点、到达方式和障碍三类',
    skill: '按行优先顺序填写二维 dp，并处理障碍',
    story: '星仔要从棋盘左上角走到右下角，每次只能向右或向下。格子上的井号是陨石，不能踩。',
    worked: '2 行 3 列全是空地时，需要 1 次向下和 2 次向右，路线数是 C(3,1)=3。中心有障碍的 3×3 棋盘只剩左右两条绕行路线，答案是 2。',
    cardTitle: '路径表三层',
    card: '1. dp[i][j] 表示走到第 i 行第 j 列的路线数。\n2. 空地等于上格加左格。\n3. 障碍、越界和起点要单独处理。',
    codeTitle: '带障碍的网格路线计数',
    tts: '起点路线数设为一，每个空地累加上方和左方，障碍格直接跳过。',
    code: gridCode,
    pitfalls: ['起点本身是障碍时必须输出 0，不能习惯性设成 1。', '循环中先判断障碍，避免把已经清零的格子又加上邻居。'],
    questions: ['为什么只能向右、向下的格子不会形成环？', '障碍格为什么保持 0，而不是减一？'],
    prep: '请用搭积木金字塔讲清 dp 的含义、转移和 2×2 空棋盘答案 2。',
    refs: [{ title: '洛谷 P1002 过河卒', url: 'https://www.luogu.com.cn/problem/P1002' }],
    parentSummary: '本课把一维计数推进到二维棋盘，核心是每个格子只依赖上方和左方。',
    parentNote: '在纸上画 2×3 棋盘，让孩子把 3 条路线逐格填进表格。',
    objective: [
      choice('l7-03-q1', [grid], '从 2×3 空棋盘左上角只向右或向下走到右下角，有几条路线？', ['A. 2', 'B. 3', 'C. 4', 'D. 6'], 'B', '1 次向下、2 次向右，共 C(3,1)=3 条。'),
      choice('l7-03-q2', [grid], '网格 DP 中障碍格的路线数应设为？', ['A. 1', 'B. 邻居之和', 'C. 0', 'D. -1'], 'C', '障碍不能到达，也不向后传递路线。'),
      judge('l7-03-q3', [grid], '只能向右或向下走时，按从上到下、从左到右填表可以保证依赖项已经算完。', true, '每个格子只依赖上和左，这个顺序满足依赖。'),
    ],
    coding: task({
      id: 'l7-03-code-1', title: '陨石棋盘的路线数', kpIds: [grid],
      description: '输入 n、m 和只含点号或井号的棋盘。从左上角只能向右或向下走到右下角，求路线数。',
      constraintsHint: 'dp[0][0] 仅在起点可走时为 1；井号跳过。',
      templateCode: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '带障碍棋盘', T: '输出路线数', A: '二维递推', R: '用中心障碍样例得到 2' },
      sample: { input: '3 3\\n...\\n.#.\\n...', output: '2' },
      hints: ['提示：先处理起点，再按行遍历。'],
      checks: ['中心障碍样例输出 2', '起点为井号时输出 0'],
      referenceCode: gridCode,
      externalOj: { platform: '洛谷', label: '同类路径题：P1002 过河卒', url: 'https://www.luogu.com.cn/problem/P1002' },
    }),
  }),
  lesson({
    id: 'l7-04-dp-lis-lcs', order: 4, model: 'MECE', kpIds: [seq],
    title: '最长上升子序列（LIS）',
    subtitle: 'dp[i] 表示以第 i 个数结尾的最长上升长度',
    applyScene: '区分子串必须连续、子序列可以跳过',
    skill: '用双重循环完成 O(n^2) LIS',
    story: '星仔挑选能量水晶，后选的水晶必须比前面某颗更大，但可以跳过中间的水晶。',
    worked: '序列 1 7 3 5 9 4 8 的一种最长上升子序列是 1、3、5、8，长度为 4。dp[i] 至少是 1，只有 a[j] < a[i] 时才能从 dp[j] 转移。',
    cardTitle: '子序列两问',
    card: '- 连续子串不能跳过元素。\n- 上升子序列可以跳过，但结尾必须严格更大。\n- 答案是所有 dp[i] 的最大值，不一定是 dp[n]。',
    codeTitle: 'O(n^2) 最长严格上升子序列',
    tts: '每个位置先把自己设为长度一，再尝试接到前面更小元素的序列后面。',
    code: lisCode,
    pitfalls: ['把小于写成小于等于会把相等元素算成严格上升。', '只输出 dp[n] 会漏掉最高点不在末尾的序列。'],
    questions: ['为什么 dp[i] 的初值是 1 而不是 0？', '序列末尾突然变小，答案还要检查前面吗？'],
    prep: '请用切蛋糕法则区分子串、子序列和上升子序列，并用 1 7 3 5 演示。',
    refs: [{ title: 'OI Wiki：最长上升子序列', url: 'https://oi-wiki.org/dp/basic/#lis' }],
    parentSummary: '本课只攻严格上升的 O(n^2) LIS。LCS 在后面单独用二维表讲解。',
    parentNote: '让孩子把每个 dp[i] 写在数字下面，亲眼看到答案取的是最大值。洛谷 P1020 是不上升子序列，而且数据范围需要 O(n log n)，不要拿本课代码直接提交。',
    objective: [
      choice('l7-04-q1', [seq], '序列 3、1、2 的 LIS 长度是？', ['A. 1', 'B. 2', 'C. 3', 'D. 0'], 'B', '1、2 是最长严格上升子序列。'),
      choice('l7-04-q2', [seq], 'LIS 中 dp[i] 的正确定义是？', ['A. 前 i 个数的最大值', 'B. 以 a[i] 结尾的最长上升长度', 'C. 全部上升序列个数', 'D. a[i] 出现次数'], 'B', '结尾固定后才能无后效地转移。'),
      judge('l7-04-q3', [seq], '子序列必须占据原数组中一段连续位置。', false, '连续的是子串；子序列只需保持原来的相对顺序。'),
    ],
    coding: task({
      id: 'l7-04-code-1', title: '能量水晶最长上升序列', kpIds: [seq],
      description: '输入 n 和 n 个整数，求最长严格上升子序列的长度。',
      constraintsHint: 'dp[i] 初始化为 1，只在 a[j] < a[i] 时转移。',
      templateCode: '#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: 'n 个水晶能量', T: '输出 LIS 长度', A: '以每个位置结尾做转移', R: '样例长度为 4' },
      sample: { input: '7\\n1 7 3 5 9 4 8', output: '4' },
      extraSamples: [{ input: '3\\n5 5 5', output: '1' }],
      hints: ['提示：1、3、5、8 是一条合法序列。', '提示：全部相等时，严格上升长度只有 1。'],
      checks: ['样例输出 4', '全相等样例输出 1'],
      referenceCode: lisCode,
      externalOj: { platform: 'OI Wiki', label: '对照 O(n^2) 严格 LIS；不要直接提交 P1020', url: 'https://oi-wiki.org/dp/basic/#lis' },
    }),
  }),
  lesson({
    id: 'l7-05-dp-interval', order: 5, model: 'STAR', kpIds: [interval],
    title: '区间 DP：石子合并的最后一刀',
    subtitle: '按区间长度枚举，最后一次分割点决定代价',
    applyScene: '用 STAR 标出已知石子、最后一刀、左右子区间和答案',
    skill: '用前缀和与三重循环计算石子合并',
    story: '一排能量石每次合并相邻两堆，代价是两堆之和。星仔发现最后一刀一定把整排放成左右两段。',
    worked: '石子 1、3、5、2 的前缀和是 0、1、4、9、11。枚举最后一刀后，最小总代价是 22。短区间必须先算完，长区间才能使用。',
    cardTitle: '石子合并四步',
    card: 'S：每堆重量已知。\nT：求合并成一堆的最小代价。\nA：枚举最后分割点 k。\nR：代价加上区间总和，并先算短区间。',
    codeTitle: '石子合并区间 DP',
    tts: '先做前缀和，再按区间长度枚举左右端点和最后一刀。',
    code: stoneCode,
    pitfalls: ['先枚举起点再枚举长度，会导致长区间使用尚未计算的短区间。', 'dp 初值应是极大值；用 0 会让最小代价永远是 0。'],
    questions: ['最后一刀为什么一定把区间分成两段？', '区间和为什么可以用前缀和在常数时间得到？'],
    prep: '请用破案四步卡讲 1、3、5、2 的最后一刀可能切在哪里。',
    refs: [{ title: 'OI Wiki：区间 DP', url: 'https://oi-wiki.org/dp/interval/' }],
    parentSummary: '区间 DP 的顺序是长度从小到大，不是从左到右随意填表。',
    parentNote: '用四枚硬币演示每次合并都要支付当前两堆之和。',
    objective: [
      choice('l7-05-q1', [interval], '石子 1、3、5、2 合并成一堆的最小代价是？', ['A. 11', 'B. 18', 'C. 22', 'D. 28'], 'C', '按最后分割点枚举，最小代价为 22。'),
      choice('l7-05-q2', [interval], '区间 DP 最稳妥的枚举顺序是？', ['A. 长度从小到大', 'B. 长度从大到小', 'C. 随机枚举', 'D. 只枚举中点'], 'A', '长区间依赖它内部的短区间。'),
      judge('l7-05-q3', [interval], '求最小代价时，未计算状态可以初始化为 0。', false, '0 会被 min 当成更优答案。'),
    ],
    coding: task({
      id: 'l7-05-code-1', title: '合并能量石的最小代价', kpIds: [interval],
      description: '输入 n 和 n 堆石子重量，每次合并相邻两段，代价为该段重量和。输出全部合并的最小代价。',
      constraintsHint: '按长度从小到大，枚举最后一刀，并用前缀和求区间和。',
      templateCode: '#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: '一排石子', T: '最小合并代价', A: '枚举区间与分割点', R: '样例输出 22' },
      sample: { input: '4\\n1 3 5 2', output: '22' },
      hints: ['提示：dp 的未知状态先设成极大值。'],
      checks: ['样例输出 22', '两堆石子的代价等于两堆之和'],
      referenceCode: stoneCode,
    }),
  }),
  lesson({
    id: 'l7-06-dp-optimization', order: 6, model: 'PREP', kpIds: [seq],
    title: '最长公共子序列（LCS）与滚动数组',
    subtitle: '字符相等走斜上方，不相等取上或左的较大值',
    applyScene: '用四句话讲清相等、不相等、边界和空间压缩',
    skill: '填写 LCS 二维表，并知道它可压成两行',
    story: '两份星图日志删掉一些字符后可能变成同一串。星仔要找保留顺序的最长公共部分。',
    worked: 'ABCBDAB 与 BDCABA 的 LCS 长度是 4，例如 BCBA。相等时使用左上角加一；不等时不能斜着加，只能从上或左继承。',
    cardTitle: 'LCS 四句话',
    card: '结论：公共子序列保持两串原顺序。\n原因：末尾字符只有相等或不等两类。\n例子：A 与 A 的长度是 1，A 与 B 的长度是 0。\n确认：二维表只依赖上一行时可以滚动覆盖。',
    codeTitle: '二维 LCS 长度',
    tts: '末尾字符相等就让左上角加一，否则取上方和左方的较大值。',
    code: lcsCode,
    pitfalls: ['不等时误用左上角加一会把不同字符算进公共序列。', '滚动数组若从左向右覆盖，可能把本行刚刚算出的左值当成上一行。'],
    questions: ['LCS 与 LIS 分别比较的是几条序列？', '为什么相等时要看左上角而不是正上方？'],
    prep: '请孩子讲 ABC 与 AC 的表格，说明答案为什么是 2。',
    refs: [{ title: 'OI Wiki：最长公共子序列', url: 'https://oi-wiki.org/dp/basic/#lcs' }],
    parentSummary: '本课单独把 LCS 从 LIS 中拆开，并用最小表格演示斜向转移。',
    parentNote: '用两排字母卡片，只允许删除、不允许调换顺序。洛谷 P1439 会把排列 LCS 化成 LIS，数据范围到 10^5，本课二维表不能直接提交。',
    objective: [
      choice('l7-06-q1', [seq], 'ABC 与 AC 的 LCS 长度是？', ['A. 1', 'B. 2', 'C. 3', 'D. 0'], 'B', 'A、C 按原顺序保留。'),
      choice('l7-06-q2', [seq], '两个末尾字符不相等时，dp[i][j] 应取？', ['A. 左上角加 1', 'B. 上方和左方的较大值', 'C. 上方加左方', 'D. 0'], 'B', '不能把不同字符算作匹配。'),
      judge('l7-06-q3', [seq], 'LCS 允许改变其中一串字符的先后顺序。', false, '子序列必须保持各自原有顺序。'),
    ],
    coding: task({
      id: 'l7-06-code-1', title: '两份日志的最长公共子序列', kpIds: [seq],
      description: '输入两串仅含大写字母的字符串，输出 LCS 长度。',
      constraintsHint: '相等使用左上角加一，不等取上、左最大值。',
      templateCode: '#include <algorithm>\n#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n    \n    return 0;\n}',
      starBreakdown: { S: '两串日志', T: 'LCS 长度', A: '二维转移', R: '样例输出 4' },
      sample: { input: 'ABCBDAB BDCABA', output: '4' },
      extraSamples: [{ input: 'A B', output: '0' }],
      hints: ['提示：BCBA 是一条长度为 4 的公共子序列。', '提示：两个串没有相同字母时，长度是 0。'],
      checks: ['样例输出 4', 'A 与 B 输出 0'],
      referenceCode: lcsCode,
      externalOj: { platform: 'OI Wiki', label: '对照二维 LCS；P1439 是排列转化，不要直接提交', url: 'https://oi-wiki.org/dp/basic/#lcs' },
    }),
  }),
];
