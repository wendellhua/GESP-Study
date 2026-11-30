import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const names = { PYRAMID: '搭积木金字塔（金字塔原理）', MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）' };
const count = 'L8-K01-COUNT';
const perm = 'L8-K02-PERM';
const pascal = 'L8-K03-PASCAL';
const doubling = 'L8-K04-DOUBLING';
const geo = 'L8-K05-GEOMETRY';
const mst = 'L8-K06-MST';
const shortest = 'L8-K06-SHORTEST';
const complexity = 'L8-K07-COMPLEXITY';
const optimize = 'L8-K08-OPTIMIZATION';
const lesson = (item) => ({ level: 8, type: item.order <= 3 ? 'math_bridge' : item.order >= 16 ? 'review' : 'lesson', kidName: names[item.model], ...item });
const task = codingTask;

const powCode = `#include <iostream>
using namespace std;

int main() {
    long long base = 0, exp = 0, mod = 0;
    cin >> base >> exp >> mod;
    long long result = 1 % mod;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    cout << result << endl;
    return 0;
}`;

const jumpCode = `#include <iostream>
using namespace std;

int up[20][1005];

int main() {
    int n = 0, x = 0, k = 0;
    cin >> n >> x >> k;
    for (int i = 1; i <= n; i++) up[0][i] = i - 1;
    for (int j = 1; j < 20; j++) for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int j = 0; j < 20; j++) if ((k >> j) & 1) x = up[j][x];
    cout << x << endl;
    return 0;
}`;

const kruskalCode = `#include <algorithm>
#include <iostream>
using namespace std;

struct Edge { int u, v, w; };
int parent[205];
int findRoot(int x) { return parent[x] == x ? x : parent[x] = findRoot(parent[x]); }

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    Edge edges[1005];
    for (int i = 0; i < m; i++) cin >> edges[i].u >> edges[i].v >> edges[i].w;
    for (int i = 1; i <= n; i++) parent[i] = i;
    sort(edges, edges + m, [](const Edge& a, const Edge& b) { return a.w < b.w; });
    long long answer = 0;
    int used = 0;
    for (int i = 0; i < m; i++) {
        int x = findRoot(edges[i].u), y = findRoot(edges[i].v);
        if (x != y) {
            parent[x] = y;
            answer += edges[i].w;
            used++;
        }
    }
    if (used != n - 1) cout << "NO\\n";
    else cout << answer << endl;
    return 0;
}`;

const primCode = `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    long long weight[105][105];
    for (int i = 1; i <= n; i++) for (int j = 1; j <= n; j++) weight[i][j] = INF;
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        weight[u][v] = weight[v][u] = min(weight[u][v], (long long)w);
    }
    long long dist[105];
    bool used[105] = {};
    for (int i = 1; i <= n; i++) dist[i] = INF;
    dist[1] = 0;
    long long answer = 0;
    for (int iter = 0; iter < n; iter++) {
        int u = -1;
        for (int i = 1; i <= n; i++) if (!used[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INF) {
            cout << "NO\\n";
            return 0;
        }
        used[u] = true;
        answer += dist[u];
        for (int v = 1; v <= n; v++) if (!used[v] && weight[u][v] < dist[v]) dist[v] = weight[u][v];
    }
    cout << answer << endl;
    return 0;
}`;

const dijkstraCode = `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    vector<vector<pair<int, int> > > graph(n + 1);
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        graph[u].push_back(make_pair(v, w));
        graph[v].push_back(make_pair(u, w));
    }
    const long long INF = 1000000000000000000LL;
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int> >, greater<pair<long long, int> > > pq;
    dist[1] = 0;
    pq.push(make_pair(0, 1));
    while (!pq.empty()) {
        long long d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d != dist[u]) continue;
        for (auto edge : graph[u]) if (dist[edge.first] > d + edge.second) {
            dist[edge.first] = d + edge.second;
            pq.push(make_pair(dist[edge.first], edge.first));
        }
    }
    cout << dist[n] << endl;
    return 0;
}`;

const floydCode = `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    long long dist[105][105];
    for (int i = 1; i <= n; i++) for (int j = 1; j <= n; j++) dist[i][j] = i == j ? 0 : INF;
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        dist[u][v] = dist[v][u] = min(dist[u][v], (long long)w);
    }
    for (int k = 1; k <= n; k++) for (int i = 1; i <= n; i++) for (int j = 1; j <= n; j++)
        if (dist[i][k] < INF && dist[k][j] < INF) dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
    cout << dist[1][n] << endl;
    return 0;
}`;

export const l8Lessons = [
  lesson({
    id: 'l8-01-math-counting', order: 1, model: 'PYRAMID', kpIds: [count],
    title: '数学加油站 M10：奶茶有多少种配法',
    subtitle: '分类用加法，分步用乘法',
    applyScene: '先判断是分类还是分步，再计算',
    skill: '在同一程序中分别计算和与积',
    story: '星仔点奶茶：大杯或中杯是分类，先选杯型再选口味是分步。两种算法不能混用。',
    worked: '2 种杯型加 3 种口味，如果二选一，是 5 种；如果各选一种，是 6 种。同一组数字会因问题措辞得到不同答案。',
    cardTitle: '加法和乘法两层',
    card: '1. 分类完不成同一步，用加法。\n2. 分步都要完成，用乘法。\n3. 先写句子，再决定符号。',
    codeTitle: '同时输出加法原理与乘法原理的结果',
    tts: '读入两个正整数，第一行输出和，第二行输出积。',
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long x = 0, y = 0;\n    cin >> x >> y;\n    cout << x + y << "\\n" << x * y << endl;\n    return 0;\n}`,
    pitfalls: ['看到两堆东西就一律相乘。', '分步选择时把互斥分类重复相加。'],
    questions: ['两种杯型再搭配三种口味，为什么是 6 而不是 5？', '从苹果或香蕉里只拿一种，为什么用加法？'],
    prep: '请用搭积木金字塔讲分类和分步各一个奶茶例子。',
    refs: [{ title: 'OI Wiki：组合数学', url: 'https://oi-wiki.org/math/combinatorics/combination/' }],
    parentSummary: 'M10 用点奶茶区分加法原理和乘法原理。',
    parentNote: '真实摆出两种杯子和三种口味卡片，让孩子分别做二选一和各选一个。',
    objective: [
      choice('l8-01-q1', [count], '2 种杯型各搭配 3 种口味，配法有多少种？', ['A. 5', 'B. 6', 'C. 8', 'D. 9'], 'B', '分步完成用 2×3=6。'),
      choice('l8-01-q2', [count], '只在 2 种杯型和 3 种口味中选择一件，共有多少种？', ['A. 5', 'B. 6', 'C. 2', 'D. 3'], 'A', '两类互斥，用加法。'),
      judge('l8-01-q3', [count], '只要题目出现两类对象，就一定使用乘法原理。', false, '必须先看两类是同时选择还是互斥选择。'),
    ],
    coding: task({ id: 'l8-01-code-1', title: '加法与乘法对照器', kpIds: [count], description: '输入 x 和 y，第一行输出 x+y，第二行输出 x*y。', constraintsHint: '使用 long long。', templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    long long x = 0, y = 0;\n    cin >> x >> y;\n    \n    return 0;\n}', starBreakdown: { S: '两个正整数', T: '和与积', A: '分别运算', R: '2 3 输出 5 和 6' }, sample: { input: '2 3', output: '5\n6' }, hints: ['提示：两行分别对应加法和乘法。'], checks: ['样例两行正确', '使用 long long'], referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long x = 0, y = 0;\n    cin >> x >> y;\n    cout << x + y << "\\n" << x * y << endl;\n    return 0;\n}` }),
  }),
  lesson({
    id: 'l8-02-math-pigeonhole', order: 2, model: 'STAR', kpIds: [geo],
    title: '数学加油站 M11：天平方程与三角形面积',
    subtitle: '用消元解二元一次方程，用叉积计算面积',
    applyScene: '先列方程，再谈图形面积',
    skill: '用整数消元求解并计算叉积面积',
    story: '星仔用天平列出两枚砝码的方程，又用坐标纸把三根钉子围成三角形。',
    worked: '2x+y=8 与 x+y=5 相减得 x=3，代回得 y=2。点 (0,0)、(4,0)、(0,3) 的叉积绝对值为 12，面积是 6。',
    cardTitle: '方程与面积四步',
    card: 'S：两个一次方程或三个点。\nT：求出未知数或面积。\nA：消元，或计算叉积绝对值再除以 2。\nR：把解代回原方程检查。',
    codeTitle: '整数二元一次方程',
    tts: '用系数行列式求出 x 和 y，题目保证有唯一整数解。',
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a1 = 0, b1 = 0, c1 = 0, a2 = 0, b2 = 0, c2 = 0;\n    cin >> a1 >> b1 >> c1 >> a2 >> b2 >> c2;\n    long long det = a1 * b2 - a2 * b1;\n    long long x = (c1 * b2 - c2 * b1) / det;\n    long long y = (a1 * c2 - a2 * c1) / det;\n    cout << x << " " << y << endl;\n    return 0;\n}`,
    pitfalls: ['两边同时消去时减错符号。', '面积直接输出叉积，忘记除以 2。'],
    questions: ['为什么把两个方程相减能消掉 y？', '叉积为负时面积为什么取绝对值？'],
    prep: '请用破案四步卡把样例方程代回检查。',
    refs: [{ title: 'OI Wiki：计算几何基础', url: 'https://oi-wiki.org/geometry/basic/' }],
    parentSummary: 'M11 把天平消元和坐标面积放在同一认知桥梁里。',
    parentNote: '用硬币天平演示 3 与 2 满足两行方程。',
    objective: [
      choice('l8-02-q1', [geo], '方程组 2x+y=8、x+y=5 的解是？', ['A. x=2,y=3', 'B. x=3,y=2', 'C. x=4,y=1', 'D. x=1,y=4'], 'B', '相减得 x=3，代回得 y=2。'),
      choice('l8-02-q2', [geo], '点 (0,0)、(4,0)、(0,3) 围成的面积是？', ['A. 6', 'B. 12', 'C. 7', 'D. 3'], 'A', '叉积绝对值 12，面积为 6。'),
      judge('l8-02-q3', [geo], '三个点按顺时针给出时，叉积可能为负，但面积仍是正数。', true, '面积取绝对值。'),
    ],
    coding: task({ id: 'l8-02-code-1', title: '天平上的整数解', kpIds: [geo], description: '输入 a1 b1 c1 a2 b2 c2，解 a1x+b1y=c1 与 a2x+b2y=c2。保证有唯一整数解，输出 x y。', constraintsHint: '用系数行列式，不要使用浮点试探。', templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a1, b1, c1, a2, b2, c2;\n    cin >> a1 >> b1 >> c1 >> a2 >> b2 >> c2;\n    \n    return 0;\n}', starBreakdown: { S: '两个方程', T: '整数解', A: '消元', R: '输出 3 2' }, sample: { input: '2 1 8 1 1 5', output: '3 2' }, hints: ['提示：代回后应同时满足两个方程。'], checks: ['样例输出 3 2', '解已代回验证'], referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a1, b1, c1, a2, b2, c2;\n    cin >> a1 >> b1 >> c1 >> a2 >> b2 >> c2;\n    long long det = a1 * b2 - a2 * b1;\n    cout << (c1 * b2 - c2 * b1) / det << " " << (a1 * c2 - a2 * c1) / det << endl;\n    return 0;\n}` }),
  }),
  lesson({
    id: 'l8-03-math-geometry', order: 3, model: 'PREP', kpIds: [optimize, count],
    title: '数学加油站 M12：高斯的神速求和',
    subtitle: '等差数列首尾配对，等比数列用闭合公式',
    applyScene: '先判断数列种类，再决定是否写循环',
    skill: '用公式计算 1 到 n 与 2 的幂次和',
    story: '老师要求把 1 加到 1 亿。星仔准备写循环，高斯却把首尾配成许多个相同的和。',
    worked: '1 到 100 是 100×101/2=5050。1+2+4+8+16 共 5 项，等于 2^5-1=31。循环能算，但 n 很大时公式才稳。',
    cardTitle: '公式四句话',
    card: '结论：能用闭合公式就不要逐项循环。\n原因：循环次数随 n 增长。\n例子：1 到 5 是 15，五个 2 的幂之和是 31。\n确认：除法前先乘，并使用 long long。',
    codeTitle: '等差和与等比和',
    tts: '第一行输出一到 n 的和，第二行输出 n 个二的幂之和。',
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n = 0;\n    cin >> n;\n    cout << n * (n + 1) / 2 << "\\n" << (1LL << n) - 1 << endl;\n    return 0;\n}`,
    pitfalls: ['先写 n/2 再乘 n+1，奇数 n 会丢精度。', '1LL<<n 在 n 过大时溢出，本题限制 n 不超过 30。'],
    questions: ['为什么 1 到 100 的配对和都是 101？', '等比和 1+2+4 为什么等于 8 减 1？'],
    prep: '请用小小讲师四句话讲 1 到 5 的两种求和。',
    refs: [{ title: 'OI Wiki：数列', url: 'https://oi-wiki.org/math/poly/lagrange/' }],
    parentSummary: 'M12 用高斯配对说明算法优化常常来自数学公式。',
    parentNote: '让孩子把 1 到 5 写成 1+5、2+4 和单独的 3。',
    objective: [
      choice('l8-03-q1', [optimize], '1 到 100 的和是？', ['A. 5000', 'B. 5050', 'C. 10000', 'D. 101'], 'B', '100×101/2=5050。'),
      choice('l8-03-q2', [count], '1+2+4+8+16 等于？', ['A. 16', 'B. 30', 'C. 31', 'D. 32'], 'C', '五个 2 的幂之和是 2^5-1。'),
      judge('l8-03-q3', [optimize], '计算 n×(n+1)/2 时，应先做乘法再用整数除法。', true, '先除可能把奇数部分截掉。'),
    ],
    coding: task({ id: 'l8-03-code-1', title: '高斯求和与幂次求和', kpIds: [optimize], description: '输入 n（1 到 30）。第一行输出 1 到 n 的和，第二行输出 2^0 到 2^(n-1) 的和。', constraintsHint: '使用公式和 long long。', templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n = 0;\n    cin >> n;\n    \n    return 0;\n}', starBreakdown: { S: '上限 n', T: '两类和', A: '闭合公式', R: '5 输出 15 和 31' }, sample: { input: '5', output: '15\n31' }, hints: ['提示：第二行等于 2 的 n 次方减 1。'], checks: ['样例正确', 'n=1 输出 1 和 1'], referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n = 0;\n    cin >> n;\n    cout << n * (n + 1) / 2 << "\\n" << (1LL << n) - 1 << endl;\n    return 0;\n}` }),
  }),
];
