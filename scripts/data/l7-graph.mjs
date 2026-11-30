import { choice, codingTask, judge } from '../render-level-lessons.mjs';

const names = { PYRAMID: '搭积木金字塔（金字塔原理）', MECE: '切蛋糕法则（MECE）', STAR: '破案四步卡（STAR）', PREP: '小小讲师四句话（PREP）' };
const graph = 'L7-K03-GRAPH-BASIC';
const travel = 'L7-K03-GRAPH-TRAV';
const flood = 'L7-K04-FLOOD-FILL';
const hash = 'L7-K05-HASH-BASIC';
const app = 'L7-K05-HASH-APP';
const lesson = (item) => ({ level: 7, type: 'lesson', kidName: names[item.model], ...item });
const task = codingTask;

const bfsCode = `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    vector<vector<int> > g(n + 1);
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0;
        cin >> u >> v;
        g[u].push_back(v);
        g[v].push_back(u);
    }
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0;
    q.push(1);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : g[u]) if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
    cout << dist[n] << endl;
    return 0;
}`;

const floodCode = `#include <iostream>
#include <string>
using namespace std;

string g[105];
int n = 0, m = 0;
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

void paint(int r, int c) {
    if (r < 0 || r >= n || c < 0 || c >= m || g[r][c] != '1') return;
    g[r][c] = '0';
    for (int d = 0; d < 4; d++) paint(r + dr[d], c + dc[d]);
}

int main() {
    cin >> n >> m;
    for (int i = 0; i < n; i++) cin >> g[i];
    int islands = 0;
    for (int i = 0; i < n; i++) for (int j = 0; j < m; j++) if (g[i][j] == '1') {
        islands++;
        paint(i, j);
    }
    cout << islands << endl;
    return 0;
}`;

const fireCode = `#include <algorithm>
#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    string g[105];
    int dist[105][105];
    queue<pair<int, int> > q;
    for (int i = 0; i < n; i++) {
        cin >> g[i];
        for (int j = 0; j < m; j++) {
            dist[i][j] = -1;
            if (g[i][j] == 'F') {
                dist[i][j] = 0;
                q.push(make_pair(i, j));
            }
        }
    }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty()) {
        pair<int, int> cur = q.front();
        q.pop();
        for (int d = 0; d < 4; d++) {
            int r = cur.first + dr[d], c = cur.second + dc[d];
            if (r < 0 || r >= n || c < 0 || c >= m || g[r][c] == '#' || dist[r][c] != -1) continue;
            dist[r][c] = dist[cur.first][cur.second] + 1;
            q.push(make_pair(r, c));
        }
    }
    int answer = 0;
    for (int i = 0; i < n; i++) for (int j = 0; j < m; j++) if (g[i][j] != '#') answer = max(answer, dist[i][j]);
    cout << answer << endl;
    return 0;
}`;

