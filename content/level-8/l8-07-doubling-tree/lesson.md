---
id: "l8-07-doubling-tree"
level: 8
order: 7
type: "lesson"
title: "倍增法（下）：第 k 个祖先"
subtitle: "预处理 2 的幂次祖先，按二进制跳跃"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K04-DOUBLING"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "把 k 拆成二进制位再向上跳"
devcppSkills:
  - "填写 up 表并回答一次查询"
parentGuide:
  summary: "本课给出真正的倍增表，并用一条家族链手算。"
  commonPitfalls:
    - "循环 k 次父指针是 O(k)，不是倍增。"
    - "up[j] 使用尚未计算的 up[j]，递推层数写反。"
  guidingQuestions:
    - "为什么 up[1][5] 表示第 2 个祖先？"
    - "k 的二进制怎样决定跳哪些表项？"
  prepPrompt: "请用四句话讲 5 跳到 2 的过程。"
externalRefs:
  - title: "OI Wiki：倍增"
    url: "https://oi-wiki.org/basic/binary-lifting/"
---

:::story
家族链 1 到 5 中，每个孩子的父亲是编号减一。星仔要找 5 的第 3 个祖先。
:::

## 一、先把最小例子算在纸上

5 的第 1 个祖先是 4，第 2 个是 3，第 3 个是 2。k=3=2+1，先跳 1 步到 4，再跳 2 步到 2。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="祖先四句话"}
结论：第 k 祖可以用二进制跳。
原因：2^j 祖先等于 2^(j-1) 祖先的 2^(j-1) 祖先。
例子：5 跳 3 步到 2。
确认：0 号表示跳过根后没有祖先。
:::

## 三、跟着敲一敲

:::code-demo{title="链上倍增求祖先" ttsSummary="先预处理每个二的幂次祖先，再按 k 的二进制位向上跳。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 0, x = 0, k = 0;
    cin >> n >> x >> k;
    int up[20][1005] = {};
    for (int i = 1; i <= n; i++) up[0][i] = i - 1;
    for (int j = 1; j < 20; j++) for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int j = 0; j < 20; j++) if ((k >> j) & 1) x = up[j][x];
    cout << x << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用五张卡片叠成父子链，让孩子跳 1 步和 2 步。
:::

## 四、星图小结

> 本课给出真正的倍增表，并用一条家族链手算。
