---
id: "l7-01-math-functions"
level: 7
order: 1
type: "math_bridge"
title: "数学加油站 M08：摩天轮与指数爆炸"
subtitle: "用座舱高度理解 sin/cos，用细菌分裂理解 exp 与 log 互逆"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K01-MATH-LIB"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把单位换算、函数选择和误差判断分成三层"
devcppSkills:
  - "调用 acos、sin，并用 fixed 与 setprecision 控制输出"
parentGuide:
  summary: "本课把七级数学库函数落到摩天轮和细菌分裂两个生活模型，重点是弧度与浮点误差。"
  commonPitfalls:
    - "cmath 的 sin 与 cos 接收弧度，直接传入 30 会得到错误高度。"
    - "浮点结果不要用双等号比较，应使用绝对误差。"
  guidingQuestions:
    - "为什么 180 度对应的弧度正好是 π？"
    - "log2(8) 为什么等于 3，而不是 8 除以 2？"
  prepPrompt: "请用小小讲师四句话说明：先转弧度、再调用 sin、用 30 度得到 0.5 的例子、最后提醒误差比较。"
externalRefs:
  - title: "洛谷 P1720 月落乌啼算钱（递推与精度对照）"
    url: "https://www.luogu.com.cn/problem/P1720"
---

:::story
星仔坐上星际摩天轮。座舱高度随角度变化，不是匀速加减。阿尔法导师说：角度要先换成弧度，sin 和 cos 才是摩天轮的高度与水平投影；细菌每轮翻倍，则 exp 与 log 正好互为逆运算。
:::

## 一、先把最小例子算在纸上

30 度等于 π/6 弧度，sin(30°) = 0.5。log2(8) = 3，因为 2^3 = 8。比较两个 double 时不写 `==`，而写绝对误差小于 1e-6。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="数学库三层：单位、函数、误差"}
1. 角度先乘 π/180 变成弧度。
2. sin/cos 管周期，exp 管增长，log2/log10 管“需要几次缩放”。
3. 输出保留 6 位，判断相等使用误差。
:::

## 三、跟着敲一敲

:::code-demo{title="角度转弧度并计算 sin" ttsSummary="先把角度乘以圆周率再除以 180，然后调用 sin，最后按六位小数输出。"}
```cpp
#include <cmath>
#include <iomanip>
#include <iostream>
using namespace std;

int main() {
    double degree = 0.0;
    cin >> degree;
    const double pi = acos(-1.0);
    double radian = degree * pi / 180.0;
    cout << fixed << setprecision(6) << sin(radian) << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子先用计算器核对 sin(30°) 是否接近 0.500000，再解释为什么不能写 sin(30)。
:::

## 四、星图小结

> 本课把七级数学库函数落到摩天轮和细菌分裂两个生活模型，重点是弧度与浮点误差。
