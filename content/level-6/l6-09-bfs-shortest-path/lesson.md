---
id: "l6-09-bfs-shortest-path"
level: 6
order: 9
type: "lesson"
title: "迷宫双雄（下）：广度优先搜索（BFS）与迷宫最短路"
subtitle: "往湖面扔一颗石子水波纹逐层扩散！用队列 BFS 保证第一次碰见终点必是最短步数！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K03-BFS"
  - "L6-K06-STACK-QUEUE"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（DFS vs BFS 全维度选型指南）"
  applyScene: "需要找“全部方案/连通块”用 DFS，需要找“最少步数/无权最短路”立刻请出 BFS！"
devcppSkills:
  - "默写基于 queue<State> 与 dist[][] 的 BFS 迷宫最短路模板，牢记“入队即标记”防重复入队！"
parentGuide:
  summary: "广度优先搜索（BFS）和深搜（DFS）并称搜索界双雄！BFS 借用队列（FIFO）像湖面水波纹一样：先把距离起点 1 步的格子全走完，再走距离 2 步的、3 步的……因此**第一次触碰到终点时，走出的步数 100% 保证是最短步数**！"
  commonPitfalls:
    - "BFS 头号大坑：**必须在元素“入队（push）的那一瞬间”立刻标记已访问（`dist[nr][nc] = dist[r][c] + 1`）**！如果等到出队才标记，同一个格子会被相邻邻居反复塞进队列，瞬间 TLE/MLE！"
  guidingQuestions:
    - "为什么在边权全为 1 的网格迷宫里，BFS 第一次遇到终点时得到的步数一定是最短的？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 BFS 迷宫最短路代码里，为什么必须在把邻居 `(nr, nc)` 塞进队列 `q.push(...)` 的同时立刻标记它已访问，而不能等到它出队再标记？（结论→原因→举个同层两个格子共享同一个邻居导致重复入队的例子→再确认）"
externalRefs:
  - title: "OI Wiki：广度优先搜索（BFS）"
    url: "https://oi-wiki.org/search/bfs/"
---

:::story
刚才 DFS 虽走出了迷宫，却可能兜了个大弯子！怎么一眼找出从入口 `S` 到出口 `E` **最少需要走几步**？**阿尔法导师** 往平静湖面扔进一颗石子：“看！水波纹是一圈一圈向外匀速扩散的——这就是用**队列**驱动的 **广度优先搜索（BFS，Breadth-First Search）**！”
:::

## 一、迷宫动画实验室：切换 BFS 亲眼看水波纹扩散！

点击下方 **`GridSearchViz`**（默认已切好 **BFS** 模式），再对比切回 DFS，亲眼见证 BFS 怎样一圈一圈扫出绝对最短路径：

:::viz{name="GridSearchViz" preset="bfs"}
:::

## 二、MECE 逻辑树：DFS vs BFS 怎么选？一表终结纠结！

:::thinking-card{model="MECE" title="MECE 逻辑树：搜索双雄核心对比与选型"}
| 对比项 | DFS（深度优先搜索） | BFS（广度优先搜索） |
| --- | --- | --- |
| **底层结构** | **栈（递归调用栈 LIFO）** | **队列（`std::queue` FIFO）** |
| **搜索形态** | 一条路扎到底，撞墙回溯 | 水波纹逐层扩散（先近后远） |
| **无权最短路** | ❌ 不保证首次到达最短 | **✅ 首次到达 100% 是全局最短步数！** |
| **最拿手题型** | 全排列/组合、所有路径方案、连通性、树上回溯 | **迷宫最少步数、按层遍历、最少变换次数** |
| **核心避坑** | 防爆栈 + 回溯记得撤标记 | **入队瞬间立刻标 `dist/vis`，绝不等出队才标！** |
:::

## 三、跟着敲一敲：BFS 迷宫最短步数标准模板（15 分钟）

打开小熊猫 C++，新建 `l6_09_bfs_maze.cpp`：用 `dist[r][c]` 既当“是否访问过（`-1` 未访问）”又当“到起点的最短步数”，一举两得！

:::code-demo{title="BFS 无权迷宫最短步数黄金模板（l6_09_bfs_maze.cpp）" ttsSummary="请看屏幕上的代码，用 dist 二维数组初始化为负 1 记录最短距离，把起点入队并置距离为 0；不断弹出队头向四个方向扩展，只要新格子未越界、非墙壁且未访问，就在入队瞬间立刻更新距离并入队。"}
```cpp
#include <iostream>
#include <queue>
#include <string>
#include <cstring>
using namespace std;

struct Pos { int r, c; };
const int MAXN = 105;
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

string g[MAXN];
int dist[MAXN][MAXN];

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    for (int i = 0; i < n; i++) cin >> g[i];

    memset(dist, -1, sizeof(dist));   // -1 表示尚未访问
    queue<Pos> q;
    if (g[0][0] == '.') {
        dist[0][0] = 0;               // 入队瞬间立刻标记！
        q.push({0, 0});
    }

    while (!q.empty()) {
        Pos cur = q.front(); q.pop();
        if (cur.r == n - 1 && cur.c == m - 1) break;
        for (int d = 0; d < 4; d++) {
            int nr = cur.r + dr[d], nc = cur.c + dc[d];
            if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[cur.r][cur.c] + 1;   // 入队即标记距离！
            q.push({nr, nc});
        }
    }

    cout << dist[n - 1][m - 1] << endl;   // 到不了时自动输出 -1！
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天这套 `memset(dist, -1, sizeof(dist))` + `queue<Pos>` 模板是整个信息学竞赛出镜率最高的代码之一（七级图论 BFS 和泛洪算法直接无缝复用！），建议让孩子独立默写一遍直到闭眼都能打对！
:::

## 四、星图小结与口诀

> **广搜水波逐层推，底层全靠队列队；无权迷宫求最短，首次碰终即最优；入队立刻标距离，切莫拖到出队悔！**

点击下方进入 **30 分钟闯关练习** 吧！
