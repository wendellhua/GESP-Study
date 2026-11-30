---
id: "l7-09-flood-fill"
level: 7
order: 9
type: "lesson"
title: "泛洪染色：数清岛屿"
subtitle: "从一个陆地格向四方向扩展，整座岛只计数一次"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K04-FLOOD-FILL"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把发现、染色和计数分成三层"
devcppSkills:
  - "用 DFS 或 BFS 把连通的 1 染掉"
parentGuide:
  summary: "泛洪就是油漆桶。本课先统一四方向连通，不引入对角线。"
  commonPitfalls:
    - "把对角线也算相连会把样例中的岛屿数算少。"
    - "染色后忘记改格子，下一轮会把同一座岛再数一次。"
  guidingQuestions:
    - "为什么计数发生在进入新岛屿之前，而不是每个陆地格都加一？"
    - "对角线相邻为什么在本题不算同一座岛？"
  prepPrompt: "请用搭积木金字塔讲扫描、发现和染色三层。"
externalRefs:
  - title: "洛谷 P1596 湖计数"
    url: "https://www.luogu.com.cn/problem/P1596"
---

:::story
卫星照片里上下左右相连的陆地属于同一座岛。星仔每发现一块还没染色的陆地，就倒出一桶新油漆。
:::

## 一、先把最小例子算在纸上

样例有左上 4 格、中间 1 格、右下 2 格，共 3 座岛。染色后把土地改成水，避免同一座岛被重复计数。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="油漆桶三层"}
1. 扫描每个格子。
2. 遇到未染色陆地就岛屿数加一。
3. 立即向四方向染完整座岛。
:::

## 三、跟着敲一敲

:::code-demo{title="四方向岛屿计数" ttsSummary="扫描到数字一就增加一座岛，并递归把相连陆地改成零。"}
```cpp
#include <iostream>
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
}
```
:::

:::parent-only
**家长陪伴提示**：在方格纸上涂三团分开的色块，让孩子只在第一次落笔时计数。
:::

## 四、星图小结

> 泛洪就是油漆桶。本课先统一四方向连通，不引入对角线。
