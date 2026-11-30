---
id: "l5-09-bigint-mul-div"
level: 5
order: 9
type: "lesson"
title: "超大数字计算器（下）：数组模拟高精度乘法与除法"
subtitle: "吃透 `C[i + j] += A[i] * B[j]` 错位相加与“从高位顺除”的高精度除法！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K03-BIGINT-MD"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（高精度四则运算方向规律总表）"
  applyScene: "记住加、减、乘都是“倒序从个位往高位算”，唯独除法是“顺着从最高位往个位除”！"
devcppSkills:
  - "熟练编写高乘高（C[i+j] += A[i]*B[j] 再统一进位）与高除低（顺序维护余数 rem）"
parentGuide:
  summary: "高精度乘法和高精度除法是小学竖式乘除法的完美代码翻版！乘法的核心一行诗是 `C[i + j] += A[i] * B[j]`（乘积位数最多是 la + lb），先全乘完再统一进位超清爽；除法则是顺着从最高位往下拉数除，同时还能顺便算出余数！"
  commonPitfalls:
    - "高精度乘法结果长度最多是 `la + lb`（例如 200 位 × 200 位最多 400 位），结果数组 C 要开到两倍长度！"
    - "乘以 0 时（如 99999 × 0），一定要靠 `while (lc > 1 && C[lc - 1] == 0) lc--;` 把多余前导零收成唯一一个 `0`！"
  guidingQuestions:
    - "为什么高精度加、减、乘都要倒序从个位开始算，而高精度除法却要顺着从最高位开始算？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在高精度乘法竖式里，第 `i` 位数字 `A[i]` 乘以第 `j` 位数字 `B[j]`，为什么它们的乘积要累加到结果数组的下标 `i + j` 上？（结论→原因→举个十位(10^1)乘百位(10^2)得千位(10^3)的例子→再确认）"
externalRefs:
  - title: "OI Wiki：高精度乘除法"
    url: "https://oi-wiki.org/math/bignum/"
---

:::story
今天给我们的超大数字计算器装齐最后两颗引擎——**高精度乘法**和**高精度除法**！以后就算题目要算 `50!`（65 位巨数）或者把一个 300 位的星际账单平分给 17 艘飞船，通通难不倒你！
:::

## 一、金字塔原理：高精度四则运算方向全景对比

:::thinking-card{model="PYRAMID" title="金字塔原理：一句话记住加减乘除的运算方向"}
- **加、减、乘**：全都是**倒序存数组（个位在下标 `0`），从个位向高位推进**！
  - **高乘高核心 2 步**：
    1. 不急着进位，先全部错位累加：**`C[i + j] += A[i] * B[j];`**（因为 $10^i \times 10^j = 10^{i+j}$！）；
    2. 再统一从下标 `0` 到 `la + lb - 1` 扫一遍统一进位：`C[i + 1] += C[i] / 10; C[i] %= 10;`！
- **高精度除以低精度（`大数 / 普通整数 b`）**：**顺着从最高位往个位除**（和小学列长除法一模一样！）：
  - 维护当前被除余数 `long long rem = 0;`；
  - 从左到右扫描每一位：`rem = rem * 10 + (s[i] - '0');` → 当前商位 = `rem / b` → 新余数 `rem %= b`！
  - 最后去掉商前面的前导零即可（还能顺手输出最终余数 `rem`！）。
:::

## 二、跟着敲一敲：高乘高 + 高除低标准双模板（15 分钟）

打开小熊猫 C++，新建 `l5_09_bigint_md.cpp`，把两大核心函数一次性跑通：

:::code-demo{title="高精度乘法与高精度除以低精度（l5_09_bigint_md.cpp）" ttsSummary="请看屏幕上的代码，先演示了先错位累加 C[i+j] 再统一进位的高精度乘法，随后演示了顺序维护余数 rem 的高精度除以普通整数算法。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

const int MAXL = 1005;
int A[MAXL], B[MAXL], C[MAXL * 2];

int main() {
    // 1. 高精度乘法演示：s1 * s2
    string s1, s2;
    cin >> s1 >> s2;
    int la = (int)s1.size(), lb = (int)s2.size();
    for (int i = 0; i < la; i++) A[i] = s1[la - 1 - i] - '0';
    for (int i = 0; i < lb; i++) B[i] = s2[lb - 1 - i] - '0';

    for (int i = 0; i < la; i++) {
        for (int j = 0; j < lb; j++) {
            C[i + j] += A[i] * B[j];
        }
    }
    int lc = la + lb;
    for (int i = 0; i < lc; i++) {
        C[i + 1] += C[i] / 10;
        C[i] %= 10;
    }
    while (lc > 1 && C[lc - 1] == 0) lc--;
    cout << "乘积 = ";
    for (int i = lc - 1; i >= 0; i--) cout << C[i];
    cout << endl;

    // 2. 高精度除以低精度演示：s1 / b
    long long b = 7;
    long long rem = 0;
    string quot = "";
    for (int i = 0; i < la; i++) {
        rem = rem * 10 + (s1[i] - '0');
        quot += (char)('0' + rem / b);
        rem %= b;
    }
    int start = 0;
    while (start + 1 < (int)quot.size() && quot[start] == '0') start++;
    cout << s1 << " / 7 = " << quot.substr(start) << " 余 " << rem << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺手让孩子算一道超有成就感的小题——用高乘低算出真正的 `50!`（50 的阶乘，一共 65 位数字！），亲眼看着屏幕吐出一串长达 65 位的精确大数字，孩子会彻底爱上高精度魔法！
:::

## 三、星图小结与口诀

> **高乘先算 `C[i+j]`，全乘完再统一进；高除顺着最高位，`rem` 乘十加下位；商去前导保末零，四则高精全打通！**

点击下方进入 **30 分钟闯关练习** 吧！
