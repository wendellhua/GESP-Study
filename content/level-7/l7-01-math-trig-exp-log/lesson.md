---
id: "l7-01-math-trig-exp-log"
level: 7
order: 1
type: "math_bridge"
title: "数学加油站 M08：摩天轮与指数爆炸（三角、指数与对数直觉）"
subtitle: "不用等高中！坐一次游乐园摩天轮、看一次细菌分裂，15 分钟看透 sin/cos、exp 与 log2/log10！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K01-MATH-LIB"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（弧度制与指对互逆三张核心直觉图）"
  applyScene: "摩天轮高度 = sin、水平距离 = cos；细菌暴增 = exp/pow、倒推分裂次数 = log2/log10！"
devcppSkills:
  - "记住角度转弧度公式 rad = deg * PI / 180.0，直观体验 <cmath> 中 sin/cos/exp/log2/log10 返回值"
parentGuide:
  summary: "欢迎驶入第七星域：星际航路网！七级开始接触初中/高中里的三个数学常客：三角函数（`sin/cos`）、指数函数（`exp`）和对数函数（`log2/log10`）。别怕！今天这节数学加油站完全不背枯燥公式，用‘摩天轮座舱高度’理解正弦余弦，用‘10 进制数有几位’理解 `log10`，帮六年级孩子零门槛跨越数学断层！"
  commonPitfalls:
    - "C++ `<cmath>` 里的 `sin(x)`、`cos(x)` 接收的**不是角度（如 `30`），而是弧度（Radian）**！直接写 `sin(30)` 算的是 30 弧度而不是 30 度，必须先乘 `acos(-1.0) / 180.0` 转成弧度！"
  guidingQuestions:
    - "十进制正整数 `1000` 有 `4` 位数字，而 `log10(1000)` 刚好等于 `3`！你能猜出用 `log10(n)` 一行公式怎么算出任意正整数 `n` 的十进制位数吗？（答案：`(int)floor(log10(n)) + 1`！）"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 C++ 里想求 30 度的正弦值（数学上是 `0.5`），为什么写 `sin(30)` 会得到奇怪的负数，而必须先转成弧度 `30 * acos(-1.0) / 180.0`？（结论→原因→举个 180° = π 弧度、30° = π/6 弧度的换算例子→再确认）"
---

:::story
星舰驶入第七星域「星际航路网」——这里是冲刺 **CSP-J 免初赛资格（七级 ≥ 80 分）** 的决胜星域！刚一降落，控制台亮起三盏神秘数学仪器：**摩天轮高度仪（`sin / cos`）**、**细菌分裂加速器（`exp`）** 和 **位数测量尺（`log2 / log10`）**！别急，**阿尔法导师** 用三个生活画面带你一秒看透它们！
:::

## 一、金字塔原理：三幅生活画秒懂三大高阶函数

:::thinking-card{model="PYRAMID" title="金字塔原理：小学生也能秒懂的三角、指数与对数"}
### 1. 摩天轮座舱 → 三角函数 `sin` 与 `cos`（C++ 用弧度！）
想象一个半径为 `1` 的摩天轮，你从最右边 `(1, 0)` 逆时针转过 $\theta$ 角度：
- **座舱离地心的垂直高度**就是 **`sin(rad)`**（0° 高 0，30° 高 0.5，90° 到达最高点 1！）；
- **座舱离地心的水平位置**就是 **`cos(rad)`**（0° 在最右 1，60° 在 0.5，90° 回到正中 0！）；
- **角度 → 弧度换算金钥匙**：半圈 $180^\circ = \pi$ 弧度，因此 **`rad = deg * PI / 180.0`**（精准圆周率 `const double PI = acos(-1.0);`）！

### 2. 细菌每分钟翻倍 vs 倒查分裂了几分钟 → 指数与对数互为“撤销键”
- **指数（`pow(2, k)` / `exp(x)`）**：$2^k$ 表示翻倍 $k$ 次变多大；`exp(x)` 特指自然底数 $e \approx 2.718281828$ 的 $x$ 次方 $e^x$！
- **对数（`log` / `log2` / `log10`）**：就是指数的**逆运算**！
  - `log2(8) = 3`（因为 $2^3 = 8$）→ 求二叉树的高度、二分次数！
  - `log10(1000) = 3`（因为 $10^3 = 1000$）→ 正整数 $n$ 的十进制位数 = **`(int)log10(n) + 1`**！
  - `log(x)`（没有数字后缀！）→ **自然对数 $\ln(x)$**（以 $e$ 为底，和 `exp(x)` 刚好互相抵消：`log(exp(x)) == x`）！
:::

## 二、跟着敲一敲：三台数学仪器的 C++ 实测实验（15 分钟）

打开小熊猫 C++，新建 `l7_01_math_bridge.cpp`，亲自验证弧度换算、`exp/log` 互逆与 `log10` 秒算位数：

:::code-demo{title="摩天轮与指数对数实验台（l7_01_math_bridge.cpp）" ttsSummary="请看屏幕上的代码，引入 cmath 头文件，用 acos 负一得到高精度圆周率 PI，把角度 30 度转为弧度后计算正弦值为 0.5，并演示 log2 求二分步数、log10 算十进制位数以及 log 与 exp 互为逆运算。"}
```cpp
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    const double PI = acos(-1.0);
    double deg = 30.0;
    double rad = deg * PI / 180.0;

    cout << fixed << setprecision(4);
    cout << "sin(30°) = " << sin(rad) << ", cos(60°) = " << cos(60.0 * PI / 180.0) << endl;
    cout << "exp(1) ≈ e = " << exp(1.0) << ", log(exp(5)) = " << log(exp(5.0)) << endl;
    cout << "log2(1024) = " << log2(1024.0) << ", log10(100000) = " << log10(100000.0) << endl;

    long long n = 202607;
    int digits = (int)floor(log10((double)n)) + 1;
    cout << n << " 的十进制位数 = " << digits << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天最值钱的一句防坑口诀是 **“C++ 里 `log(x)` 不是常用对数 $\log_{10}$，而是自然对数 $\ln x$；要算常用对数必须写 `log10(x)`！”**，GESP 七级选择题几乎年年拿这一点设陷阱！
:::

## 三、星图小结与口诀

> **摩天轮高正弦 sin，水平余弦就是 cos；角度先乘 π 除 180，切莫裸传度进函；无底 log 是自然 ln，十底 log10 算位数！**

点击下方进入 **30 分钟闯关练习** 吧！
