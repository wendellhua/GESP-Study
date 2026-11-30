---
id: "l5-04-gcd-lcm-euclid"
level: 5
order: 4
type: "lesson"
title: "欧几里得辗转相除法：最大公约数 GCD 与最小公倍数 LCM"
subtitle: "用 3 行递归与 O(log n) 闪电速度求出 10^18 级别的 GCD 和 LCM，警惕乘法先除后乘防溢出！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K01-THEORY"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（数论 GCD/LCM 关系公式）"
  applyScene: "记住 gcd(a, b) = gcd(b, a % b) 与 lcm(a, b) = a / gcd(a, b) * b 两条基石公式"
devcppSkills:
  - "默写循环版与递归版欧几里得 GCD，并养成先除再乘防 LCM 溢出的习惯"
parentGuide:
  summary: "欧几里得算法（辗转相除法）诞生于两千多年前，却至今仍是算法竞赛中最快、最优雅的经典算法之一！时间复杂度高达 $O(\\log(\\min(a,b)))$，就算两个十亿级数字也能不到 40 步求出最大公约数！"
  commonPitfalls:
    - "算最小公倍数 LCM 时，孩子常写成 `a * b / gcd(a, b)`——如果 a 和 b 都是 10^10，a * b 会先溢出爆掉 long long！必须写成 **先除后乘**：`a / gcd(a, b) * b`！"
  guidingQuestions:
    - "手算 gcd(48, 18) 时，辗转相除法会依次变成哪几对数字直到余数为 0？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：已知 `gcd(a, b) * lcm(a, b) = a * b`，为什么在写 C++ 程序求最小公倍数时要写成 `a / gcd(a, b) * b` 而不是 `a * b / gcd(a, b)`？（结论→原因→举个大数先乘会溢出的例子→再确认）"
externalRefs:
  - title: "OI Wiki：最大公约数与欧几里得算法"
    url: "https://oi-wiki.org/math/number-theory/gcd/"
  - title: "洛谷 B3941 [GESP样题 五级] 小杨的锻炼"
    url: "https://www.luogu.com.cn/problem/B3941"
---

:::story
数论秘境塔第一层住着两千多年前的古希腊大师 **欧几里得**！塔门上刻着两个超大数字 `1234567890` 和 `9876543210`，要求找出它们的最大公约数（GCD）与最小公倍数（LCM）。如果从 1 开始枚举，跑到明年都跑不完；可欧几里得只用了 **3 行代码**，0.00001 秒就把答案变了出来！
:::

## 一、金字塔原理：辗转相除法核心公式

:::thinking-card{model="PYRAMID" title="金字塔原理：GCD 与 LCM 两条黄金公式"}
1. **最大公约数（GCD · 欧几里得定理）**：
   $$\gcd(a, b) = \gcd(b, a \bmod b)$$
   当右边变成 `0` 时，左边的数字就是最大公约数！（时间复杂度仅为 **$O(\log(\min(a, b)))$**！）
   - *手算追踪*：`gcd(48, 18)` → `gcd(18, 12)` → `gcd(12, 6)` → `gcd(6, 0)` → **`6`**！
   - *小惊喜*：即使一开始 `a < b`（如 `gcd(18, 48)`），第 1 步 `18 % 48 = 18` 会自动变成 `gcd(48, 18)` 帮你调换好大小！
2. **最小公倍数（LCM · 先除后乘防溢出！）**：
   $$\text{lcm}(a, b) = \frac{a}{\gcd(a, b)} \times b$$
   - 切记**先除以 `gcd` 再乘以 `b`**，绝不写 `a * b / gcd(a, b)` 防止中间乘法爆炸！
   - 多个数的 LCM（如 3 个数 `a, b, c`）：只需要两两滚动合并——`lcm(lcm(a, b), c)`！
:::

## 二、跟着敲一敲：循环版 & 递归版欧几里得算法（15 分钟）

打开小熊猫 C++，新建 `l5_04_gcd.cpp`，顺手解掉 GESP 五级样题《小杨的锻炼》（`B3941`：给 $n$ 个锻炼周期，求全部一起锻炼的最小公倍数天数！）：

:::code-demo{title="欧几里得 GCD/LCM 与多周期最小公倍数（l5_04_gcd.cpp）" ttsSummary="请看屏幕上的代码，先展示了循环版和递归版欧几里得最大公约数函数，以及先除后乘防溢出的最小公倍数函数，再读入 n 个周期滚动求出它们的最小公倍数。"}
```cpp
#include <iostream>
using namespace std;

// 写法 1：递归版（3 行超优雅！）
long long gcdRec(long long a, long long b) {
    return b == 0 ? a : gcdRec(b, a % b);
}

// 写法 2：循环版（无栈开销，同样极快！）
long long gcdIter(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcdIter(a, b) * b;   // 先除后乘，彻底防溢出！
}

int main() {
    int n = 0;
    cin >> n;
    long long ans = 1;
    for (int i = 0; i < n; i++) {
        long long x = 0;
        cin >> x;
        ans = lcm(ans, x);
    }
    cout << ans << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以考考孩子：“两个数互质（最大公约数等于 1）是什么意思？相邻的两个正整数 `n` 和 `n + 1` 的最大公约数永远是几？”——答案永远是 `1`！（因为 `gcd(n+1, n) = gcd(n, 1) = 1`！）
:::

## 三、星图小结与口诀

> **辗转相除欧几里得，右为零时左即解；速度飞快 $O(\log n)$，两数求倍先除后乘防溢出；多周期求公倍，滚动合并一招清！**

点击进入 **30 分钟闯关练习**，再上洛谷 AC 五级样题 `B3941 小杨的锻炼` 吧！
