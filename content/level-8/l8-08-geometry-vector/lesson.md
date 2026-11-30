---
id: "l8-08-geometry-vector"
level: 8
order: 8
type: "lesson"
title: "叉积：判断左转还是右转"
subtitle: "用向量叉积的符号判断转向"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K05-GEOMETRY"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "把三点分成共线、左转和右转"
devcppSkills:
  - "计算整数叉积"
parentGuide:
  summary: "叉积同时承担转向和面积两个用途。"
  commonPitfalls:
    - "坐标顺序颠倒会把左转判成右转。"
    - "使用 double 比较符号会受误差影响，本题坐标是整数。"
  guidingQuestions:
    - "叉积为 0 表示什么？"
    - "为什么面积也会用到同一个叉积？"
  prepPrompt: "请用切蛋糕法则判断样例三点的转向。"
externalRefs:
  - title: "OI Wiki：叉积"
    url: "https://oi-wiki.org/geometry/basic/"
---

:::story
星仔沿着三条航线转弯，需要知道下一点在当前方向的左侧还是右侧。
:::

## 一、先把最小例子算在纸上

从 (0,0) 到 (1,0) 再看 (1,1)，叉积是 1，属于左转。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="转向三刀"}
- 正数：左转。
- 负数：右转。
- 零：共线。
:::

## 三、跟着敲一敲

:::code-demo{title="三点转向判断" ttsSummary="计算向量叉积，正数输出 LEFT，负数输出 RIGHT，零输出 COLLINEAR。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long ax, ay, bx, by, cx, cy;
    cin >> ax >> ay >> bx >> by >> cx >> cy;
    long long cross = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (cross > 0) cout << "LEFT\n";
    else if (cross < 0) cout << "RIGHT\n";
    else cout << "COLLINEAR\n";
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：在纸上画箭头，让孩子用手比划左侧。
:::

## 四、星图小结

> 叉积同时承担转向和面积两个用途。
