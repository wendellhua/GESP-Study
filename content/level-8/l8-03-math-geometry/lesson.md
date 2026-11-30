---
id: "l8-03-math-geometry"
level: 8
order: 3
type: "math_bridge"
title: "数学加油站 M12：高斯的神速求和"
subtitle: "等差数列首尾配对，等比数列用闭合公式"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K08-OPTIMIZATION"
  - "L8-K01-COUNT"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "先判断数列种类，再决定是否写循环"
devcppSkills:
  - "用公式计算 1 到 n 与 2 的幂次和"
parentGuide:
  summary: "M12 用高斯配对说明算法优化常常来自数学公式。"
  commonPitfalls:
    - "先写 n/2 再乘 n+1，奇数 n 会丢精度。"
    - "1LL<<n 在 n 过大时溢出，本题限制 n 不超过 30。"
  guidingQuestions:
    - "为什么 1 到 100 的配对和都是 101？"
    - "等比和 1+2+4 为什么等于 8 减 1？"
  prepPrompt: "请用小小讲师四句话讲 1 到 5 的两种求和。"
externalRefs:
  - title: "OI Wiki：数列"
    url: "https://oi-wiki.org/math/poly/lagrange/"
---

:::story
老师要求把 1 加到 1 亿。星仔准备写循环，高斯却把首尾配成许多个相同的和。
:::

## 一、先把最小例子算在纸上

1 到 100 是 100×101/2=5050。1+2+4+8+16 共 5 项，等于 2^5-1=31。循环能算，但 n 很大时公式才稳。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="公式四句话"}
结论：能用闭合公式就不要逐项循环。
原因：循环次数随 n 增长。
例子：1 到 5 是 15，五个 2 的幂之和是 31。
确认：除法前先乘，并使用 long long。
:::

## 三、跟着敲一敲

:::code-demo{title="等差和与等比和" ttsSummary="第一行输出一到 n 的和，第二行输出 n 个二的幂之和。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long n = 0;
    cin >> n;
    cout << n * (n + 1) / 2 << "\n" << (1LL << n) - 1 << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子把 1 到 5 写成 1+5、2+4 和单独的 3。
:::

## 四、星图小结

> M12 用高斯配对说明算法优化常常来自数学公式。
