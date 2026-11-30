---
id: "l4-02-function-basics"
level: 4
order: 2
type: "lesson"
title: "积木工坊开张：函数的声明、定义、调用与形参实参"
subtitle: "正式揭晓「金字塔原理」！把长代码拆成各司其职的模块化小函数"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K04-FUNC-BASIC"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理 · 自顶向下模块化）"
  applyScene: "让 main() 当塔尖总指挥，把‘判素数’‘反转数字’等重复动作封装成塔身自定义函数！"
devcppSkills:
  - "掌握有返回值函数与 void 无返回值函数的声明、定义与调用（不含匿名函数）"
  - "清晰区分形式参数（形参）与实际参数（实参）"
parentGuide:
  summary: "本课是第四星域的灵魂入口！以前所有代码全挤在 main() 里，动辄五六十行又乱又难查错。今天让孩子学会‘造自己的函数积木’，并正式揭晓一直使用的「搭积木金字塔」背后的世界级思维方法——金字塔原理！"
  commonPitfalls:
    - "C++ 编译器从上往下读代码：如果自定义函数写在 main() 后面，必须在 main() 上面先写一行函数声明（原型），否则编译报未定义！日常最省心是直接写在 main() 上面。"
    - "函数声明返回类型为 int/bool 时，每条分支路径都要记得 return 返回一个结果；只有不需要返回值的打印函数才写 void。"
  guidingQuestions:
    - "在 `bool isPrime(int x)` 和主函数调用 `isPrime(num)` 中，谁是形参、谁是实参？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么要把“判断素数”单独写成一个 `isPrime(int x)` 函数，而不是每次需要时把循环复制粘贴一遍？（结论→原因→举个绝对素数题的例子→再确认）"
externalRefs:
  - title: "OI Wiki：函数基础"
    url: "https://oi-wiki.org/lang/func/"
  - title: "洛谷 B3939 [GESP样题 四级] 绝对素数"
    url: "https://www.luogu.com.cn/problem/B3939"
---

:::story
走进函数工坊镇，**星仔** 惊讶地发现工匠们造一艘巨型飞船从不从头打一颗螺丝——他们把“推进器”“导航仪”“护盾”各自造好封装成标准零件，主车间只管把零件一拼就完工！**阿尔法导师** 介绍道：“在 C++ 里，标准功能零件就叫 **自定义函数**！”
:::

## 一、正式揭晓「金字塔原理」与函数模块化！

:::thinking-card{model="PYRAMID" title="搭积木金字塔 → 正式揭晓真名：金字塔原理（自顶向下模块化）"}
从 L1 开始你一直在用的“搭积木金字塔”，在软件工程与逻辑学中被称为 **金字塔原理（Top-Down Design）**：
- **塔尖（总指挥 `main()`）**：只写最清晰的主流程（比如：遍历 `A..B`，如果 `isPrime(x) && isPrime(rev(x))` 就输出 `x`！），读起来像大白话一样爽！
- **塔身（自定义函数积木）**：把复杂子任务分别封装到 `isPrime(int x)`（判素数）和 `rev(int x)`（反转数字）里，写一次、到处复用、排错超容易！
:::

## 二、自定义函数的 4 大部件（遵循 C++11，不含匿名函数）

```cpp
返回类型 函数名(参数类型1 形参1, 参数类型2 形参2) {
    // 函数体（干活的代码）
    return 结果;
}
```
1. **返回类型**：算完吐出什么类型就写什么（`int`、`bool`、`double`）；如果只负责打印、不吐结果，就写 **`void`**！
2. **形参 vs 实参**（四级客观题必考名词！）：
   - **形参（形式参数）**：函数定义小括号里的占位变量（如 `bool isPrime(int x)` 里的 `x`），像加工机器的进料口标签；
   - **实参（实际参数）**：调用函数时真正塞进去的值或变量（如 `isPrime(num)` 里的 `num` 或 `isPrime(13)` 里的 `13`）。
3. **函数声明（先打招呼再定义）**：如果函数定义写在 `main()` 后面，必须在 `main()` 之前写一句带分号的**函数声明**：`bool isPrime(int x);`！

## 三、跟着敲一敲：真题《绝对素数》（`B3939`）（15 分钟）

如果一个两位数 $x$ 本身是素数，且个位与十位对调后的数字也是素数（如 `13` 和 `31`），它就叫**绝对素数**！用两个小函数 `isPrime()` 和 `swapDigits()`，主函数瞬间清爽得像一首诗：

:::code-demo{title="GESP 四级样题：绝对素数（l4_02_abs_prime.cpp）" ttsSummary="请看屏幕上的代码，我们先定义了判断素数的 isPrime 函数和翻转两位数的 swapDigits 函数，在主函数中只需遍历 A 到 B 并调用这两个函数就能优雅地筛出全部绝对素数。"}
```cpp
#include <iostream>
using namespace std;

// 积木 1：判断正整数 x 是否为素数（x 是形参）
bool isPrime(int x) {
    if (x < 2) return false;
    for (int d = 2; d * d <= x; d++) {
        if (x % d == 0) return false;
    }
    return true;
}

// 积木 2：交换两位数的十位和个位
int swapDigits(int x) {
    return (x % 10) * 10 + (x / 10);
}

int main() {
    int A = 0, B = 0;
    cin >> A >> B;
    // 塔尖总指挥 main()：读起来清清楚楚！
    for (int num = A; num <= B; num++) {
        if (isPrime(num) && isPrime(swapDigits(num))) {
            cout << num << endl;
        }
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子对比一下“把两段素数循环全挤在 `main()` 里”和“拆成 `isPrime()` + `swapDigits()`”的阅读爽感！提醒孩子：CCF 2026 修订明确说明四级函数只考标准普通函数，不考匿名函数（Lambda）和括号运算符重载，把基础模块化练扎实就够啦！
:::

## 四、星图小结与口诀

> **自顶向下金字塔，主控清晰函数拆；定义括号叫形参，调用传入叫实参；写在后面先声明，无返回值用 `void`！**

点击下方进入 **30 分钟闯关练习**，再上洛谷拿下四级样题 `B3939 绝对素数` 吧！
