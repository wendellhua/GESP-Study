---
id: "l7-10-multi-source-flood"
level: 7
order: 10
type: "lesson"
title: "多源 BFS：最近的火焰"
subtitle: "所有火源以距离 0 同时入队"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K04-FLOOD-FILL"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "区分单源、多源和障碍三类起点"
devcppSkills:
  - "把多个源点一起放进队列"
parentGuide:
  summary: "多源 BFS 是泛洪的升级：多个油漆桶同时倒。"
  commonPitfalls:
    - "先从第一处火焰搜完再搜下一处，无法表达同时蔓延。"
    - "障碍格若被赋值，最大值会被错误地拉高。"
  guidingQuestions:
    - "多源 BFS 为什么所有源点的初始距离都是 0？"
    - "两个火源相向蔓延时，相遇点应保留哪一个距离？"
  prepPrompt: "请用切蛋糕法则区分火源、空地和障碍，并说明谁先入队。"
externalRefs:
  - title: "OI Wiki：BFS"
    url: "https://oi-wiki.org/search/bfs/"
---

:::story
星港有多处火焰同时蔓延，每分钟向四方向走一格。星仔要知道最晚被蔓延到的空地需要几分钟。
:::

## 一、先把最小例子算在纸上

两处火焰分别在左上和右下。多源 BFS 让它们同时出发，最远空地距离是 3。若从其中一个火源单独搜索，会把另一侧的距离算大。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="火源三类格子"}
- F 是距离 0 的源点。
- 点号是可蔓延空地。
- 井号是障碍，不入队。
:::

## 三、跟着敲一敲

:::code-demo{title="多源 BFS 最大蔓延时间" ttsSummary="所有火焰先以距离零入队，再同步向四个方向蔓延，最后取最大距离。"}
```cpp
#include <algorithm>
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
}
```
:::

:::parent-only
**家长陪伴提示**：用两滴墨水同时滴在纸上，观察相遇位置离两滴都更近。
:::

## 四、星图小结

> 多源 BFS 是泛洪的升级：多个油漆桶同时倒。
