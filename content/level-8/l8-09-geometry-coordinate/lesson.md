---
id: "l8-09-geometry-coordinate"
level: 8
order: 9
type: "lesson"
title: "坐标三角形的整数面积"
subtitle: "叉积绝对值除以 2"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K05-GEOMETRY"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "先求向量，再求面积"
devcppSkills:
  - "用整数运算输出面积"
parentGuide:
  summary: "本课把转向用过的叉积变成面积。"
  commonPitfalls:
    - "忘记取绝对值会输出负数面积。"
    - "三个点共线时面积是 0，程序应正常输出。"
  guidingQuestions:
    - "为什么底乘高再除以 2 与叉积公式一致？"
    - "共线三点的面积应该是多少？"
  prepPrompt: "请用破案四步卡核对样例面积。"
externalRefs:
  - title: "OI Wiki：多边形面积"
    url: "https://oi-wiki.org/geometry/polygon/"
---

:::story
三颗钉子钉在坐标纸上，星仔不再数小方格，而是用叉积一次算完。
:::

## 一、先把最小例子算在纸上

(0,0)、(4,0)、(0,3) 的叉积绝对值是 12，面积是 6。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="面积四步"}
S：三个整数点。
T：三角形面积。
A：叉积绝对值除以 2。
R：底 4 高 3 的手算结果也是 6。
:::

## 三、跟着敲一敲

:::code-demo{title="整数面积" ttsSummary="计算叉积绝对值并除以二。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long ax, ay, bx, by, cx, cy;
    cin >> ax >> ay >> bx >> by >> cx >> cy;
    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (cross < 0) cross = -cross;
    cout << cross / 2 << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用 4×3 的直角三角形纸片核对结果 6。
:::

## 四、星图小结

> 本课把转向用过的叉积变成面积。