export const l7GraphLessons = [
  lesson({
    id: 'l7-07-graph-storage', order: 7, model: 'MECE', kpIds: [graph],
    title: '邻接矩阵与邻接表',
    subtitle: '稠密小图用矩阵，稀疏大图用 vector 邻接表',
    applyScene: '按边数和查询需求选择存储',
    skill: '同时建立邻接矩阵和邻接表',
    story: '星港航线很少，但车站可能很多。阿尔法导师拿出两本账：一张 n×n 表格和每个站自己的邻站清单。',
    worked: '5 个点只有 4 条边时，矩阵有 25 个格子，邻接表只保存 8 个有向记录。判断两点是否直接相连，矩阵是 O(1)；遍历一个点的邻居，邻接表只看真实边。',
    cardTitle: '两种账本',
    card: '- 邻接矩阵适合 n 较小且要频繁判断直接连边。\n- 邻接表适合 m 远小于 n² 的稀疏图。\n- 无向边在两种结构里都要记录两个方向。',
    codeTitle: '建立无向邻接表并输出 1 号点的邻居数',
    tts: '每条无向边分别加入两个顶点的邻接表，最后输出一号顶点的邻居数量。',
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    vector<vector<int> > g(n + 1);
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0;
        cin >> u >> v;
        g[u].push_back(v);
        g[v].push_back(u);
    }
    cout << g[1].size() << endl;
    return 0;
}`,
    pitfalls: ['无向图只 push 一次，遍历时会以为另一端没有路。', 'n 达到 5000 时仍开 int 矩阵可能浪费大量内存。'],
    questions: ['为什么稀疏图更适合邻接表？', '无向边在邻接表中为什么出现两次？'],
    prep: '请用切蛋糕法则比较矩阵和邻接表的空间、查边速度和遍历速度。',
    refs: [{ title: 'OI Wiki：图的存储', url: 'https://oi-wiki.org/graph/save/' }],
    parentSummary: '本课解决图存哪里，不把存储和搜索混成一步。',
    parentNote: '用一张 4×4 表格和四张邻居卡片对比同样三条边。',
    objective: [
      choice('l7-07-q1', [graph], '100000 个点、200000 条边的无向图，更合适的存储是？', ['A. 邻接矩阵', 'B. 邻接表', 'C. 三维数组', 'D. 哈希冲突链表'], 'B', '稀疏图用邻接表，矩阵会过大。'),
      choice('l7-07-q2', [graph], '无向边 2—4 存入邻接表后，正确做法是？', ['A. 只在 2 的表中加入 4', 'B. 两个方向都加入', 'C. 存到矩阵对角线', 'D. 不需要存储'], 'B', '双向通行必须两个端点都能找到对方。'),
      judge('l7-07-q3', [graph], '邻接矩阵判断两个点是否直接相连的时间是 O(1)。', true, '直接查看 matrix[u][v] 即可。'),
    ],
    coding: task({
      id: 'l7-07-code-1', title: '一号航站的直达邻居数', kpIds: [graph],
      description: '输入 n、m 和 m 条无向边，输出 1 号顶点的邻居数量。',
      constraintsHint: '使用 vector 邻接表，每条边存两个方向。',
      templateCode: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '无向航线图', T: '输出 1 号点度数', A: '邻接表双向插入', R: '样例输出 2' },
      sample: { input: '4 3\\n1 2\\n1 3\\n3 4', output: '2' },
      hints: ['提示：1 号点连接 2 和 3。'],
      checks: ['样例输出 2', '没有把无向边只存一个方向'],
      referenceCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    vector<vector<int> > g(n + 1);\n    for (int i = 0; i < m; i++) {\n        int u = 0, v = 0;\n        cin >> u >> v;\n        g[u].push_back(v);\n        g[v].push_back(u);\n    }\n    cout << g[1].size() << endl;\n    return 0;\n}`,
    }),
  }),
  lesson({
    id: 'l7-08-graph-dfs-bfs', order: 8, model: 'STAR', kpIds: [travel],
    title: '图的 BFS：边数最少的航线',
    subtitle: '图可能有环，入队瞬间标记距离',
    applyScene: '把起点、终点、每一跳和不可达四步写清',
    skill: '用 queue 和 dist 数组求无权最短路',
    story: '星仔要从 1 号站到 n 号站。每条航线代价都是 1，但航线图有环，不能像树一样无限递归。',
    worked: '1—2、2—4、1—3、3—4 这张图中，1 到 4 的最少边数是 2。BFS 第一圈到达 2 和 3，第二圈到达 4。DFS 可能先走一条更长的绕路。',
    cardTitle: '最短航线四步',
    card: 'S：无向无权图，起点 1，终点 n。\nT：最少边数，不可达输出 -1。\nA：队列按层扩展，入队时写 dist。\nR：dist 初始 -1 既表示未访问也表示不可达。',
    codeTitle: '无权图 BFS 最短路',
    tts: '起点距离设为零并入队，每个未访问邻居在入队时把距离加一。',
    code: bfsCode,
    pitfalls: ['图有环时不标记访问会永远绕圈。', '出队后才标记会让同一顶点被多个邻居重复入队。'],
    questions: ['为什么边权都是 1 时第一次到达就是最短？', 'dist 初始值为什么用 -1 而不是 0？'],
    prep: '请用破案四步卡比较这条航线使用 DFS 和 BFS 的差别。',
    refs: [{ title: '洛谷 P1443 马的遍历', url: 'https://www.luogu.com.cn/problem/P1443' }],
    parentSummary: '本课强调图和树的差别：图必须防环，无权最短路交给 BFS。',
    parentNote: '用四张站牌摆一个环，让孩子看到不标记就会走回起点。',
    objective: [
      choice('l7-08-q1', [travel], '无权图中求最少边数，应优先使用？', ['A. DFS 的第一条路径', 'B. BFS', 'C. 排序', 'D. 哈希'], 'B', 'BFS 按边数逐层扩展。'),
      choice('l7-08-q2', [travel], '图遍历标记访问的正确时机是？', ['A. 入队或开始访问时', 'B. 程序结束后', 'C. 永不标记', 'D. 只标记终点'], 'A', '提前标记才能阻止环和重复入队。'),
      judge('l7-08-q3', [travel], '只要图是连通的，DFS 第一次走到终点的路径一定最短。', false, 'DFS 不按层扩展，可能绕远。'),
    ],
    coding: task({
      id: 'l7-08-code-1', title: '一号站到终点的最少航段', kpIds: [travel],
      description: '输入 n、m 和 m 条无向边。输出 1 到 n 的最少边数；不可达输出 -1。',
      constraintsHint: 'dist 初始为 -1，入队时更新距离。',
      templateCode: '#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '无权无向图', T: '1 到 n 的最少边数', A: 'BFS', R: '样例输出 2' },
      sample: { input: '4 4\\n1 2\\n2 4\\n1 3\\n3 4', output: '2' },
      hints: ['提示：1 到 4 可以经过 2，也可以经过 3，都是两段。'],
      checks: ['样例输出 2', '断开终点时输出 -1'],
      referenceCode: bfsCode,
      externalOj: { platform: '洛谷', label: '网格 BFS：P1443 马的遍历', url: 'https://www.luogu.com.cn/problem/P1443' },
    }),
  }),
  lesson({
    id: 'l7-09-flood-fill', order: 9, model: 'PYRAMID', kpIds: [flood],
    title: '泛洪染色：数清岛屿',
    subtitle: '从一个陆地格向四方向扩展，整座岛只计数一次',
    applyScene: '把发现、染色和计数分成三层',
    skill: '用 DFS 或 BFS 把连通的 1 染掉',
    story: '卫星照片里上下左右相连的陆地属于同一座岛。星仔每发现一块还没染色的陆地，就倒出一桶新油漆。',
    worked: '样例有左上 4 格、中间 1 格、右下 2 格，共 3 座岛。染色后把土地改成水，避免同一座岛被重复计数。',
    cardTitle: '油漆桶三层',
    card: '1. 扫描每个格子。\n2. 遇到未染色陆地就岛屿数加一。\n3. 立即向四方向染完整座岛。',
    codeTitle: '四方向岛屿计数',
    tts: '扫描到数字一就增加一座岛，并递归把相连陆地改成零。',
    code: floodCode,
    pitfalls: ['把对角线也算相连会把样例中的岛屿数算少。', '染色后忘记改格子，下一轮会把同一座岛再数一次。'],
    questions: ['为什么计数发生在进入新岛屿之前，而不是每个陆地格都加一？', '对角线相邻为什么在本题不算同一座岛？'],
    prep: '请用搭积木金字塔讲扫描、发现和染色三层。',
    refs: [{ title: '洛谷 P1596 湖计数', url: 'https://www.luogu.com.cn/problem/P1596' }],
    parentSummary: '泛洪就是油漆桶。本课先统一四方向连通，不引入对角线。',
    parentNote: '在方格纸上涂三团分开的色块，让孩子只在第一次落笔时计数。',
    objective: [
      choice('l7-09-q1', [flood], '上下左右相连的陆地中，计数器何时增加？', ['A. 每个陆地格都加', 'B. 每发现一座新的未染色岛加一', 'C. 每行结束加一', 'D. 永不增加'], 'B', '一座岛只在首次发现时计数。'),
      choice('l7-09-q2', [flood], '标准四方向泛洪不包含哪个方向？', ['A. 上', 'B. 下', 'C. 左', 'D. 对角线'], 'D', '除非题目写明八连通，否则对角线不算。'),
      judge('l7-09-q3', [flood], '染色后的陆地可以再次作为新岛屿的起点。', false, '已经染色的格子必须跳过。'),
    ],
    coding: task({
      id: 'l7-09-code-1', title: '卫星照片上的岛屿数', kpIds: [flood],
      description: '输入 n、m 和只含 0、1 的网格。上下左右相连的 1 属于同一座岛，输出岛屿数。',
      constraintsHint: '发现新的 1 后立即四方向染色。',
      templateCode: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '0/1 卫星图', T: '岛屿数量', A: '泛洪染色', R: '样例输出 3' },
      sample: { input: '4 5\\n11000\\n11000\\n00100\\n00011', output: '3' },
      hints: ['提示：左上、中间和右下是三座岛。'],
      checks: ['样例输出 3', '全是 0 时输出 0'],
      referenceCode: floodCode,
      externalOj: { platform: '洛谷', label: '连通块：P1596 湖计数', url: 'https://www.luogu.com.cn/problem/P1596' },
    }),
  }),
  lesson({
    id: 'l7-10-multi-source-flood', order: 10, model: 'MECE', kpIds: [flood],
    title: '多源 BFS：最近的火焰',
    subtitle: '所有火源以距离 0 同时入队',
    applyScene: '区分单源、多源和障碍三类起点',
    skill: '把多个源点一起放进队列',
    story: '星港有多处火焰同时蔓延，每分钟向四方向走一格。星仔要知道最晚被蔓延到的空地需要几分钟。',
    worked: '两处火焰分别在左上和右下。多源 BFS 让它们同时出发，最远空地距离是 3。若从其中一个火源单独搜索，会把另一侧的距离算大。',
    cardTitle: '火源三类格子',
    card: '- F 是距离 0 的源点。\n- 点号是可蔓延空地。\n- 井号是障碍，不入队。',
    codeTitle: '多源 BFS 最大蔓延时间',
    tts: '所有火焰先以距离零入队，再同步向四个方向蔓延，最后取最大距离。',
    code: fireCode,
    pitfalls: ['先从第一处火焰搜完再搜下一处，无法表达同时蔓延。', '障碍格若被赋值，最大值会被错误地拉高。'],
    questions: ['多源 BFS 为什么所有源点的初始距离都是 0？', '两个火源相向蔓延时，相遇点应保留哪一个距离？'],
    prep: '请用切蛋糕法则区分火源、空地和障碍，并说明谁先入队。',
    refs: [{ title: 'OI Wiki：BFS', url: 'https://oi-wiki.org/search/bfs/' }],
    parentSummary: '多源 BFS 是泛洪的升级：多个油漆桶同时倒。',
    parentNote: '用两滴墨水同时滴在纸上，观察相遇位置离两滴都更近。',
    objective: [
      choice('l7-10-q1', [flood], '多源 BFS 开始时，队列里应该有哪些点？', ['A. 任意一个源点', 'B. 全部源点', 'C. 全部障碍', 'D. 右下角'], 'B', '所有源点距离都是 0 并同时入队。'),
      choice('l7-10-q2', [flood], '同时蔓延时，一个空地的距离是？', ['A. 到最远火源', 'B. 到最近火源', 'C. 火源总数', 'D. 行列之和'], 'B', '第一次被某个火源到达即最近。'),
      judge('l7-10-q3', [flood], '多源 BFS 需要为每个火源单独重启一次完整搜索。', false, '全部源点放入同一队列即可。'),
    ],
    coding: task({
      id: 'l7-10-code-1', title: '火焰同时蔓延的最长时间', kpIds: [flood],
      description: '网格中 F 是火源，点号是空地，井号是墙。所有火源同时每步向四方向蔓延，输出空地或火源上的最大距离。',
      constraintsHint: '所有 F 先以 0 入队，井号不扩展。',
      templateCode: '#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n = 0, m = 0;\n    cin >> n >> m;\n    \n    return 0;\n}',
      starBreakdown: { S: '多处火源和障碍', T: '最大最近蔓延时间', A: '多源 BFS', R: '样例输出 3' },
      sample: { input: '3 4\\nF..#\\n....\\n...F', output: '3' },
      hints: ['提示：两处火焰同时出发，最远空地距离为 3。'],
      checks: ['样例输出 3', '墙没有被计入距离'],
      referenceCode: fireCode,
    }),
  }),
  lesson({
    id: 'l7-11-hash-theory', order: 11, model: 'PYRAMID', kpIds: [hash],
    title: '哈希表：抽屉编号与冲突',
    subtitle: '哈希函数选桶，拉链法处理同一个桶里的多个钥匙',
    applyScene: '把钥匙、抽屉和冲突分成三层',
    skill: '用手写取模桶统计整数出现次数',
    story: '星仔有很多登机牌，不能每查一张都翻完整箱。阿尔法导师给每个号码分配一个抽屉，同一抽屉里再用小链表串起来。',
    worked: '桶数取 5 时，7 和 12 都落进 2 号桶，因为 7%5=2、12%5=2。这就是冲突。拉链法允许一个桶保存多把钥匙，查找仍从该桶开始。',
    cardTitle: '哈希三层',
    card: '1. 哈希函数把 key 变成桶号。\n2. 不同 key 可能进入同一桶，称为冲突。\n3. 拉链法在桶内逐个比较真正的 key。',
    codeTitle: '用取模桶统计一个数的出现次数',
    tts: '把每个整数放进取模得到的桶中，查询时只扫描同一个桶。',
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int MOD = 10007;
    vector<int> buckets[MOD];
    int n = 0, x = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> x;
        buckets[(x % MOD + MOD) % MOD].push_back(x);
    }
    int query = 0;
    cin >> query;
    int count = 0;
    vector<int>& bucket = buckets[(query % MOD + MOD) % MOD];
    for (int value : bucket) if (value == query) count++;
    cout << count << endl;
    return 0;
}`,
    pitfalls: ['只比较桶号不比较原始 key，会把冲突元素算成同一个数。', '负数取模在 C++ 中可能得到负下标，需要先修正。'],
    questions: ['冲突是哈希函数写错了吗？', '为什么拉链法找到桶之后还要逐个比较？'],
    prep: '请用搭积木金字塔讲 7 和 12 为什么会进同一个抽屉。',
    refs: [{ title: 'OI Wiki：哈希表', url: 'https://oi-wiki.org/ds/hash/' }],
    parentSummary: '本课把哈希从魔法数组还原成抽屉和拉链。',
    parentNote: '用 5 个杯子演示 7 和 12 落入同一杯，再逐张核对号码。',
    objective: [
      choice('l7-11-q1', [hash], '7 和 12 对 5 取模后落在哪个桶？', ['A. 不同桶', 'B. 都在 2 号桶', 'C. 都在 0 号桶', 'D. 无法确定'], 'B', '7%5 与 12%5 都是 2。'),
      choice('l7-11-q2', [hash], '拉链法处理冲突的方式是？', ['A. 丢掉后放的钥匙', 'B. 同一桶串起多个 key', 'C. 禁止取模', 'D. 改用排序树'], 'B', '冲突 key 保存在同一桶的链上。'),
      judge('l7-11-q3', [hash], '两个不同 key 的哈希值相同，说明它们的原始值也一定相同。', false, '这正是冲突，必须继续比较原始 key。'),
    ],
    coding: task({
      id: 'l7-11-code-1', title: '抽屉拉链计数', kpIds: [hash],
      description: '输入 n 个整数和查询值 x。用取模桶与桶内精确比较，输出 x 出现的次数。',
      constraintsHint: '先按模选桶，再逐个比较原始值；注意负数。',
      templateCode: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: '整数和查询', T: '输出出现次数', A: '取模拉链', R: '样例输出 2' },
      sample: { input: '5\\n7 12 7 3 4\\n7', output: '2' },
      hints: ['提示：7 出现两次，12 虽然同桶但不能计数。'],
      checks: ['样例输出 2', '同桶的 12 没有被算成 7'],
      referenceCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    const int MOD = 10007;\n    vector<int> buckets[MOD];\n    int n = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        int x = 0;\n        cin >> x;\n        buckets[(x % MOD + MOD) % MOD].push_back(x);\n    }\n    int query = 0;\n    cin >> query;\n    int count = 0;\n    for (int value : buckets[(query % MOD + MOD) % MOD]) if (value == query) count++;\n    cout << count << endl;\n    return 0;\n}`,
    }),
  }),
  lesson({
    id: 'l7-12-hash-stl', order: 12, model: 'STAR', kpIds: [app],
    title: 'unordered_map：单词出现次数',
    subtitle: '平均 O(1) 查询，但不保证遍历顺序',
    applyScene: '确定键、值和查询，再选择哈希容器',
    skill: '使用 unordered_map 完成计数',
    story: '星仔不再手写抽屉，C++ 的 unordered_map 已经把拉链封装好。他只需要说出键是单词、值是次数。',
    worked: 'apple、banana、apple 三次插入后，apple 的值是 2。容器遍历顺序可能是 banana 先输出，所以题目要求顺序时不能依赖它。',
    cardTitle: '计数四步',
    card: 'S：每个单词是 key。\nT：查询某个单词的次数。\nA：count[word]++。\nR：缺席的 key 会得到 0。',
    codeTitle: 'unordered_map 单词计数',
    tts: '把每个单词作为键并加一，查询不存在的单词时结果为零。',
    code: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    unordered_map<string, int> count;
    for (int i = 0; i < n; i++) {
        string word;
        cin >> word;
        count[word]++;
    }
    string query;
    cin >> query;
    cout << count[query] << endl;
    return 0;
}`,
    pitfalls: ['要求按字典序输出全部键时，unordered_map 的遍历顺序不可用。', '把 map 和 unordered_map 的复杂度都记成 O(1) 是不准确的。'],
    questions: ['为什么查询没出现过的单词会得到 0？', '什么时候应改用 map 而不是 unordered_map？'],
    prep: '请用破案四步卡说明 apple 被计数两次的过程。',
    refs: [{ title: '洛谷 P1102 A-B 数对', url: 'https://www.luogu.com.cn/problem/P1102' }],
    parentSummary: '本课把理论哈希落到 STL，并明确平均复杂度和无序性。',
    parentNote: '让孩子多次运行遍历输出，观察顺序可能变化。',
    objective: [
      choice('l7-12-q1', [app], 'apple 插入两次后，count[apple] 是？', ['A. 0', 'B. 1', 'C. 2', 'D. 3'], 'C', '每次插入执行加一。'),
      choice('l7-12-q2', [app], 'unordered_map 的遍历顺序是？', ['A. 插入顺序', 'B. 字典序', 'C. 不保证固定顺序', 'D. 数值从小到大'], 'C', '哈希容器不提供有序遍历。'),
      judge('l7-12-q3', [app], '访问一个不存在的键时，operator[] 会把它插入并设成类型默认值。', true, 'int 的默认值是 0。'),
    ],
    coding: task({
      id: 'l7-12-code-1', title: '星图单词计数器', kpIds: [app],
      description: '输入 n 个单词和查询词，输出查询词出现次数。',
      constraintsHint: '使用 unordered_map<string,int>。',
      templateCode: '#include <iostream>\n#include <string>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    \n    return 0;\n}',
      starBreakdown: { S: '单词列表', T: '查询词次数', A: '哈希计数', R: '样例输出 2' },
      sample: { input: '3\\napple banana apple\\napple', output: '2' },
      hints: ['提示：不存在的查询词应输出 0。'],
      checks: ['样例输出 2', '查询 pear 输出 0'],
      referenceCode: `#include <iostream>\n#include <string>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    unordered_map<string, int> count;\n    for (int i = 0; i < n; i++) {\n        string word;\n        cin >> word;\n        count[word]++;\n    }\n    string query;\n    cin >> query;\n    cout << count[query] << endl;\n    return 0;\n}`,
      externalOj: { platform: '洛谷', label: '哈希计数对照：P1102 A-B 数对', url: 'https://www.luogu.com.cn/problem/P1102' },
    }),
  }),
];
