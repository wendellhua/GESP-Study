---
id: "l7-14-graph-hash-combo"
level: 7
order: 14
type: "lesson"
title: "共同好友：邻接表加上哈希集合"
subtitle: "遍历一人的朋友，在另一人的集合里 O(1) 询问"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K03-GRAPH-TRAV"
  - "L7-K05-HASH-APP"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "先定图，再定查询，最后选择集合"
devcppSkills:
  - "用 unordered_set 保存无向好友关系"
parentGuide:
  summary: "本课把图和哈希合成一个可讲清的社交问题。"
  commonPitfalls:
    - "用 vector 线性查找每个朋友会把复杂度乘上好友数。"
    - "无向边只插入一次，会漏掉另一侧的共同好友。"
  guidingQuestions:
    - "为什么共同好友要查邻居的邻居，而不是直接比较两人编号？"
    - "哈希集合在这里替代了什么慢操作？"
  prepPrompt: "请用破案四步卡讲样例中 3 为什么被计入。"
externalRefs:
  - title: "OI Wiki：图的存储"
    url: "https://oi-wiki.org/graph/save/"
---

:::story
星仔要知道两名同学有多少位共同好友。邻接表负责关系，哈希集合负责快速询问。
:::

## 一、先把最小例子算在纸上

1 的朋友是 2 和 3，2 的朋友是 1 和 3。查询 1 与 2 的共同好友只有 3，答案是 1。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="共同好友四步"}
S：无向好友图。
T：查询两人的共同邻居数。
A：遍历较小的好友表，在另一表中 count。
R：本人不把自己算成共同好友。
:::

## 三、跟着敲一敲

:::code-demo{title="共同好友计数" ttsSummary="用哈希集合保存每个点的邻居，遍历第一个点的邻居并询问第二个集合。"}
```cpp
#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    int n = 0, m = 0;
    cin >> n >> m;
    vector<unordered_set<int> > g(n + 1);
    for (int i = 0; i < m; i++) {
        int u = 0, v = 0;
        cin >> u >> v;
        g[u].insert(v);
        g[v].insert(u);
    }
    int x = 0, y = 0;
    cin >> x >> y;
    int common = 0;
    for (int person : g[x]) if (g[y].count(person)) common++;
    cout << common << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：画三个点和两条边，让孩子用手指同时指向两边的朋友名单。
:::

## 四、星图小结

> 本课把图和哈希合成一个可讲清的社交问题。
