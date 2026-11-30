---
id: "l8-11-mst-prim"
level: 8
order: 11
type: "lesson"
title: "Prim：从一座岛向外扩张"
subtitle: "每次把离当前连通块最近的点加进来"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K06-MST"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "比较 Kruskal 选边与 Prim 扩点"
devcppSkills:
  - "编写 O(n^2) Prim"
parentGuide:
  summary: "Prim 与 Kruskal 分开实现，避免一套代码挂两个名字。"
  commonPitfalls:
    - "把 Prim 写成从队列弹出全局最短边，就变成了 Kruskal。"
    - "起点距离应是 0，不能把第一条真实边重复加两次。"
  guidingQuestions:
    - "Prim 每次新增的是边还是点？"
    - "为什么连通图上两种算法的最优权值相同？"
  prepPrompt: "请用切蛋糕法则比较选边和扩点。"
externalRefs:
  - title: "OI Wiki：最小生成树"
    url: "https://oi-wiki.org/graph/mst/"
---

:::story
星仔站在 1 号岛，每次修一条通向最近新岛的电缆。
:::

## 一、先把最小例子算在纸上

同一张图先连接 2，代价 1；再连接 3，代价 2。总权仍是 3，但过程是扩点而不是全局排序。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="两种最小生成树"}
- Kruskal 关注全局最短边。
- Prim 关注当前连通块的最近出口。
- 两者在连通无向图上得到相同最优权值。
:::

## 三、跟着敲一敲

:::code-demo{title="朴素 Prim" ttsSummary="每次选择离已连通区域最近的未访问点，并把代价累加。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;
int main() {
    int n = 0, m = 0; cin >> n >> m;
    const long long INF = 1000000000000000000LL; long long weight[105][105], dist[105]; bool used[105] = {};
    for (int i = 1; i <= n; i++) for (int j = 1; j <= n; j++) weight[i][j] = INF;
    for (int i = 0; i < m; i++) { int u, v, w; cin >> u >> v >> w; weight[u][v] = weight[v][u] = min(weight[u][v], (long long)w); }
    for (int i = 1; i <= n; i++) dist[i] = INF; dist[1] = 0; long long answer = 0;
    for (int iter = 0; iter < n; iter++) {
        int u = -1; for (int i = 1; i <= n; i++) if (!used[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (dist[u] == INF) { cout << "NO\n"; return 0; }
        used[u] = true; answer += dist[u];
        for (int v = 1; v <= n; v++) if (!used[v] && weight[u][v] < dist[v]) dist[v] = weight[u][v];
    }
    cout << answer << endl; return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子用手指从 1 号岛逐步扩张。
:::

## 四、星图小结

> Prim 与 Kruskal 分开实现，避免一套代码挂两个名字。
