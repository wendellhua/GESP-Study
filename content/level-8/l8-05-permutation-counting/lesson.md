---
id: "l8-05-permutation-counting"
level: 8
order: 5
type: "lesson"
title: "排列与组合：顺序是否重要"
subtitle: "排列看顺序，组合只看选择"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K02-PERM"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "先问调换顺序算不算新方案"
devcppSkills:
  - "计算 n 的阶乘"
parentGuide:
  summary: "本课用排队和选人区分 P 与 C。"
  commonPitfalls:
    - "把组合公式 C(n,k) 错算成 n!。"
    - "阶乘使用 int，10! 已经接近溢出边界。"
  guidingQuestions:
    - "三人排队为什么是 6 种？"
    - "从三人中选两人为什么只有 3 种？"
  prepPrompt: "请用切蛋糕法则各举一个排列和一个组合。"
externalRefs:
  - title: "OI Wiki：排列组合"
    url: "https://oi-wiki.org/math/combinatorics/combination/"
---

:::story
三位同学排成一队和选出三位同学参加活动，是两个问题。
:::

## 一、先把最小例子算在纸上

3 个人全排列有 6 种；从 3 人中选 2 人且不计顺序只有 3 种。4! = 24。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="顺序两刀"}
- 调换后算不同，用排列。
- 调换后算相同，用组合。
:::

## 三、跟着敲一敲

:::code-demo{title="计算 n 的阶乘" ttsSummary="从一乘到 n，使用 long long 防止溢出。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    long long answer = 1;
    for (int i = 1; i <= n; i++) answer *= i;
    cout << answer << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用三张姓名卡先排队，再无视顺序分组。
:::

## 四、星图小结

> 本课用排队和选人区分 P 与 C。
