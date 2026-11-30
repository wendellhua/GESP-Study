---
id: "l5-08-bigint-add-sub"
level: 5
order: 8
type: "lesson"
title: "超大数字计算器（上）：数组模拟高精度加法与减法"
subtitle: "当数字长达 500 位、连 long long 都彻底罢工时，用小学竖式 + 倒序数组轻松算出来！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K03-BIGINT-AS"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（高精度竖式模拟四步流水线）"
  applyScene: "字符串读入 → 倒序存数组（个位在下标 0） → 逐位加减进借位 → 去前导零再倒序输出"
devcppSkills:
  - "默写 C++ 数组模拟高精度加法与高精度减法（含比大小加负号与去前导零）"
parentGuide:
  summary: "高精度计算是 GESP C++ 五级的特色必考大块！其实原理就是把小学一年级学的‘竖式加减法’教给电脑：先用 string 读入超长数字，把个位对齐放在数组下标 0（倒序存！），满 10 进 1、不够借 1，最后去掉多余前导 0 倒着打出来！"
  commonPitfalls:
    - "高精度减法一定要先比大小（先比长度，长度相等再按字典序比 string）！如果 A < B，先输出一个负号 '-' 再算 B - A！"
    - "去掉结果高位多余的 0 时，条件必须写 `while (len > 1 && c[len - 1] == 0) len--;`——至少保留 1 位，否则 123 - 123 = 0 会把唯一的 0 也删光！"
  guidingQuestions:
    - "为什么高精度计算总要把字符串倒过来存进数组（个位放在下标 0，最高位放在末尾）？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在数组模拟高精度加法时，为什么要把个位放在数组下标 `0`（倒序存储），而不是顺着把最高位放下标 `0`？（结论→原因→举个 999+1 产生新最高位进位的例子→再确认）"
externalRefs:
  - title: "OI Wiki：高精度计算"
    url: "https://oi-wiki.org/math/bignum/"
---

:::story
星舰天文台测算两颗超巨星的距离，需要把两个**长达 500 位**的天文数字加起来！可 `long long` 最多只装得下 19 位数字，当场举白旗投降！**阿尔法导师** 拿出草稿纸：“忘掉 `long long`，只要把小学一年级就会的 **竖式加减法** 装进 C++ 数组，1 万位数字都能算得一字不差！”
:::

## 一、STAR 模型：高精度加减法四步黄金流水线

:::thinking-card{model="STAR" title="STAR 模型：所有高精度运算的统一 4 步结构"}
1. **S（字符串读入 + 倒序存数组）**：用 `string s1, s2;` 读入；**把个位存到 `A[0]`、十位存到 `A[1]`……**（倒序存的好处：个位天然对齐，而且最高位产生新进位时直接往数组后面加一格即可！）。
2. **T（决定加法进位 / 减法比大小）**：
   - **加法**：`c[i] = A[i] + B[i] + carry; carry = c[i] / 10; c[i] %= 10;`；循环结束后若 `carry > 0` 记得补最高位！
   - **减法（$A - B$）**：先写辅助函数 `isLess(s1, s2)` 比大小（长度短的更小；长度相等直接 `s1 < s2`）；若 $A < B$，先打印 `'-'` 再算 $B - A$！逐位 `diff = A[i] - B[i] - borrow`，若 `< 0` 则 `+ 10` 且 `borrow = 1`！
3. **A（去除高位前导零）**：`while (len > 1 && C[len - 1] == 0) len--;`（牢记 `len > 1` 保护 `0` 本身不被删光！）。
4. **R（倒序输出）**：从最高位 `len - 1` 倒着打印回个位 `0`！
:::

## 二、跟着敲一敲：500 位超大数字加减法计算器（15 分钟）

打开小熊猫 C++，新建 `l5_08_bigint_as.cpp`，把高精度加法与高精度减法合并练透：

:::code-demo{title="数组模拟高精度加法（支持 500 位大数，l5_08_bigint_as.cpp）" ttsSummary="请看屏幕上的代码，用两个字符串读入超长非负整数，倒序转存到整型数组 A 和 B 中，按小学竖式逐位相加并处理进位，最后从最高位倒序打印结果。"}
```cpp
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

const int MAXL = 505;
int A[MAXL], B[MAXL], C[MAXL];

int main() {
    string s1, s2;
    cin >> s1 >> s2;

    int la = (int)s1.size(), lb = (int)s2.size();
    for (int i = 0; i < la; i++) A[i] = s1[la - 1 - i] - '0';
    for (int i = 0; i < lb; i++) B[i] = s2[lb - 1 - i] - '0';

    int lc = max(la, lb);
    int carry = 0;
    for (int i = 0; i < lc; i++) {
        int sum = A[i] + B[i] + carry;
        C[i] = sum % 10;
        carry = sum / 10;
    }
    if (carry > 0) C[lc++] = carry;

    while (lc > 1 && C[lc - 1] == 0) lc--;   // 去前导零（至少留 1 位！）
    for (int i = lc - 1; i >= 0; i--) cout << C[i];
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子分别测一下 `99999999999999999999 + 1`（测试连续 20 位连环进位！）和 `0 + 0`（测试不把唯一的 0 删光！），感受自己亲手造出“突破硬件位数极限的超级计算器”的酷炫感！
:::

## 三、星图小结与口诀

> **大数读进字符串，倒序存入数组箱；个位对齐下标零，加法进位减借十；减前先比两数大，去零至少留一位，最高到底倒着打！**

点击下方进入 **30 分钟闯关练习**，亲手补齐高精度减法实战吧！
