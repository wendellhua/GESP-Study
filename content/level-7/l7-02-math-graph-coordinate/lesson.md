---
id: "l7-02-math-graph-coordinate"
level: 7
order: 2
type: "math_bridge"
title: "数学加油站 M09：地铁线路图抽象法"
subtitle: "把车站变成点、轨道变成边，数出每个换乘站的度"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K03-GRAPH-BASIC"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "把一张网络图不重不漏地拆成点、边、方向和度数"
devcppSkills:
  - "用度数数组记录无向边的两个端点"
parentGuide:
  summary: "本课只建立图的语言：顶点、边、度和方向，不急着写搜索。"
  commonPitfalls:
    - "无向边只给一个端点加度，会把所有换乘站的度数算少一半。"
    - "顶点编号从 1 开始时，数组下标 0 不能当成车站。"
  guidingQuestions:
    - "一条无向边为什么要让两个端点的度都增加？"
    - "如果 3 号站没有任何轨道，它的度应该输出什么？"
  prepPrompt: "请用切蛋糕法则把一张地铁图分成点、无向边、有向边和孤立点四类，并各举一个度数例子。"
externalRefs:
  - title: "OI Wiki：图论基础"
    url: "https://oi-wiki.org/graph/concept/"
---

:::story
星港地铁图上有很多站名和曲线。阿尔法导师把站换成圆点、把轨道换成线段。孩子先不看站名，只回答：有几个点、几条边、每个点连着几条线。
:::

## 一、先把最小例子算在纸上

4 个站、3 条双向轨道 1-2、2-3、3-4，是一条链。总边数为 3，度数依次是 1、2、2、1。无向边要在两个端点各记一次。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="地铁图四问：点、边、方向、度"}
- 点：车站。
- 无向边：双向都能走，两个端点度数都加一。
- 有向边：只给终点方向加一条出边。
- 连通：沿轨道能否走到。
:::

## 三、跟着敲一敲

:::code-demo{title="统计无向图每个顶点的度" ttsSummary="每读入一条无向边，就把两个端点的度数各加一，最后逐个输出。"}
```cpp
#include <iostream>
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
    for (int i = 1; i <= n; i++) cout << degree[i] << (i == n ? '\n' : ' ');
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用家里的四张卡片和三根绳子摆一条链，让孩子亲手数度数。
:::

## 四、星图小结

> 本课只建立图的语言：顶点、边、度和方向，不急着写搜索。
