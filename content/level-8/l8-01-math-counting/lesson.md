---
id: "l8-01-math-counting"
level: 8
order: 1
type: "math_bridge"
title: "数学加油站 M10：奶茶有多少种配法"
subtitle: "分类用加法，分步用乘法"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K01-COUNT"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "先判断是分类还是分步，再计算"
devcppSkills:
  - "在同一程序中分别计算和与积"
parentGuide:
  summary: "M10 用点奶茶区分加法原理和乘法原理。"
  commonPitfalls:
    - "看到两堆东西就一律相乘。"
    - "分步选择时把互斥分类重复相加。"
  guidingQuestions:
    - "两种杯型再搭配三种口味，为什么是 6 而不是 5？"
    - "从苹果或香蕉里只拿一种，为什么用加法？"
  prepPrompt: "请用搭积木金字塔讲分类和分步各一个奶茶例子。"
externalRefs:
  - title: "OI Wiki：组合数学"
    url: "https://oi-wiki.org/math/combinatorics/combination/"
---

:::story
星仔点奶茶：大杯或中杯是分类，先选杯型再选口味是分步。两种算法不能混用。
:::

## 一、先把最小例子算在纸上

2 种杯型加 3 种口味，如果二选一，是 5 种；如果各选一种，是 6 种。同一组数字会因问题措辞得到不同答案。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="加法和乘法两层"}
1. 分类完不成同一步，用加法。
2. 分步都要完成，用乘法。
3. 先写句子，再决定符号。
:::

## 三、跟着敲一敲

:::code-demo{title="同时输出加法原理与乘法原理的结果" ttsSummary="读入两个正整数，第一行输出和，第二行输出积。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long x = 0, y = 0;
    cin >> x >> y;
    cout << x + y << "\n" << x * y << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：真实摆出两种杯子和三种口味卡片，让孩子分别做二选一和各选一个。
:::

## 四、星图小结

> M10 用点奶茶区分加法原理和乘法原理。
