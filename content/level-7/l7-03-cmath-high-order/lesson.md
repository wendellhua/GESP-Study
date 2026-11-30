---
id: "l7-03-cmath-high-order"
level: 7
order: 3
type: "lesson"
title: "高阶数学武器库：`<cmath>` 三角/对数/指数与浮点避坑"
subtitle: "系统收齐 CCF 七级必考 `<cmath>` 函数清单，拆解浮点比较 `eps` 与定义域 `NaN` 两大暗雷！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K01-MATH-LIB"
thinkingTool:
  model: "PREP"
  kidName: "PREP 表达法（讲清为什么浮点相等必须用 `fabs(a - b) < 1e-9`！）"
  applyScene: "解释二进制浮点误差为什么会导致 `sin(PI)` 不严格等于 `0.0`，用 `eps` 容差判断彻底排雷！"
devcppSkills:
  - "全面掌握 sin/cos/tan/asin/acos/atan2、exp/log/log2/log10、ceil/floor/round 及浮点 eps 比较"
parentGuide:
  summary: "本课将 CCF 七级第一大知识块「高阶数学库函数」一次讲透！重点攻克考场三大失分陷阱：① 三角函数弧度制；② `log` / `log2` / `log10` 区分及定义域 `x > 0`（传入负数或 0 会返回 `NaN` / `-inf`！）；③ 浮点数永远别写 `==`，要用 `fabs(a - b) < 1e-9`！"
  commonPitfalls:
    - "在计算 `acos(val)` 时，由于浮点计算误差，`val` 有可能变成 `1.0000000000000002`（略微超过定义域 `[-1, 1]`），一调用 `acos(val)` 就会爆出 `nan`！高阶选手都会先用 `min(1.0, max(-1.0, val))` 夹逼限幅！"
  guidingQuestions:
    - "为什么计算机里 `(int)log2(8)` 偶尔在极端浮点环境下有变成 `2` 的风险，而我们常加一个微小修正量 `1e-9` 或用整数位运算来做整数幂判断？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 C++ 中判断两个 `double` 类型的三角函数计算结果 `a` 和 `b` 是否相等时，为什么不要直接写 `if (a == b)`，而应该写 `if (fabs(a - b) < 1e-9)`？（结论→原因→举个 `0.1 + 0.2 != 0.3` 或 `sin(PI) ≈ 1.22e-16` 的例子→再确认）"
externalRefs:
  - title: "cppreference：C++ <cmath> 数学函数库"
    url: "https://en.cppreference.com/w/cpp/header/cmath"
---

:::story
星舰激光雷达刚刚发来一条奇怪警报：`sin(PI)` 的计算结果竟然是 `1.22465e-16`，而不是精确的 `0`！这直接导致程序里的 `if (sin(PI) == 0)` 判定失败！**阿尔法导师** 笑着拍拍控制台：“欢迎来到真实的浮点数学世界——今天咱们把 `<cmath>` 高阶武器库与防雷护盾一次配齐！”
:::

## 一、CCF 七级 `<cmath>` 高阶函数速查表

| 分类 | 函数 | 数学含义 | 定义域与避坑红灯 |
| --- | --- | --- | --- |
| **三角函数** | `sin(r)`, `cos(r)`, `tan(r)` | $\sin r, \cos r, \tan r$ | **参数必须是弧度！** `rad = deg * PI / 180.0` |
| **反三角** | `asin(x)`, `acos(x)`, `atan2(y, x)` | 反正弦/余弦/象限角 | `asin/acos` 需 $x \in [-1, 1]$；**`acos(-1.0)` = 精准 $\pi$**！ |
| **指数函数** | `exp(x)`, `pow(a, b)` | $e^x$ 与 $a^b$ | `pow` 返回 `double`，整数大幂千万别用 `pow`（会掉精度！） |
| **对数函数** | `log(x)`, `log2(x)`, `log10(x)` | $\ln x, \log_2 x, \log_{10} x$ | **必须 $x > 0$！** `x <= 0` 会得 `-inf` 或 `NaN` |
| **取整函数** | `floor(x)`, `ceil(x)`, `round(x)` | 向下/向上/四舍五入 | 注意负数：`floor(-2.3) = -3.0`，`ceil(-2.3) = -2.0` |

## 二、PREP 表达法：浮点世界的“容差护盾 `eps`”

:::thinking-card{model="PREP" title="PREP 表达法：为什么浮点永远不写 `==`？"}
- **P（结论）**：在 C++ 中比较两个浮点数 `a`、`b` 是否相等，必须用 **`fabs(a - b) < eps`**（通常 `const double EPS = 1e-9;`）。
- **R（原因）**：`double` 用 64 位二进制存小数（约 15–17 位有效数字），像 $\pi$、$0.1$、$\sin(30^\circ)$ 在二进制下都是无限循环小数，截断后必然残留极微小的舍入误差。
- **E（例子）**：C++ 中 `0.1 + 0.2 == 0.3` 实际为 `false`（相差约 `5.5e-17`）；`sin(acos(-1.0))` 实际约 `1.22e-16` 而不是 `0`。
- **P（再确认）**：记住 `fabs(a - b) < 1e-9` 判相等、`a < b - 1e-9` 判严格小于，就能躲开 99% 的浮点 WA！
:::

## 三、跟着敲一敲：星舰激光测距与换底公式计算器（15 分钟）

当题目让你算以任意正数 $a$（$a \ne 1$）为底的对数 $\log_a b$ 时，C++ 没有现成函数，但利用数学**换底公式**一行搞定：**$\log_a b = \frac{\log(b)}{\log(a)}$**！打开小熊猫 C++，新建 `l7_03_cmath_lab.cpp`：

:::code-demo{title="三角余弦定理测距与换底公式（l7_03_cmath_lab.cpp）" ttsSummary="请看屏幕上的代码，先利用余弦定理结合角度转弧度和 cos 函数算出星舰三角形的第三边长，再演示利用换底公式 log(b) 除以 log(a) 求任意底数的对数，并用 fabs 与 EPS 安全判断浮点相等。"}
```cpp
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

const double PI = acos(-1.0);
const double EPS = 1e-9;

int main() {
    // 1. 已知三角形两边 a, b 及夹角 deg 度，由余弦定理求第三边 c
    double a = 0, b = 0, deg = 0;
    cin >> a >> b >> deg;
    double rad = deg * PI / 180.0;
    double c = sqrt(a * a + b * b - 2.0 * a * b * cos(rad));
    cout << fixed << setprecision(4) << c << endl;

    // 2. 验证换底公式：log_3(81) 应该等于 4
    double val = log(81.0) / log(3.0);
    if (fabs(val - 4.0) < EPS) {
        cout << "log_3(81) == 4 验证成功！" << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子记牢两条极高频的 `<cmath>` 绝招：① `const double PI = acos(-1.0);` 再也不用背 3.1415926535 怕抄错位；② 任意底数对数 $\log_a b = \frac{\log(b)}{\log(a)}$！
:::

## 四、星图小结与口诀

> **圆周精确 acos 负一，任意换底 log 除 log；定义域里正对数，浮点判等 eps 护；整数大幂莫用 pow，精度安全稳拿分！**

点击下方进入 **30 分钟闯关练习** 吧！
