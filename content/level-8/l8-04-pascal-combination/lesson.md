---
id: "l8-04-pascal-combination"
level: 8
order: 4
type: "lesson"
title: "杨辉三角：C(n,k) 的递推"
subtitle: "每个数等于左肩与右肩之和"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K03-PASCAL"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "用边界和递推两层搭出组合数"
devcppSkills:
  - "填写组合数表"
parentGuide:
  summary: "本课把杨辉三角和组合数递推对应起来。"
  commonPitfalls:
    - "k 大于 n 时仍去取 c[n][k] 会越界，本题保证 0≤k≤n。"
    - "只用乘法公式却不做约分，中间结果会溢出。"
  guidingQuestions:
    - "C(5,0) 为什么是 1？"
    - "C(6,2) 由哪两个数相加？"
  prepPrompt: "请用搭积木金字塔写出杨辉三角前四行。"
externalRefs:
  - title: "洛谷 P2822 组合数问题"
    url: "https://www.luogu.com.cn/problem/P2822"
---

:::story
小球从钉板落下，每一格来自左上和右上。
:::

## 一、先把最小例子算在纸上

C(6,2)=C(5,1)+C(5,2)。逐行计算得到 15。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="杨辉三角两层"}
1. 每行两端是 1。
2. 中间格等于上一行相邻两格之和。
:::

## 三、跟着敲一敲

:::code-demo{title="组合数递推" ttsSummary="按行填写杨辉三角，两端为一，中间由上一行相加。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 0, k = 0;
    cin >> n >> k;
    long long c[35][35] = {};
    for (int i = 0; i <= n; i++) {
        c[i][0] = c[i][i] = 1;
        for (int j = 1; j < i; j++) c[i][j] = c[i - 1][j - 1] + c[i - 1][j];
    }
    cout << c[n][k] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用弹珠钉板或手画五行三角核对。
:::

## 四、星图小结

> 本课把杨辉三角和组合数递推对应起来。
