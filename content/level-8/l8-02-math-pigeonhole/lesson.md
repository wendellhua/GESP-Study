---
id: "l8-02-math-pigeonhole"
level: 8
order: 2
type: "math_bridge"
title: "数学加油站 M11：天平方程与三角形面积"
subtitle: "用消元解二元一次方程，用叉积计算面积"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K05-GEOMETRY"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "先列方程，再谈图形面积"
devcppSkills:
  - "用整数消元求解并计算叉积面积"
parentGuide:
  summary: "M11 把天平消元和坐标面积放在同一认知桥梁里。"
  commonPitfalls:
    - "两边同时消去时减错符号。"
    - "面积直接输出叉积，忘记除以 2。"
  guidingQuestions:
    - "为什么把两个方程相减能消掉 y？"
    - "叉积为负时面积为什么取绝对值？"
  prepPrompt: "请用破案四步卡把样例方程代回检查。"
externalRefs:
  - title: "OI Wiki：计算几何基础"
    url: "https://oi-wiki.org/geometry/basic/"
---

:::story
星仔用天平列出两枚砝码的方程，又用坐标纸把三根钉子围成三角形。
:::

## 一、先把最小例子算在纸上

2x+y=8 与 x+y=5 相减得 x=3，代回得 y=2。点 (0,0)、(4,0)、(0,3) 的叉积绝对值为 12，面积是 6。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="方程与面积四步"}
S：两个一次方程或三个点。
T：求出未知数或面积。
A：消元，或计算叉积绝对值再除以 2。
R：把解代回原方程检查。
:::

## 三、跟着敲一敲

:::code-demo{title="整数二元一次方程" ttsSummary="用系数行列式求出 x 和 y，题目保证有唯一整数解。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long a1 = 0, b1 = 0, c1 = 0, a2 = 0, b2 = 0, c2 = 0;
    cin >> a1 >> b1 >> c1 >> a2 >> b2 >> c2;
    long long det = a1 * b2 - a2 * b1;
    long long x = (c1 * b2 - c2 * b1) / det;
    long long y = (a1 * c2 - a2 * c1) / det;
    cout << x << " " << y << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用硬币天平演示 3 与 2 满足两行方程。
:::

## 四、星图小结

> M11 把天平消元和坐标面积放在同一认知桥梁里。
