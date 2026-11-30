import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const kp = {
  math: 'L7-K01-MATH-LIB',
  grid: 'L7-K02-DP-2D',
  seq: 'L7-K02-DP-LIS-LCS',
  interval: 'L7-K02-DP-INTERVAL',
  graph: 'L7-K03-GRAPH-BASIC',
  travel: 'L7-K03-GRAPH-TRAV',
  flood: 'L7-K04-FLOOD-FILL',
  hash: 'L7-K05-HASH-BASIC',
  hashApp: 'L7-K05-HASH-APP',
};

const common = {
  modelNames: { PYRAMID: '搭积木金字塔（金字塔原理）', MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）' },
};

function base(partial) {
  return {
    level: 7,
    type: partial.order <= 2 ? 'math_bridge' : partial.order >= 15 ? 'review' : 'lesson',
    model: partial.model,
    kidName: common.modelNames[partial.model],
    applyScene: partial.applyScene,
    skill: partial.skill,
    parentSummary: partial.parentSummary,
    questions: partial.questions,
    prep: partial.prep,
    refs: partial.refs,
    ...partial,
  };
}

const lisCode = `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    int a[1005] = {}, dp[1005] = {};
    for (int i = 1; i <= n; i++) cin >> a[i];
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        dp[i] = 1;
        for (int j = 1; j < i; j++) {
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        }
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
    int n = (int)a.size(), m = (int)b.size();
    int dp[505][505] = {};
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    cout << dp[n][m] << endl;
    return 0;
}`;

export const l7Lessons = [
  base({
    id: 'l7-01-math-functions', order: 1, model: 'PYRAMID', kpIds: [kp.math],
    title: '数学加油站 M08：摩天轮与指数爆炸',
    subtitle: '用座舱高度理解 sin/cos，用细菌分裂理解 exp 与 log 互逆',
    story: '星仔坐上星际摩天轮。座舱高度随角度变化，不是匀速加减。阿尔法导师说：角度要先换成弧度，sin 和 cos 才是摩天轮的高度与水平投影；细菌每轮翻倍，则 exp 与 log 正好互为逆运算。',
    worked: '30 度等于 π/6 弧度，sin(30°) = 0.5。log2(8) = 3，因为 2^3 = 8。比较两个 double 时不写 `==`，而写绝对误差小于 1e-6。',
    cardTitle: '数学库三层：单位、函数、误差',
    card: '1. 角度先乘 π/180 变成弧度。\n2. sin/cos 管周期，exp 管增长，log2/log10 管“需要几次缩放”。\n3. 输出保留 6 位，判断相等使用误差。',
    codeTitle: '角度转弧度并计算 sin',
    tts: '先把角度乘以圆周率再除以 180，然后调用 sin，最后按六位小数输出。',
    code: `#include <cmath>
#include <iomanip>
#include <iostream>
using namespace std;

int main() {
    double degree = 0.0;
    cin >> degree;
    const double pi = acos(-1.0);
    double radian = degree * pi / 180.0;
    cout << fixed << setprecision(6) << sin(radian) << endl;
    return 0;
}`,
    pitfalls: ['cmath 的 sin 与 cos 接收弧度，直接传入 30 会得到错误高度。', '浮点结果不要用双等号比较，应使用绝对误差。'],
    questions: ['为什么 180 度对应的弧度正好是 π？', 'log2(8) 为什么等于 3，而不是 8 除以 2？'],
    prep: '请用小小讲师四句话说明：先转弧度、再调用 sin、用 30 度得到 0.5 的例子、最后提醒误差比较。',
    refs: [{ title: '洛谷 P1720 月落乌啼算钱（递推与精度对照）', url: 'https://www.luogu.com.cn/problem/P1720' }],
    parentSummary: '本课把七级数学库函数落到摩天轮和细菌分裂两个生活模型，重点是弧度与浮点误差。',
    parentNote: '让孩子先用计算器核对 sin(30°) 是否接近 0.500000，再解释为什么不能写 sin(30)。',
    skill: '调用 acos、sin，并用 fixed 与 setprecision 控制输出',
    applyScene: '把单位换算、函数选择和误差判断分成三层',
    objective: [
      choice('l7-01-q1', [kp.math], 'C++ 中 `sin(60)` 的参数 60 表示什么？', ['A. 60 度', 'B. 60 弧度', 'C. 60 分钟', 'D. 60%'], 'B', 'cmath 三角函数使用弧度。60 度应先化为 π/3。'),
      choice('l7-01-q2', [kp.math], '`log2(32)` 的值是多少？', ['A. 4', 'B. 5', 'C. 16', 'D. 32'], 'B', '2^5 = 32，所以 log2(32) = 5。'),
      judge('l7-01-q3', [kp.math], '两个 double 类型的计算结果可以直接用 `==` 判断是否相等。', false, '浮点运算有误差，应比较绝对差值是否小于允许误差。'),
    ],
    coding: codingTask({
      id: 'l7-01-code-1', title: '摩天轮高度：角度转弧度后求 sin', kpIds: [kp.math],
      description: '输入一个角度（0 到 180 的实数）。请把它转换成弧度，输出 sin 的值，保留 6 位小数。',
      constraintsHint: '弧度 = 角度 × π / 180。π 用 acos(-1.0) 取得。',
      templateCode: '#include <cmath>\n#include <iomanip>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    double degree = 0.0;\n    cin >> degree;\n    \n    return 0;\n}',
      starBreakdown: { S: '输入角度', T: '输出六位小数的 sin 值', A: '先化弧度再调用 sin', R: '用 30 度核对 0.500000' },
      sample: { input: '30', output: '0.500000' },
      hints: ['提示：30 度是 π/6，sin 正好是 0.5。'],
      checks: ['已通过 30 度样例', '没有把角度直接传给 sin'],
      referenceCode: `#include <cmath>\n#include <iomanip>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    double degree = 0.0;\n    cin >> degree;\n    const double pi = acos(-1.0);\n    cout << fixed << setprecision(6) << sin(degree * pi / 180.0) << endl;\n    return 0;\n}`,
      externalOj: { platform: '洛谷', label: '精度与递推对照：P1720 月落乌啼算钱', url: 'https://www.luogu.com.cn/problem/P1720' },
    }),
  }),
  base({
    id: 'l7-02-math-graph-coordinate', order: 2, model: 'MECE', kpIds: [kp.graph],
    title: '数学加油站 M09：地铁线路图抽象法',
    subtitle: '把车站变成点、轨道变成边，数出每个换乘站的度',
    story: '星港地铁图上有很多站名和曲线。阿尔法导师把站换成圆点、把轨道换成线段。孩子先不看站名，只回答：有几个点、几条边、每个点连着几条线。',
    worked: '4 个站、3 条双向轨道 1-2、2-3、3-4，是一条链。总边数为 3，度数依次是 1、2、2、1。无向边要在两个端点各记一次。',
    cardTitle: '地铁图四问：点、边、方向、度',
    card: '- 点：车站。\n- 无向边：双向都能走，两个端点度数都加一。\n- 有向边：只给终点方向加一条出边。\n- 连通：沿轨道能否走到。',
    codeTitle: '统计无向图每个顶点的度',
    tts: '每读入一条无向边，就把两个端点的度数各加一，最后逐个输出。',
    code: `#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    int degree[105] = {};
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0;
        cin >> u >> v;
        degree[u]++;
        degree[v]++;
    }
    for (int i = 1; i <= n; i++) cout << degree[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
    pitfalls: ['无向边只给一个端点加度，会把所有换乘站的度数算少一半。', '顶点编号从 1 开始时，数组下标 0 不能当成车站。'],
    questions: ['一条无向边为什么要让两个端点的度都增加？', '如果 3 号站没有任何轨道，它的度应该输出什么？'],
    prep: '请用切蛋糕法则把一张地铁图分成点、无向边、有向边和孤立点四类，并各举一个度数例子。',
    refs: [{ title: 'OI Wiki：图论基础', url: 'https://oi-wiki.org/graph/concept/' }],
    parentSummary: '本课只建立图的语言：顶点、边、度和方向，不急着写搜索。',
    parentNote: '用家里的四张卡片和三根绳子摆一条链，让孩子亲手数度数。',
    skill: '用度数数组记录无向边的两个端点',
    applyScene: '把一张网络图不重不漏地拆成点、边、方向和度数',
    objective: [
      choice('l7-02-q1', [kp.graph], '无向图中一条连接 2 号和 5 号顶点的边，对度数的影响是？', ['A. 只有 2 号加 1', 'B. 2 号和 5 号都加 1', 'C. 所有顶点加 1', 'D. 边数不变、度数不变'], 'B', '无向边同时属于两个端点。'),
      choice('l7-02-q2', [kp.graph], '4 个顶点、3 条边连成一条直线链，端点的度数是？', ['A. 0', 'B. 1', 'C. 2', 'D. 3'], 'B', '链的两端只连一条边。'),
      judge('l7-02-q3', [kp.graph], '有向边 u→v 与无向边 u—v 的存储方式完全相同。', false, '有向边只记录一个方向，无向边通常存两条有向记录或给两端都加度。'),
    ],
    coding: codingTask({
      id: 'l7-02-code-1', title: '地铁换乘站度数统计', kpIds: [kp.graph],
      description: '输入 n 和 m，以及 m 条 1 到 n 的无向边。输出 n 个顶点的度数，空格分隔。',
      constraintsHint: '每条边读入后执行 degree[u]++ 和 degree[v]++。',
      templateCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    int degree[105] = {};\n    \n    return 0;\n}',
      starBreakdown: { S: 'n 个站与 m 条双向轨道', T: '输出每个站的度数', A: '每条边给两个端点加度', R: '用 4 点 3 边的链核对 1 2 2 1' },
      sample: { input: '4 3\\n1 2\\n2 3\\n3 4', output: '1 2 2 1' },
      hints: ['提示：孤立点没有被读到，它的初始度数 0 正好正确。'],
      checks: ['已通过链状样例', '无向边的两端都已计数'],
      referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    int degree[105] = {};\n    for (int i = 0; i < m; i++) {\n        int u = 0, v = 0;\n        cin >> u >> v;\n        degree[u]++;\n        degree[v]++;\n    }\n    for (int i = 1; i <= n; i++) cout << degree[i] << (i == n ? "\\n" : " ");\n    return 0;\n}`,
    }),
  }),
];
