---
id: "l5-11-linked-list-double-circle"
level: 5
order: 11
type: "lesson"
title: "可拆装的寻宝车厢（下）：双链表、循环链表与约瑟夫问题"
subtitle: "对比单/双/循环三种链表特点，学会竞赛最快的静态数组模拟循环链表秒杀约瑟夫环！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K04-LIST"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（三大链表家族全景对照）"
  applyScene: "清晰辨析单链表、双链表、循环链表的结构差异、指针数与各自最拿手的场景"
devcppSkills:
  - "掌握双向链表删除节点四句改指针，以及竞赛超简洁静态数组模拟循环链表"
parentGuide:
  summary: "CCF 五级考纲明确要求理解单链表、双链表、循环链表的区别与基本操作！本课不仅把双链表的前驱/后继指针操作讲透，还额外传授竞赛大神最爱的‘静态数组模拟链表’绝技（写起来比 new/delete 短一半、零内存泄漏！）。"
  commonPitfalls:
    - "双向链表节点 `p` 在中间删除自己时，不用从头找前驱！只需两句核心代码：`p->prev->next = p->next; p->next->prev = p->prev;`！"
    - "循环链表的尾节点 `tail->next` 不再指向 `nullptr`，而是指回头节点 `head`，遍历时判断结束条件必须是 `p != head`（不能判 `p != nullptr`，否则死循环！）。"
  guidingQuestions:
    - "为什么双链表每个节点多花了一个 prev 指针，却能在只知道节点 p 地址的情况下 O(1) 删掉 p 自己？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：单链表、双链表和循环链表三者最大的结构区别是什么？各自适合什么场景？（结论→原因→举个浏览器前进后退和约瑟夫报数圈例子→再确认）"
externalRefs:
  - title: "OI Wiki：双链表与循环链表"
    url: "https://oi-wiki.org/ds/linked-list/"
---

:::story
单链表火车只能一直往前开，想倒车找上一节车厢就得重头走！今天 **阿尔法导师** 给每节车厢前后都装上挂钩变成 **双链表**，再把首尾连成一个圆环变成 **循环链表**，一口气破解著名的 **约瑟夫报数环**！
:::

## 一、MECE 逻辑树：单链表 vs 双链表 vs 循环链表

:::thinking-card{model="MECE" title="MECE 逻辑树：三大链表家族核心区别（五级客观题必考！）"}
| 链表类型 | 节点指针域 | 尾节点指向 | 核心优势 | 经典场景 |
| --- | :---: | :---: | --- | --- |
| **单链表** | `next`（1 个） | `nullptr` | 最省内存 | 顺序扫描、头尾插入 |
| **双链表** | `prev` + `next`（2 个） | 尾 `next=nullptr`<br>头 `prev=nullptr` | **可前后双向遍历**；已知节点 `p` 可 **$O(1)$ 删除 `p` 自身**！ | 浏览器前进/后退、音乐上下曲 |
| **循环链表** | `next`（或双指针） | **指向头节点 `head`** | 绕圈永不撞墙，任意节点出发都能走遍全环 | **约瑟夫报数圈**、轮询调度 |
:::

### 双链表删除中间节点 `p` 的 2 行核心口诀
```cpp
p->prev->next = p->next;   // 让前驱的右手牵住后继
p->next->prev = p->prev;   // 让后继的左手牵住前驱
delete p;
```

## 二、跟着敲一敲：循环链表秒杀《约瑟夫报数环》（15 分钟）

$n$ 个人编号 `1..n` 围成一圈，从 `1` 号开始报数，每报到第 $m$ 个人就出列离开，下一个人重新从 1 报数，依次输出出列顺序！
用竞赛最简洁的**静态数组模拟循环链表**（`nxt[i]` 存 `i` 号人的下一个人是谁，`nxt[n] = 1` 首尾相连成环！）：

:::code-demo{title="静态数组模拟循环链表解约瑟夫问题（l5_11_josephus.cpp）" ttsSummary="请看屏幕上的代码，用 nxt 数组模拟循环链表让 1 到 n 首尾相连成环，每次向前走 m 减 1 步定位前驱节点，将目标人踢出环并输出其编号，直到全部出列。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 1005;
int nxt[MAXN];   // nxt[i] 表示 i 号的下一位是谁（静态循环链表！）

int main() {
    int n = 0, m = 0;
    cin >> n >> m;

    // 1. 建循环链表：1 -> 2 -> ... -> n -> 1
    for (int i = 1; i < n; i++) nxt[i] = i + 1;
    nxt[n] = 1;

    int prev = n;   // 从 1 号的前驱 n 号起步，方便直接删 nxt[prev]！
    for (int step = 0; step < n; step++) {
        // 向前数 m - 1 步，此时 nxt[prev] 正是报到 m 的出列者！
        for (int k = 1; k < m; k++) prev = nxt[prev];
        int out = nxt[prev];
        if (step > 0) cout << " ";
        cout << out;
        nxt[prev] = nxt[out];   // O(1) 从循环链表里踢出 out！
    }
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：请夸夸这套“静态数组模拟链表（`nxt[i]`）”——在 GESP 和 CSP 考场上，它既完美体现了循环链表的全部核心操作（`nxt[prev] = nxt[out]`），又不用操心指针崩溃和 `delete` 内存泄漏，速度还极快！当然，指针版的 `p->prev->next = p->next` 依然要会读，因为选择题经常直接考指针代码！
:::

## 三、星图小结与口诀

> **单链向前省内存，双链前后能倒车；删己只需改双钩，循环尾指头成圈；考场模拟约瑟夫，静态 `nxt` 最稳当！**

点击下方进入 **30 分钟闯关练习** 吧！
