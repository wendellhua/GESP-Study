---
id: "l8-12-shortest-dijkstra"
level: 8
order: 12
type: "lesson"
title: "Dijkstra：非负边权的最短路"
subtitle: "每次确定当前距离最小的点"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K06-SHORTEST"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "确认边权非负后再使用 Dijkstra"
devcppSkills:
  - "用二重循环确定当前最近的港口"
parentGuide:
  summary: "第一份 Dijkstra 用二重循环讲清非负边。走不到时输出 -1。堆优化留到数据范围超过 500 再学。"
  commonPitfalls:
    - "负边权仍使用 Dijkstra 会得到错误最短路。"
    - "走不到终点时输出 -1。无穷大只留在数组里，不能直接打印。"
  guidingQuestions:
    - "为什么当前最小距离的点不会再被改进？"
    - "负边权破坏了哪一条贪心理由？"
  prepPrompt: "请用破案四步卡演示样例的两次松弛。"
externalRefs:
  - title: "OI Wiki：Dijkstra"
    url: "https://oi-wiki.org/graph/shortest-path/"
---

:::story
航线有不同耗时，但耗时不会是负数。星仔每次确认一个已经最近的港口。
:::

## 一、先把最小例子算在纸上

1 到 2 耗时 1，2 到 3 耗时 2，直达 10。最短路是 3。若出现负边，这个贪心确定顺序会失效。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="最短路四步"}
S：非负无向边。
T：1 到 n 的最短路。
A：在未确定的点里选出距离最小的点，再更新邻居。
R：走不到 n 时输出 -1。
:::

## 三、跟着敲一敲

:::code-demo{title="朴素 Dijkstra" ttsSummary="起点距离为零。每次在未确定的港口里选最近的一个，再更新它的邻居。走不到就输出 -1。"}
```cpp
#include <algorithm>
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
}
```
:::

:::parent-only
**家长陪伴提示**：把一条边改成负数，说明为什么本课算法不再适用。
:::

## 四、星图小结

> 第一份 Dijkstra 用二重循环讲清非负边。走不到时输出 -1。堆优化留到数据范围超过 500 再学。
