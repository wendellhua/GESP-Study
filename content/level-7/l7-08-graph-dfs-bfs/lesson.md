---
id: "l7-08-graph-dfs-bfs"
level: 7
order: 8
type: "lesson"
title: "图的 BFS：边数最少的航线"
subtitle: "图可能有环，入队瞬间标记距离"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K03-GRAPH-TRAV"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "把起点、终点、每一跳和不可达四步写清"
devcppSkills:
  - "用 queue 和 dist 数组求无权最短路"
parentGuide:
  summary: "本课强调图和树的差别：图必须防环，无权最短路交给 BFS。"
  commonPitfalls:
    - "图有环时不标记访问会永远绕圈。"
    - "出队后才标记会让同一顶点被多个邻居重复入队。"
  guidingQuestions:
    - "为什么边权都是 1 时第一次到达就是最短？"
    - "dist 初始值为什么用 -1 而不是 0？"
  prepPrompt: "请用破案四步卡比较这条航线使用 DFS 和 BFS 的差别。"
externalRefs:
  - title: "洛谷 P1443 马的遍历"
    url: "https://www.luogu.com.cn/problem/P1443"
---

:::story
星仔要从 1 号站到 n 号站。每条航线代价都是 1，但航线图有环，不能像树一样无限递归。
:::

## 一、先把最小例子算在纸上

1—2、2—4、1—3、3—4 这张图中，1 到 4 的最少边数是 2。BFS 第一圈到达 2 和 3，第二圈到达 4。DFS 可能先走一条更长的绕路。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="最短航线四步"}
S：无向无权图，起点 1，终点 n。
T：最少边数，不可达输出 -1。
A：队列按层扩展，入队时写 dist。
R：dist 初始 -1 既表示未访问也表示不可达。
:::

## 三、跟着敲一敲

:::code-demo{title="无权图 BFS 最短路" ttsSummary="起点距离设为零并入队，每个未访问邻居在入队时把距离加一。"}
```cpp
#include <iostream>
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
}
```
:::

:::parent-only
**家长陪伴提示**：用四张站牌摆一个环，让孩子看到不标记就会走回起点。
:::

## 四、星图小结

> 本课强调图和树的差别：图必须防环，无权最短路交给 BFS。
