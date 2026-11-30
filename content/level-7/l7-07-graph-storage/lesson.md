---
id: "l7-07-graph-storage"
level: 7
order: 7
type: "lesson"
title: "邻接矩阵与邻接表"
subtitle: "稠密小图用矩阵，稀疏大图用 vector 邻接表"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K03-GRAPH-BASIC"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "按边数和查询需求选择存储"
devcppSkills:
  - "同时建立邻接矩阵和邻接表"
parentGuide:
  summary: "本课解决图存哪里，不把存储和搜索混成一步。"
  commonPitfalls:
    - "无向图只 push 一次，遍历时会以为另一端没有路。"
    - "n 达到 5000 时仍开 int 矩阵可能浪费大量内存。"
  guidingQuestions:
    - "为什么稀疏图更适合邻接表？"
    - "无向边在邻接表中为什么出现两次？"
  prepPrompt: "请用切蛋糕法则比较矩阵和邻接表的空间、查边速度和遍历速度。"
externalRefs:
  - title: "OI Wiki：图的存储"
    url: "https://oi-wiki.org/graph/save/"
---

:::story
星港航线很少，但车站可能很多。阿尔法导师拿出两本账：一张 n×n 表格和每个站自己的邻站清单。
:::

## 一、先把最小例子算在纸上

5 个点只有 4 条边时，矩阵有 25 个格子，邻接表只保存 8 个有向记录。判断两点是否直接相连，矩阵是 O(1)；遍历一个点的邻居，邻接表只看真实边。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="两种账本"}
- 邻接矩阵适合 n 较小且要频繁判断直接连边。
- 邻接表适合 m 远小于 n² 的稀疏图。
- 无向边在两种结构里都要记录两个方向。
:::

## 三、跟着敲一敲

:::code-demo{title="建立无向邻接表并输出 1 号点的邻居数" ttsSummary="每条无向边分别加入两个顶点的邻接表，最后输出一号顶点的邻居数量。"}
```cpp
#include <iostream>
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
}
```
:::

:::parent-only
**家长陪伴提示**：用一张 4×4 表格和四张邻居卡片对比同样三条边。
:::

## 四、星图小结

> 本课解决图存哪里，不把存储和搜索混成一步。
