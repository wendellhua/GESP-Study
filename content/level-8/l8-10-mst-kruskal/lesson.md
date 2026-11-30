---
id: "l8-10-mst-kruskal"
level: 8
order: 10
type: "lesson"
title: "Kruskal：排序、并查集与连通检查"
subtitle: "选 n-1 条不成环的最小边"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K06-MST"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把排序、判环和连通分成三层"
devcppSkills:
  - "编写带连通判断的 Kruskal"
parentGuide:
  summary: "Kruskal 现在会明确拒绝不连通图。"
  commonPitfalls:
    - "不检查 used==n-1，断开会输出不完整的边权和。"
    - "忘记路径压缩不影响正确性，但大图会变慢。"
  guidingQuestions:
    - "为什么同一集合中的边不能再选？"
    - "不连通时为什么不能输出已经选出的权值？"
  prepPrompt: "请用搭积木金字塔讲排序、判环和连通。"
externalRefs:
  - title: "OI Wiki：最小生成树"
    url: "https://oi-wiki.org/graph/mst/"
---

:::story
星港要用最少电缆连接所有岛。导师每次取当前最短且不会成环的电缆。
:::

## 一、先把最小例子算在纸上

边 1-2 权 1、2-3 权 2、1-3 权 10。先选 1 和 2，总权 3。若图不连通，选不满 n-1 条边，应输出 NO。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="最小生成树三层"}
1. 按边权排序。
2. 两端不在同一集合才选择。
3. 最终必须正好 n-1 条边。
:::

## 三、跟着敲一敲

:::code-demo{title="Kruskal 最小生成树" ttsSummary="排序后用并查集合并不成环的边，最后检查是否正好连通。"}
```cpp
#include <algorithm>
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
    long long answer = 0; int used = 0;
    for (int i = 0; i < m; i++) {
        int x = findRoot(edges[i].u), y = findRoot(edges[i].v);
        if (x != y) { parent[x] = y; answer += edges[i].w; used++; }
    }
    if (used != n - 1) cout << "NO\n"; else cout << answer << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：拿掉一条关键边，让孩子看到程序输出 NO。
:::

## 四、星图小结

> Kruskal 现在会明确拒绝不连通图。
