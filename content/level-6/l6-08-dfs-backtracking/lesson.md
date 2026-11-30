---
id: "l6-08-dfs-backtracking"
level: 6
order: 8
type: "lesson"
title: "迷宫双雄（上）：深度优先搜索（DFS）与回溯剪枝"
subtitle: "用交互迷宫实验室亲眼看懂“一条路走到黑 + 退步撤销现场”的深搜与回溯魔法！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K03-DFS"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（DFS 回溯万能四步模板）"
  applyScene: "到达终点结算 → 枚举下一步选项 → 标记现场并递归深入 → 返回时撤销现场（回溯）！"
devcppSkills:
  - "默写迷宫连通性 DFS 与全排列/组合回溯标准框架，牢记 vis[] 标记防原地打转"
parentGuide:
  summary: "深度优先搜索（DFS）是信息学竞赛最全能的搜索神器！你可以把它比喻成‘进迷宫先抓一条岔路一头扎到底，遇到死胡同就倒退回上一个路口、擦掉刚才的脚印（回溯），再试下一条岔路’！记得让孩子玩一玩下面的迷宫互动实验室！"
  commonPitfalls:
    - "迷宫判断“能不能走到终点”（或染连通块）时，走过的格子标 `vis[r][c] = true` 后**不用撤销**（防止重复白走）；但求“所有可能路径总数”或“全排列”时，递归返回后**必须撤销标记 `vis[x] = false`（回溯）**！"
  guidingQuestions:
    - "在“统计迷宫从起点到终点一共有多少条不同简单路径”和“只判断能不能走到终点”两题中，哪一题需要在 DFS 返回时把 `vis[r][c]` 改回 `false`？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在用 DFS 输出 `1 ~ n` 的全排列时，递归调用返回后为什么一定要加上一句 `used[x] = false;`（恢复现场）？（结论→原因→举个排完 1,2,3 后回头排 1,3,2 时必须释放数字 2 和 3 的例子→再确认）"
externalRefs:
  - title: "OI Wiki：深度优先搜索（DFS）"
    url: "https://oi-wiki.org/search/dfs/"
  - title: "洛谷 P10376 [GESP202403 六级] 游戏"
    url: "https://www.luogu.com.cn/problem/P10376"
---

:::story
星仔和比特狗误入了森罗决策林的巨型树篱迷宫！手里只有一团毛线球的 **星仔** 决定：**“挑一条岔路一直走到底，撞墙就顺着毛线退回上个路口换另一条路！”**——这就是计算机科学最经典的搜索算法之一：**深度优先搜索（DFS，Depth-First Search）**！
:::

## 一、迷宫动画实验室：先看 DFS 如何“一条路扎到底”！

点击下方 **`GridSearchViz` 迷宫搜索实验室** 的「自动演示」或「单步前进」，盯着右侧 **栈 Stack** 的变化，观察 DFS 是怎样执着地一条路扎到死胡同再调头探索的：

:::viz{name="GridSearchViz" preset="dfs"}
:::

## 二、STAR 模型：DFS 递归回溯万能四步模板

:::thinking-card{model="STAR" title="STAR 模型：背熟 4 步，全排列/组合/迷宫路径全拿下！"}
```cpp
void dfs(当前状态) {
    if (到达终点 / 步数够了) {        // 1. S：终点结算返回
        记录或输出答案;
        return;
    }
    for (枚举所有可能的下一步选择) {  // 2. T：遍历所有合法分支
        if (不合法 或 已占用) continue; // 可提前剪枝！
        做选择 & 标记占用;             // 3. A：修改现场并递归深入
        dfs(下一步状态);
        撤销选择 & 取消占用;           // 4. R：回溯恢复现场！（统计所有方案/路径时必写！）
    }
}
```
- **核心底层结构**：DFS 的本质是借助 **系统递归调用栈（LIFO）**！
- **关键区别**：
  - 只查“能不能到终点” → 每个格子最多走 1 次，**不撤销 `vis`**（$O(nm)$ 极快）；
  - 求“全部排列 / 全部路径方案” → 走完一条路后要给别的路腾地方，**必须撤销 `vis`**！
:::

## 三、跟着敲一敲：经典回溯《输出 1~N 的全部排列》（15 分钟）

打开小熊猫 C++，新建 `l6_08_dfs_perm.cpp`，输入 `3`，亲眼看着程序按字典序整齐吐出 `1 2 3` 到 `3 2 1` 全部 6 种排列：

:::code-demo{title="DFS 回溯输出 1~n 全排列（l6_08_dfs_perm.cpp）" ttsSummary="请看屏幕上的代码，用 path 数组记录当前填好的排列，用 used 数组标记已选数字；递归到第 step 位时从小到大尝试每个未选数字，递归返回后立刻执行 used 置 false 恢复现场。"}
```cpp
#include <iostream>
using namespace std;

int n = 0;
int path[15];
bool used[15];

void dfs(int step) {
    if (step == n) {
        for (int i = 0; i < n; i++) cout << path[i] << (i + 1 < n ? " " : "\n");
        return;
    }
    for (int x = 1; x <= n; x++) {
        if (used[x]) continue;
        used[x] = true;      // 1. 标记现场
        path[step] = x;
        dfs(step + 1);       // 2. 递归深入下一格
        used[x] = false;     // 3. 关键回溯：恢复现场！
    }
}

int main() {
    cin >> n;
    dfs(0);
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺便给孩子渗透“剪枝”概念——如果在搜索中途已经发现“就算后面全选最大数也凑不够目标”或“当前花费已经超过历史最好答案”，直接提前 `return` 砍掉整棵无效子树，速度能快几百倍！
:::

## 四、星图小结与口诀

> **深搜一条路扎底，底层全靠递归栈；判连通不撤脚印，求全方案必回溯；无效分支早剪枝，迷宫排列全拿下！**

点击下方进入 **30 分钟闯关练习** 吧！
