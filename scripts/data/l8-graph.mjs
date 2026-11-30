import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const names = { PYRAMID: '搭积木金字塔（金字塔原理）', MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）' };
const pascal = 'L8-K03-PASCAL';
const doubling = 'L8-K04-DOUBLING';
const geo = 'L8-K05-GEOMETRY';
const mst = 'L8-K06-MST';
const shortest = 'L8-K06-SHORTEST';
const complexity = 'L8-K07-COMPLEXITY';
const optimize = 'L8-K08-OPTIMIZATION';
const lesson = (item) => ({ level: 8, type: item.order >= 16 ? 'review' : 'lesson', kidName: names[item.model], ...item });
const task = codingTask;
const stub = '#include <iostream>\nusing namespace std;\n\nint main(){return 0;}';
const graphSample = { input: '3 3\n1 2 1\n2 3 2\n1 3 10', output: '3' };

export const l8GraphLessons = [
  lesson({ id: 'l8-08-geometry-vector', order: 8, model: 'MECE', kpIds: [geo], title: '叉积：判断左转还是右转', subtitle: '用向量叉积的符号判断转向', applyScene: '把三点分成共线、左转和右转', skill: '计算整数叉积', story: '星仔沿着三条航线转弯，需要知道下一点在当前方向的左侧还是右侧。', worked: '从 (0,0) 到 (1,0) 再看 (1,1)，叉积是 1，属于左转。', cardTitle: '转向三刀', card: '- 正数：左转。\n- 负数：右转。\n- 零：共线。', codeTitle: '三点转向判断', tts: '计算向量叉积，正数输出 LEFT，负数输出 RIGHT，零输出 COLLINEAR。', code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long ax, ay, bx, by, cx, cy;\n    cin >> ax >> ay >> bx >> by >> cx >> cy;\n    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);\n    if (cross > 0) cout << "LEFT\\n";\n    else if (cross < 0) cout << "RIGHT\\n";\n    else cout << "COLLINEAR\\n";\n    return 0;\n}`, pitfalls: ['坐标顺序颠倒会把左转判成右转。', '使用 double 比较符号会受误差影响，本题坐标是整数。'], questions: ['叉积为 0 表示什么？', '为什么面积也会用到同一个叉积？'], prep: '请用切蛋糕法则判断样例三点的转向。', refs: [{ title: 'OI Wiki：叉积', url: 'https://oi-wiki.org/geometry/basic/' }], parentSummary: '叉积同时承担转向和面积两个用途。', parentNote: '在纸上画箭头，让孩子用手比划左侧。', objective: [choice('l8-08-q1', [geo], '(0,0)、(1,0)、(1,1) 的转向是？', ['A. 左转', 'B. 右转', 'C. 共线', 'D. 无法判断'], 'A', '叉积为正。'), choice('l8-08-q2', [geo], '叉积等于 0 表示三点？', ['A. 共线', 'B. 一定构成正三角形', 'C. 面积为 2', 'D. 距离为 0'], 'A', '没有左右偏转。'), judge('l8-08-q3', [geo], '交换转向判断的点序可能改变叉积符号。', true, '顺序决定向量方向。')], coding: task({ id: 'l8-08-code-1', title: '航线转向判断', kpIds: [geo], description: '输入三个整数点，输出 LEFT、RIGHT 或 COLLINEAR。', constraintsHint: '使用 long long 叉积。', templateCode: stub, starBreakdown: { S: '三个点', T: '转向', A: '叉积符号', R: '输出 LEFT' }, sample: { input: '0 0 1 0 1 1', output: 'LEFT' }, hints: ['提示：共线样例 0 0 1 1 2 2 输出 COLLINEAR。'], checks: ['样例输出 LEFT', '共线样例已测试'], referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long ax, ay, bx, by, cx, cy;\n    cin >> ax >> ay >> bx >> by >> cx >> cy;\n    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);\n    if (cross > 0) cout << "LEFT\\n";\n    else if (cross < 0) cout << "RIGHT\\n";\n    else cout << "COLLINEAR\\n";\n    return 0;\n}` }) }),
  lesson({ id: 'l8-09-geometry-coordinate', order: 9, model: 'STAR', kpIds: [geo], title: '坐标三角形的整数面积', subtitle: '叉积绝对值除以 2', applyScene: '先求向量，再求面积', skill: '用整数运算输出面积', story: '三颗钉子钉在坐标纸上，星仔不再数小方格，而是用叉积一次算完。', worked: '(0,0)、(4,0)、(0,3) 的叉积绝对值是 12，面积是 6。', cardTitle: '面积四步', card: 'S：三个整数点。\nT：三角形面积。\nA：叉积绝对值除以 2。\nR：底 4 高 3 的手算结果也是 6。', codeTitle: '整数面积', tts: '计算叉积绝对值并除以二。', code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long ax, ay, bx, by, cx, cy;\n    cin >> ax >> ay >> bx >> by >> cx >> cy;\n    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);\n    if (cross < 0) cross = -cross;\n    cout << cross / 2 << endl;\n    return 0;\n}`, pitfalls: ['忘记取绝对值会输出负数面积。', '三个点共线时面积是 0，程序应正常输出。'], questions: ['为什么底乘高再除以 2 与叉积公式一致？', '共线三点的面积应该是多少？'], prep: '请用破案四步卡核对样例面积。', refs: [{ title: 'OI Wiki：多边形面积', url: 'https://oi-wiki.org/geometry/polygon/' }], parentSummary: '本课把转向用过的叉积变成面积。', parentNote: '用 4×3 的直角三角形纸片核对结果 6。', objective: [choice('l8-09-q1', [geo], '底 4 高 3 的直角三角形面积是？', ['A. 12', 'B. 6', 'C. 7', 'D. 3'], 'B', '4×3/2=6。'), choice('l8-09-q2', [geo], '面积公式中除以 2 的原因是？', ['A. 叉积对应平行四边形面积', 'B. 坐标必须是偶数', 'C. 防止负数', 'D. 单位换算'], 'A', '三角形是平行四边形的一半。'), judge('l8-09-q3', [geo], '共线三点围成的三角形面积为 0。', true, '没有高度。')], coding: task({ id: 'l8-09-code-1', title: '三颗钉子的面积', kpIds: [geo], description: '输入三个整数点，输出三角形面积的整数部分。本题样例面积为整数。', constraintsHint: '叉积绝对值除以 2。', templateCode: stub, starBreakdown: { S: '三个点', T: '面积', A: '叉积', R: '输出 6' }, sample: { input: '0 0 4 0 0 3', output: '6' }, hints: ['提示：先取绝对值。'], checks: ['样例输出 6', '共线输出 0'], referenceCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long ax, ay, bx, by, cx, cy;\n    cin >> ax >> ay >> bx >> by >> cx >> cy;\n    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);\n    if (cross < 0) cross = -cross;\n    cout << cross / 2 << endl;\n    return 0;\n}` }) }),
  lesson({ id: 'l8-10-mst-kruskal', order: 10, model: 'PYRAMID', kpIds: [mst], title: 'Kruskal：排序、并查集与连通检查', subtitle: '选 n-1 条不成环的最小边', applyScene: '把排序、判环和连通分成三层', skill: '编写带连通判断的 Kruskal', story: '星港要用最少电缆连接所有岛。导师每次取当前最短且不会成环的电缆。', worked: '边 1-2 权 1、2-3 权 2、1-3 权 10。先选 1 和 2，总权 3。若图不连通，选不满 n-1 条边，应输出 NO。', cardTitle: '最小生成树三层', card: '1. 按边权排序。\n2. 两端不在同一集合才选择。\n3. 最终必须正好 n-1 条边。', codeTitle: 'Kruskal 最小生成树', tts: '排序后用并查集合并不成环的边，最后检查是否正好连通。', code: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nstruct Edge { int u, v, w; };\nint parent[205];\nint findRoot(int x) { return parent[x] == x ? x : parent[x] = findRoot(parent[x]); }\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    Edge edges[1005];\n    for (int i = 0; i < m; i++) cin >> edges[i].u >> edges[i].v >> edges[i].w;\n    for (int i = 1; i <= n; i++) parent[i] = i;\n    sort(edges, edges + m, [](const Edge& a, const Edge& b) { return a.w < b.w; });\n    long long answer = 0; int used = 0;\n    for (int i = 0; i < m; i++) {\n        int x = findRoot(edges[i].u), y = findRoot(edges[i].v);\n        if (x != y) { parent[x] = y; answer += edges[i].w; used++; }\n    }\n    if (used != n - 1) cout << "NO\\n"; else cout << answer << endl;\n    return 0;\n}`, pitfalls: ['不检查 used==n-1，断开会输出不完整的边权和。', '忘记路径压缩不影响正确性，但大图会变慢。'], questions: ['为什么同一集合中的边不能再选？', '不连通时为什么不能输出已经选出的权值？'], prep: '请用搭积木金字塔讲排序、判环和连通。', refs: [{ title: 'OI Wiki：最小生成树', url: 'https://oi-wiki.org/graph/mst/' }], parentSummary: 'Kruskal 现在会明确拒绝不连通图。', parentNote: '拿掉一条关键边，让孩子看到程序输出 NO。', objective: [choice('l8-10-q1', [mst], '样例三条边 1、2、10 的最小生成树权值是？', ['A. 13', 'B. 3', 'C. 12', 'D. 1'], 'B', '选择 1 和 2。'), choice('l8-10-q2', [mst], 'n 个点的树有几条边？', ['A. n', 'B. n-1', 'C. n+1', 'D. 2n'], 'B', '连通无环图有 n-1 条边。'), judge('l8-10-q3', [mst], 'Kruskal 可以在图不连通时仍声称得到最小生成树。', false, '必须先形成一棵连接全部点的树。')], coding: task({ id: 'l8-10-code-1', title: '连接所有岛屿', kpIds: [mst], description: '输入 n、m 和 m 条无向带权边。输出最小生成树权值；不连通输出 NO。', constraintsHint: '排序加并查集，并检查边数。', templateCode: stub, starBreakdown: { S: '带权无向图', T: '最小生成树', A: 'Kruskal', R: '输出 3' }, sample: graphSample, hints: ['提示：权 10 的边不会被选。'], checks: ['样例输出 3', '删除所有边时输出 NO'], referenceCode: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nstruct Edge { int u, v, w; };\nint parent[205];\nint findRoot(int x) { return parent[x] == x ? x : parent[x] = findRoot(parent[x]); }\nint main() {\n    int n = 0, m = 0; cin >> n >> m; Edge edges[1005];\n    for (int i = 0; i < m; i++) cin >> edges[i].u >> edges[i].v >> edges[i].w;\n    for (int i = 1; i <= n; i++) parent[i] = i;\n    sort(edges, edges + m, [](const Edge& a, const Edge& b) { return a.w < b.w; });\n    long long answer = 0; int used = 0;\n    for (int i = 0; i < m; i++) { int x = findRoot(edges[i].u), y = findRoot(edges[i].v); if (x != y) { parent[x] = y; answer += edges[i].w; used++; } }\n    if (used != n - 1) cout << "NO\\n"; else cout << answer << endl; return 0;\n}`, externalOj: { platform: 'OI Wiki', label: '先用本课小数组。P3366 的边数远超 1005，不要直接提交', url: 'https://oi-wiki.org/graph/mst/' } }) }),
  lesson({ id: 'l8-11-mst-prim', order: 11, model: 'MECE', kpIds: [mst], title: 'Prim：从一座岛向外扩张', subtitle: '每次把离当前连通块最近的点加进来', applyScene: '比较 Kruskal 选边与 Prim 扩点', skill: '编写 O(n^2) Prim', story: '星仔站在 1 号岛，每次修一条通向最近新岛的电缆。', worked: '同一张图先连接 2，代价 1；再连接 3，代价 2。总权仍是 3，但过程是扩点而不是全局排序。', cardTitle: '两种最小生成树', card: '- Kruskal 关注全局最短边。\n- Prim 关注当前连通块的最近出口。\n- 两者在连通无向图上得到相同最优权值。', codeTitle: '朴素 Prim', tts: '每次选择离已连通区域最近的未访问点，并把代价累加。', code: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nint main() {\n    int n = 0, m = 0; cin >> n >> m;\n    const long long INF = 1000000000000000000LL; long long weight[105][105], dist[105]; bool used[105] = {};\n    for (int i = 1; i <= n; i++) for (int j = 1; j <= n; j++) weight[i][j] = INF;\n    for (int i = 0; i < m; i++) { int u, v, w; cin >> u >> v >> w; weight[u][v] = weight[v][u] = min(weight[u][v], (long long)w); }\n    for (int i = 1; i <= n; i++) dist[i] = INF; dist[1] = 0; long long answer = 0;\n    for (int iter = 0; iter < n; iter++) {\n        int u = -1; for (int i = 1; i <= n; i++) if (!used[i] && (u == -1 || dist[i] < dist[u])) u = i;\n        if (dist[u] == INF) { cout << "NO\\n"; return 0; }\n        used[u] = true; answer += dist[u];\n        for (int v = 1; v <= n; v++) if (!used[v] && weight[u][v] < dist[v]) dist[v] = weight[u][v];\n    }\n    cout << answer << endl; return 0;\n}`, pitfalls: ['把 Prim 写成从队列弹出全局最短边，就变成了 Kruskal。', '起点距离应是 0，不能把第一条真实边重复加两次。'], questions: ['Prim 每次新增的是边还是点？', '为什么连通图上两种算法的最优权值相同？'], prep: '请用切蛋糕法则比较选边和扩点。', refs: [{ title: 'OI Wiki：最小生成树', url: 'https://oi-wiki.org/graph/mst/' }], parentSummary: 'Prim 与 Kruskal 分开实现，避免一套代码挂两个名字。', parentNote: '让孩子用手指从 1 号岛逐步扩张。', objective: [choice('l8-11-q1', [mst], 'Prim 的基本动作是？', ['A. 每次扩展一个最近的新点', 'B. 每次随机删边', 'C. 只排序点编号', 'D. 枚举所有排列'], 'A', '它维护当前连通块。'), choice('l8-11-q2', [mst], '同一连通样例，Prim 的总权是？', ['A. 10', 'B. 13', 'C. 3', 'D. 1'], 'C', '与 Kruskal 的最优值一致。'), judge('l8-11-q3', [mst], 'Prim 可以从任意起点开始，连通图的最小总权不变。', true, '起点改变扩张顺序，不改变最优权。')], coding: task({ id: 'l8-11-code-1', title: '从一号岛扩张电缆', kpIds: [mst], description: '用 Prim 求无向图最小生成树权值，不连通输出 NO。', constraintsHint: '使用邻接矩阵和 O(n^2) 扩张。', templateCode: stub, starBreakdown: { S: '带权图', T: '最小连接权', A: 'Prim', R: '输出 3' }, sample: graphSample, hints: ['提示：起点代价先记 0。'], checks: ['样例输出 3', '不连通输出 NO'], referenceCode: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nint main(){int n,m;cin>>n>>m;const long long INF=1000000000000000000LL;long long weight[105][105],dist[105];bool used[105]={};for(int i=1;i<=n;i++)for(int j=1;j<=n;j++)weight[i][j]=INF;for(int i=0;i<m;i++){int u,v,w;cin>>u>>v>>w;weight[u][v]=weight[v][u]=min(weight[u][v],(long long)w);}for(int i=1;i<=n;i++)dist[i]=INF;dist[1]=0;long long answer=0;for(int iter=0;iter<n;iter++){int u=-1;for(int i=1;i<=n;i++)if(!used[i]&&(u==-1||dist[i]<dist[u]))u=i;if(dist[u]==INF){cout<<"NO\\n";return 0;}used[u]=true;answer+=dist[u];for(int v=1;v<=n;v++)if(!used[v]&&weight[u][v]<dist[v])dist[v]=weight[u][v];}cout<<answer<<endl;return 0;}` }) }),
  lesson({ id: 'l8-12-shortest-dijkstra', order: 12, model: 'STAR', kpIds: [shortest], title: 'Dijkstra：非负边权的最短路', subtitle: '每次确定当前距离最小的点', applyScene: '确认边权非负后再使用 Dijkstra', skill: '用二重循环确定当前最近的港口', story: '航线有不同耗时，但耗时不会是负数。星仔每次确认一个已经最近的港口。', worked: '1 到 2 耗时 1，2 到 3 耗时 2，直达 10。最短路是 3。若出现负边，这个贪心确定顺序会失效。', cardTitle: '最短路四步', card: 'S：非负无向边。\nT：1 到 n 的最短路。\nA：在未确定的点里选出距离最小的点，再更新邻居。\nR：走不到 n 时输出 -1。', codeTitle: '朴素 Dijkstra', tts: '起点距离为零。每次在未确定的港口里选最近的一个，再更新它的邻居。走不到就输出 -1。', code: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    static long long weight[505][505];
    static long long dist[505];
    static bool used[505];
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) weight[i][j] = INF;
        dist[i] = INF;
        used[i] = false;
    }
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        if ((long long)w < weight[u][v]) {
            weight[u][v] = w;
            weight[v][u] = w;
        }
    }
    dist[1] = 0;
    for (int iter = 1; iter <= n; iter++) {
        int u = -1;
        for (int i = 1; i <= n; i++) {
            if (!used[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (u == -1 || dist[u] == INF) break;
        used[u] = true;
        for (int v = 1; v <= n; v++) {
            if (weight[u][v] < INF && dist[v] > dist[u] + weight[u][v]) {
                dist[v] = dist[u] + weight[u][v];
            }
        }
    }
    if (dist[n] >= INF) cout << -1 << endl;
    else cout << dist[n] << endl;
    return 0;
}`, pitfalls: ['负边权仍使用 Dijkstra 会得到错误最短路。', '走不到终点时输出 -1。无穷大只留在数组里，不能直接打印。'], questions: ['为什么当前最小距离的点不会再被改进？', '负边权破坏了哪一条贪心理由？'], prep: '请用破案四步卡演示样例的两次松弛。', refs: [{ title: 'OI Wiki：Dijkstra', url: 'https://oi-wiki.org/graph/shortest-path/' }], parentSummary: '第一份 Dijkstra 用二重循环讲清非负边。走不到时输出 -1。堆优化留到数据范围超过 500 再学。', parentNote: '把一条边改成负数，说明为什么本课算法不再适用。', objective: [choice('l8-12-q1', [shortest], '样例最短路是？', ['A. 10', 'B. 3', 'C. 1', 'D. 13'], 'B', '1+2 优于直达 10。'), choice('l8-12-q2', [shortest], 'Dijkstra 要求边权？', ['A. 非负', 'B. 必须为负数', 'C. 必须相等', 'D. 必须是 1'], 'A', '非负才能确定当前最小点。'), judge('l8-12-q3', [shortest], '走不到终点时应输出 -1，而不是无穷大常数。', true, '无穷大是内部哨兵，不是题目答案。')], coding: task({ id: 'l8-12-code-1', title: '非负航线最短耗时', kpIds: [shortest], description: '输入 n、m 和非负无向边，1<=n<=500。输出 1 到 n 的最短路，走不到输出 -1。', constraintsHint: '使用邻接矩阵和 O(n^2) 扫描。不要打印内部无穷大。', templateCode: stub, starBreakdown: { S: '非负图', T: '最短路', A: 'Dijkstra', R: '输出 3' }, sample: graphSample, extraSamples: [{ input: '2 0', output: '-1' }], hints: ['提示：直达边不是最优。', '提示：没有任何边时，2 个点应输出 -1。'], checks: ['连通样例输出 3', '2 个点 0 条边输出 -1'], referenceCode: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    static long long weight[505][505];
    static long long dist[505];
    static bool used[505];
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) weight[i][j] = INF;
        dist[i] = INF;
        used[i] = false;
    }
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        if ((long long)w < weight[u][v]) {
            weight[u][v] = w;
            weight[v][u] = w;
        }
    }
    dist[1] = 0;
    for (int iter = 1; iter <= n; iter++) {
        int u = -1;
        for (int i = 1; i <= n; i++) {
            if (!used[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (u == -1 || dist[u] == INF) break;
        used[u] = true;
        for (int v = 1; v <= n; v++) {
            if (weight[u][v] < INF && dist[v] > dist[u] + weight[u][v]) {
                dist[v] = dist[u] + weight[u][v];
            }
        }
    }
    if (dist[n] >= INF) cout << -1 << endl;
    else cout << dist[n] << endl;
    return 0;
}`, externalOj: { platform: 'OI Wiki', label: '先掌握本课 O(n^2)。P4779 要堆优化且 n 到 10^5', url: 'https://oi-wiki.org/graph/shortest-path/' } }) }),
  lesson({ id: 'l8-13-shortest-floyd', order: 13, model: 'PYRAMID', kpIds: [shortest], title: 'Floyd：允许所有点做中转', subtitle: '按中转点 k 更新所有点对', applyScene: '把直达、中转和三重循环分成三层', skill: '编写 Floyd 并防止无穷相加', story: '星仔现在要一次算出所有港口对的最短路。导师让每个港口轮流当中转站。', worked: '只允许前 k 个点中转。k 增加到 2 后，1 到 3 从 10 更新为 3。循环顺序必须是 k、i、j。', cardTitle: 'Floyd 三层', card: '1. dist[i][j] 初始为直达边或无穷。\n2. k 表示允许使用的中转点。\n3. 无穷加大数会溢出，更新前要判断。', codeTitle: 'Floyd 全源最短路', tts: '枚举中转点 k，再用它尝试更新每一对 i 和 j。', code: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    long long dist[105][105];
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) dist[i][j] = (i == j ? 0 : INF);
    }
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        if ((long long)w < dist[u][v]) {
            dist[u][v] = w;
            dist[v][u] = w;
        }
    }
    for (int k = 1; k <= n; k++) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (dist[i][k] < INF && dist[k][j] < INF && dist[i][j] > dist[i][k] + dist[k][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    if (dist[1][n] >= INF) cout << -1 << endl;
    else cout << dist[1][n] << endl;
    return 0;
}`, pitfalls: ['把循环写成 i、j、k 会使用尚未允许的中转点。', '两个无穷相加可能溢出成负数。'], questions: ['k 的含义为什么是中转点而不是路径长度？', 'Floyd 为什么能处理负边但不能处理负环？'], prep: '请用搭积木金字塔解释 k、i、j 的顺序。', refs: [{ title: 'OI Wiki：Floyd', url: 'https://oi-wiki.org/graph/shortest-path/' }], parentSummary: 'Floyd 使用三重循环，不再复用 Dijkstra 代码。', parentNote: '在 3×3 表格里把 10 改成 3，让孩子看到中转效果。', objective: [choice('l8-13-q1', [shortest], 'Floyd 最外层循环变量 k 表示？', ['A. 中转点', 'B. 队列元素', 'C. 边权符号', 'D. 随机顺序'], 'A', 'k 控制允许的中转集合。'), choice('l8-13-q2', [shortest], '样例经过中转后，1 到 3 的距离变成？', ['A. 10', 'B. 3', 'C. 2', 'D. 12'], 'B', '1→2→3 的长度是 3。'), judge('l8-13-q3', [shortest], 'Floyd 的正确循环顺序是 k、i、j。', true, '先确定中转点，再更新点对。')], coding: task({ id: 'l8-13-code-1', title: '所有中转站都可用时的最短路', kpIds: [shortest], description: '用 Floyd 输出 1 到 n 的最短路。1<=n<=100，边权非负，走不到输出 -1。', constraintsHint: '循环顺序固定为 k、i、j。无穷不能相加，走不到输出 -1。', templateCode: stub, starBreakdown: { S: '小规模带权图', T: '1 到 n', A: 'Floyd', R: '输出 3' }, sample: graphSample, extraSamples: [{ input: '2 0', output: '-1' }], hints: ['提示：不要调用优先队列。', '提示：没有边时输出 -1。'], checks: ['连通样例输出 3', '2 个点 0 条边输出 -1'], referenceCode: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    const long long INF = 1000000000000000000LL;
    long long dist[105][105];
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) dist[i][j] = (i == j ? 0 : INF);
    }
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0, w = 0;
        cin >> u >> v >> w;
        if ((long long)w < dist[u][v]) {
            dist[u][v] = w;
            dist[v][u] = w;
        }
    }
    for (int k = 1; k <= n; k++) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (dist[i][k] < INF && dist[k][j] < INF && dist[i][j] > dist[i][k] + dist[k][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    if (dist[1][n] >= INF) cout << -1 << endl;
    else cout << dist[1][n] << endl;
    return 0;
}` }) }),
  lesson({ id: 'l8-14-complexity-selection', order: 14, model: 'PREP', kpIds: [complexity], title: '从数据范围倒推算法', subtitle: '5000 内可平方，百万级找 n log n', applyScene: '先算操作次数，再打开编辑器', skill: '根据 n 输出推荐复杂度', story: '星仔看到 n=100000，终于先口算而不是先写二重循环。', worked: '100000 的平方是 10^10，超过常见一秒预算。n log n 大约是 1.7×10^6，可以接受。', cardTitle: '选型四句话', card: '结论：范围决定算法。\n原因：计算机每秒大约处理 10^8 次简单操作。\n例子：100000 选择 NLOGN。\n确认：还要留出常数和输入开销。', codeTitle: '复杂度推荐器', tts: 'n 不超过 5000 输出 SQUARE，不超过一百万输出 NLOGN，否则输出 LINEAR。', code: `#include <iostream>\nusing namespace std;\nint main(){long long n;cin>>n;if(n<=5000)cout<<"SQUARE\\n";else if(n<=1000000)cout<<"NLOGN\\n";else cout<<"LINEAR\\n";return 0;}`, pitfalls: ['只记模板不记适用规模。', '把 10^8 当成精确物理定律，忽略常数过大。'], questions: ['为什么 5000 的平方仍可能可以？', '百万级数据为什么优先考虑排序或堆？'], prep: '请用四句话给三个不同 n 选择算法。', refs: [{ title: 'OI Wiki：复杂度', url: 'https://oi-wiki.org/basic/complexity/' }], parentSummary: '本课把复杂度变成可执行的选型规则。', parentNote: '出三个 n，让孩子先说算法族再写代码。', objective: [choice('l8-14-q1', [complexity], 'n=100000 时更合理的推荐是？', ['A. SQUARE', 'B. NLOGN', 'C. 2^n', 'D. n^3'], 'B', '平方约为 10^10。'), choice('l8-14-q2', [complexity], '一秒预算常用来估算的简单操作数量级是？', ['A. 10^3', 'B. 10^8', 'C. 10^18', 'D. 10'], 'B', '这是竞赛中的经验预算。'), judge('l8-14-q3', [complexity], 'n=1000 的二重循环通常可以接受。', true, '约 10^6 次操作。')], coding: task({ id: 'l8-14-code-1', title: '算法族推荐器', kpIds: [complexity], description: '输入 n。n≤5000 输出 SQUARE，n≤1000000 输出 NLOGN，否则输出 LINEAR。', constraintsHint: '按范围分支，不要计算真正的 n²。', templateCode: stub, starBreakdown: { S: '规模', T: '算法族', A: '范围判断', R: '100000 输出 NLOGN' }, sample: { input: '100000', output: 'NLOGN' }, hints: ['提示：5000 输出 SQUARE。'], checks: ['样例输出 NLOGN', '1000 与 10000000 已测试'], referenceCode: `#include <iostream>\nusing namespace std;\nint main(){long long n;cin>>n;if(n<=5000)cout<<"SQUARE\\n";else if(n<=1000000)cout<<"NLOGN\\n";else cout<<"LINEAR\\n";return 0;}` }) }),
  lesson({ id: 'l8-15-optimization-toolkit', order: 15, model: 'MECE', kpIds: [optimize], title: '前缀和：把重复区间求和变成减法', subtitle: '一次预处理，每次询问 O(1)', applyScene: '区分预处理、询问和边界', skill: '编写一维前缀和', story: '星仔要回答很多区间和。导师让他先写累计账本。', worked: '数组 1 2 3 4 5 的前缀是 0 1 3 6 10 15。第 2 到 4 项之和是 10-1=9。', cardTitle: '优化三刀', card: '- 重复求和用前缀和。\n- 动态最小值可用堆。\n- 搜索中不可能的分支要剪掉。', codeTitle: '区间和', tts: '先构造前缀和，再用右端点减去左端点前一项。', code: `#include <iostream>\nusing namespace std;\nint main(){int n,q;cin>>n>>q;long long prefix[100005]={};for(int i=1;i<=n;i++){long long x;cin>>x;prefix[i]=prefix[i-1]+x;}while(q--){int l,r;cin>>l>>r;cout<<prefix[r]-prefix[l-1]<<endl;}return 0;}`, pitfalls: ['prefix[r]-prefix[l] 少加了第 l 项。', '询问很多时仍每次从 l 加到 r。'], questions: ['为什么要减去 l-1 而不是 l？', '前缀和适合静态数组还是频繁改值？'], prep: '请用切蛋糕法则说明前缀和、堆和剪枝各解决什么重复。', refs: [{ title: 'OI Wiki：前缀和', url: 'https://oi-wiki.org/basic/prefix-sum/' }], parentSummary: '本课用区间和把优化讲成可见的减法。', parentNote: '用累计零花钱账本查询某一周的花费。', objective: [choice('l8-15-q1', [optimize], '前缀 0、1、3、6、10、15 中，第 2 到 4 项之和是？', ['A. 9', 'B. 10', 'C. 6', 'D. 4'], 'A', '10-1=9。'), choice('l8-15-q2', [optimize], 'q 次区间和若每次循环相加，最坏复杂度是？', ['A. O(q)', 'B. O(nq)', 'C. O(1)', 'D. O(log n)'], 'B', '预处理后才是每次 O(1)。'), judge('l8-15-q3', [optimize], 'prefix[r]-prefix[l-1] 包含第 l 个元素。', true, '减去的是 l 之前的和。')], coding: task({ id: 'l8-15-code-1', title: '能量账单区间和', kpIds: [optimize], description: '输入 n、q、n 个整数和 q 个区间 l r，输出每个区间和。', constraintsHint: '使用前缀和与 long long。', templateCode: stub, starBreakdown: { S: '数组和询问', T: '区间和', A: '前缀和', R: '输出 9' }, sample: { input: '5 1\n1 2 3 4 5\n2 4', output: '9' }, hints: ['提示：下标从 1 开始。'], checks: ['样例输出 9', '单元素区间已测试'], referenceCode: `#include <iostream>\nusing namespace std;\nint main(){int n,q;cin>>n>>q;long long prefix[100005]={};for(int i=1;i<=n;i++){long long x;cin>>x;prefix[i]=prefix[i-1]+x;}while(q--){int l,r;cin>>l>>r;cout<<prefix[r]-prefix[l-1]<<endl;}return 0;}` }) }),
  lesson({ id: 'l8-16-csp-bridge', order: 16, model: 'STAR', kpIds: [complexity, shortest], title: 'CSP-J/S 衔接：自己构造反例', subtitle: '没有实时分数时，用极小、极大和断图测试', applyScene: '把正确性、复杂度和测试分成四步', skill: '识别一份解是否处理不连通', story: '八级毕业后，星仔进入没有实时反馈的复赛。他必须自己证明程序。', worked: '最小生成树至少测试一条连通样例和一张断图。最短路至少测试直达不是最优的样例。计数题至少测试 n=1。', cardTitle: '复赛四步', card: 'S：确认没有实时分数。\nT：证明模型并估算复杂度。\nA：实现最清晰的正确版本。\nR：用极小、重复、断开和最大值测试。', codeTitle: '断图检测热身', tts: '读入边数和点数，边数小于点数减一就输出 NO。', code: `#include <iostream>\nusing namespace std;\nint main(){int n,m;cin>>n>>m;cout<<(m<n-1?"NO":"MAYBE")<<endl;return 0;}`, pitfalls: ['只拍样例就认为 CSP 程序正确。', '边数够 n-1 仍可能不连通，所以输出 MAYBE 而不是 YES。'], questions: ['为什么边数达到 n-1 还不能证明连通？', '复赛至少要自测哪三类数据？'], prep: '请用破案四步卡设计一个断图反例。', refs: [{ title: 'OI Wiki：对拍', url: 'https://oi-wiki.org/tools/judger/' }], parentSummary: '衔接课强调自测和反例，不把 MAYBE 误写成已经连通。', parentNote: '给孩子两张分离的点和一条多余边，讨论边数陷阱。', objective: [choice('l8-16-q1', [complexity], '3 个点只有 1 条边，连通性是？', ['A. 一定连通', 'B. 一定不连通', 'C. 一定有环', 'D. 无法读入'], 'B', '树至少需要 2 条边。'), choice('l8-16-q2', [shortest], 'CSP 复赛提交后通常？', ['A. 立即显示每个测试点', 'B. 没有 GESP 那样的实时分数', 'C. 自动改对代码', 'D. 只判选择'], 'B', '需要自己构造测试。'), judge('l8-16-q3', [mst], '边数不少于 n-1 就一定连通。', false, '边可能集中在一个连通块并形成环。')], coding: task({ id: 'l8-16-code-1', title: '边数不足的快速否决', kpIds: [mst], description: '输入 n 和 m。若 m<n-1 输出 NO，否则输出 MAYBE。', constraintsHint: '不要把 MAYBE 写成 YES。', templateCode: stub, starBreakdown: { S: '点数和边数', T: '初步连通判断', A: '与 n-1 比较', R: '3 1 输出 NO' }, sample: { input: '3 1', output: 'NO' }, hints: ['提示：3 2 输出 MAYBE。'], checks: ['样例输出 NO', '边数足够时输出 MAYBE'], referenceCode: `#include <iostream>\nusing namespace std;\nint main(){int n,m;cin>>n>>m;cout<<(m<n-1?"NO":"MAYBE")<<endl;return 0;}` }) }),
  lesson({ id: 'l8-17-l8-review', order: 17, model: 'PREP', kpIds: [pascal, doubling, mst, shortest, optimize], title: '八级复盘：五张选型卡', subtitle: '计数、倍增、几何、生成树和最短路各留一个反例', applyScene: '用四句话讲清每张卡的适用边界', skill: '复算组合数与最短路样例', story: '毕业考前，星仔把八级算法收成五张卡片，每张卡片背面写一个反例。', worked: 'C(6,2)=15；2^10 mod 1000=24；生成树样例权值 3；负边不能交给 Dijkstra；区间和要用 prefix[r]-prefix[l-1]。', cardTitle: '五张卡片', card: '1. 顺序重要用排列，不重要用组合。\n2. 指数很大用快速幂。\n3. 叉积看转向和面积。\n4. 连通最小代价才是生成树。\n5. 非负边用 Dijkstra，全源小图可用 Floyd。', codeTitle: '复盘：再算一次组合数', tts: '用杨辉三角重新计算 C(6,2)。', code: `#include <iostream>\nusing namespace std;\nint main(){int n,k;cin>>n>>k;long long c[35][35]={};for(int i=0;i<=n;i++){c[i][0]=c[i][i]=1;for(int j=1;j<i;j++)c[i][j]=c[i-1][j-1]+c[i-1][j];}cout<<c[n][k]<<endl;return 0;}`, pitfalls: ['五张卡片背下来却说不出反例。', 'Floyd 与 Dijkstra 的代码互相复制。'], questions: ['哪一张卡片禁止负边？', '哪一张卡片要求最终边数是 n-1？'], prep: '请孩子抽一张卡片，用四句话讲规则和反例。', refs: [{ title: 'CCF GESP 官网', url: 'https://gesp.ccf.org.cn/' }], parentSummary: '复盘用反例而不是算法名单结束八级。', parentNote: '随机抽出一张卡片，要求孩子当场手算。', objective: [choice('l8-17-q1', [pascal], 'C(6,2) 是？', ['A. 15', 'B. 12', 'C. 36', 'D. 6'], 'A', '杨辉三角可复核。'), choice('l8-17-q2', [shortest], '出现负边权时不能直接使用？', ['A. Dijkstra', 'B. 输入', 'C. long long', 'D. 前缀和'], 'A', 'Dijkstra 依赖非负边。'), judge('l8-17-q3', [mst], '最小生成树必须连接全部顶点。', true, '只连接一部分不是生成树。')], coding: task({ id: 'l8-17-code-1', title: '复盘组合数', kpIds: [pascal], description: '输入 n k，输出 C(n,k)，0≤k≤n≤30。', constraintsHint: '使用递推表。', templateCode: stub, starBreakdown: { S: 'n k', T: '组合数', A: '杨辉三角', R: '输出 15' }, sample: { input: '6 2', output: '15' }, hints: ['提示：两端始终是 1。'], checks: ['样例输出 15', 'k=0 输出 1'], referenceCode: `#include <iostream>\nusing namespace std;\nint main(){int n,k;cin>>n>>k;long long c[35][35]={};for(int i=0;i<=n;i++){c[i][0]=c[i][i]=1;for(int j=1;j<i;j++)c[i][j]=c[i-1][j-1]+c[i-1][j];}cout<<c[n][k]<<endl;return 0;}` }) }),
  lesson({ id: 'l8-18-l8-mock-exam', order: 18, model: 'STAR', kpIds: [complexity, mst, shortest], title: '智慧巅峰殿终极试炼', subtitle: '180 分钟双套模拟卷与毕业雷达图', applyScene: '限时完成读题、证明、实现和复盘', skill: '独立完成一套八级编程题', story: '智慧巅峰殿的最后一关是限时试炼。星仔合上模板，只留下状态定义和测试清单。', worked: '八级卷面仍是 15 道单选、10 道判断和 2 道编程。达标后用雷达图决定进入 CSP-J 复赛前还需补哪张卡片。', cardTitle: '毕业四步', card: 'S：180 分钟、100 分。\nT：稳定客观题，分层完成编程。\nA：先写正确性理由。\nR：按知识块复盘。', codeTitle: '试炼前的最大值热身', tts: '输出三个整数的最大值，确认输入输出正常。', code: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nint main(){int a,b,c;cin>>a>>b>>c;cout<<max(a,max(b,c))<<endl;return 0;}`, pitfalls: ['毕业卷只追求总分，不记录错题模型。', '考试中临时更改已经正确的输入格式。'], questions: ['八级 60 分、80 分和 90 分，哪一个是合格，哪一个是免 CSP-J 一轮，哪一个才是跨级？', '试炼结束后先看哪张诊断图？'], prep: '请用破案四步卡说明今天不做新算法，只完成限时诊断。', refs: [{ title: 'CCF GESP 官网', url: 'https://gesp.ccf.org.cn/' }], parentSummary: '本课是考试入口和毕业诊断。', parentNote: '考试中不提示；结束后只讨论错题属于哪张卡片。', objective: [choice('l8-18-q1', [complexity], '八级考试时长是？', ['A. 60 分钟', 'B. 120 分钟', 'C. 180 分钟', 'D. 240 分钟'], 'C', '五到八级为 180 分钟。'), choice('l8-18-q2', [mst], '毕业诊断应优先查看？', ['A. 知识块雷达图', 'B. 编辑器主题', 'C. 文件图标', 'D. 随机音乐'], 'A', '雷达图连接错题和课时。'), judge('l8-18-q3', [shortest], '两套毕业卷应使用不同题干。', true, '避免只记住第一套答案。')], coding: task({ id: 'l8-18-code-1', title: '试炼热身最大值', kpIds: [complexity], description: '输入三个整数，输出最大值。', constraintsHint: '三个数都要参与比较。', templateCode: stub, starBreakdown: { S: '三个整数', T: '最大值', A: 'max', R: '输出 9' }, sample: { input: '4 9 2', output: '9' }, hints: ['提示：全负数也要正确。'], checks: ['样例输出 9', '负数样例已测试'], referenceCode: `#include <algorithm>\n#include <iostream>\nusing namespace std;\nint main(){int a,b,c;cin>>a>>b>>c;cout<<max(a,max(b,c))<<endl;return 0;}` }) }),
];
