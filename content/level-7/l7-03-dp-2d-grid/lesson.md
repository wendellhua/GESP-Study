---
id: "l7-03-dp-2d-grid"
level: 7
order: 3
type: "lesson"
title: "二维路径 DP：只能向右或向下"
subtitle: "定义 dp[i][j] 为到达该格的路线数，障碍格保持为 0"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-2D"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把二维表拆成起点、到达方式和障碍三类"
devcppSkills:
  - "按行优先顺序填写二维 dp，并处理障碍"
parentGuide:
  summary: "本课把一维计数推进到二维棋盘，核心是每个格子只依赖上方和左方。"
  commonPitfalls:
    - "起点本身是障碍时必须输出 0，不能习惯性设成 1。"
    - "循环中先判断障碍，避免把已经清零的格子又加上邻居。"
  guidingQuestions:
    - "为什么只能向右、向下的格子不会形成环？"
    - "障碍格为什么保持 0，而不是减一？"
  prepPrompt: "请用搭积木金字塔讲清 dp 的含义、转移和 2×2 空棋盘答案 2。"
externalRefs:
  - title: "洛谷 P1002 过河卒"
    url: "https://www.luogu.com.cn/problem/P1002"
---

:::story
星仔要从棋盘左上角走到右下角，每次只能向右或向下。格子上的井号是陨石，不能踩。
:::

## 一、先把最小例子算在纸上

2 行 3 列全是空地时，需要 1 次向下和 2 次向右，路线数是 C(3,1)=3。中心有障碍的 3×3 棋盘只剩左右两条绕行路线，答案是 2。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="路径表三层"}
1. dp[i][j] 表示走到第 i 行第 j 列的路线数。
2. 空地等于上格加左格。
3. 障碍、越界和起点要单独处理。
:::

## 三、跟着敲一敲

:::code-demo{title="带障碍的网格路线计数" ttsSummary="起点路线数设为一，每个空地累加上方和左方，障碍格直接跳过。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    string g[35];
    for (int i = 0; i < n; i++) cin >> g[i];
    long long dp[35][35] = {};
    if (g[0][0] == '.') dp[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (g[i][j] == '#') continue;
            if (i > 0) dp[i][j] += dp[i - 1][j];
            if (j > 0) dp[i][j] += dp[i][j - 1];
        }
    }
    cout << dp[n - 1][m - 1] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：在纸上画 2×3 棋盘，让孩子把 3 条路线逐格填进表格。
:::

## 四、星图小结

> 本课把一维计数推进到二维棋盘，核心是每个格子只依赖上方和左方。
