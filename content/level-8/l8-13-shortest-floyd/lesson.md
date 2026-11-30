---
id: "l8-13-shortest-floyd"
level: 8
order: 13
type: "lesson"
title: "Floyd：允许所有点做中转"
subtitle: "按中转点 k 更新所有点对"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K06-SHORTEST"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把直达、中转和三重循环分成三层"
devcppSkills:
  - "编写 Floyd 并防止无穷相加"
parentGuide:
  summary: "Floyd 使用三重循环，不再复用 Dijkstra 代码。"
  commonPitfalls:
    - "把循环写成 i、j、k 会使用尚未允许的中转点。"
    - "两个无穷相加可能溢出成负数。"
  guidingQuestions:
    - "k 的含义为什么是中转点而不是路径长度？"
    - "Floyd 为什么能处理负边但不能处理负环？"
  prepPrompt: "请用搭积木金字塔解释 k、i、j 的顺序。"
externalRefs:
  - title: "OI Wiki：Floyd"
    url: "https://oi-wiki.org/graph/shortest-path/"
---

:::story
星仔现在要一次算出所有港口对的最短路。导师让每个港口轮流当中转站。
:::

## 一、先把最小例子算在纸上

只允许前 k 个点中转。k 增加到 2 后，1 到 3 从 10 更新为 3。循环顺序必须是 k、i、j。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="Floyd 三层"}
1. dist[i][j] 初始为直达边或无穷。
2. k 表示允许使用的中转点。
3. 无穷加大数会溢出，更新前要判断。
:::

## 三、跟着敲一敲

:::code-demo{title="Floyd 全源最短路" ttsSummary="枚举中转点 k，再用它尝试更新每一对 i 和 j。"}
```cpp
#include <algorithm>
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
}
```
:::

:::parent-only
**家长陪伴提示**：在 3×3 表格里把 10 改成 3，让孩子看到中转效果。
:::

## 四、星图小结

> Floyd 使用三重循环，不再复用 Dijkstra 代码。
