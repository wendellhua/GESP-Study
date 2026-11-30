---
id: "l8-06-doubling-basics"
level: 8
order: 6
type: "lesson"
title: "倍增法（上）：快速幂"
subtitle: "把指数拆成 2 的幂，每次平方"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K04-DOUBLING"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "用二进制位决定是否乘入答案"
devcppSkills:
  - "编写二进制快速幂"
parentGuide:
  summary: "本课终于把倍增落到快速幂，不再用连续除法冒充倍增。"
  commonPitfalls:
    - "每次只把底数加一，不再是快速幂。"
    - "乘法前不使用 long long，取模前已经溢出。"
  guidingQuestions:
    - "10 的二进制为什么能减少乘法次数？"
    - "指数除以 2 时底数为什么要平方？"
  prepPrompt: "请用破案四步卡演示 2 的 10 次方对 1000 取模。"
externalRefs:
  - title: "洛谷 P1226 快速幂"
    url: "https://www.luogu.com.cn/problem/P1226"
---

:::story
星仔要把 2 乘 10 次。导师把 10 拆成 8+2，只做平方跳跃。
:::

## 一、先把最小例子算在纸上

2^10=1024，对 1000 取模得 24。指数二进制 1010，对应两次有效乘法。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="快速幂四步"}
S：底数、指数、模数。
T：求幂取模。
A：指数奇偶决定是否乘入，底数每次平方。
R：先对底数取模，结果用 long long。
:::

## 三、跟着敲一敲

:::code-demo{title="二进制快速幂" ttsSummary="指数为奇数时把底数乘进结果，然后底数平方，指数除以二。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long base = 0, exp = 0, mod = 0;
    cin >> base >> exp >> mod;
    long long result = 1 % mod;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    cout << result << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用 10 枚硬币分成 8+2，让孩子看到不是逐个相乘。
:::

## 四、星图小结

> 本课终于把倍增落到快速幂，不再用连续除法冒充倍增。
