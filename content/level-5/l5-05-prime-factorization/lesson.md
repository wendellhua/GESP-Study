---
id: "l5-05-prime-factorization"
level: 5
order: 5
type: "lesson"
title: "拆开数字的乐高积木：试除法质因数分解与唯一分解定理"
subtitle: "O(√n) 优雅拆分高达 10^12 的超级大数，直接拿下五级高频真题《因数分解》(B3871)！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K01-FACTOR"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（试除法质因数分解防漏尾大法）"
  applyScene: "面对高达 10^12 的因数分解，用 p <= n / p 试除到底，最后千万别漏掉剩下的 n > 1 大质因数！"
devcppSkills:
  - "默写 $O(\\sqrt{n})$ 试除法质因数分解模板，会用 p <= n / p 防止 p*p 溢出"
parentGuide:
  summary: "试除法质因数分解是 GESP 五级过去 3 年出现频次最高的编程题考点之一（B3871 因数分解、B4070 奇妙数字全靠它！）！只要孩子牢记两大细节：‘遇到能整除就用 while 除干净’ + ‘循环结束若 n > 1 它就是最后一个大质因数’，就能稳稳满分！"
  commonPitfalls:
    - "最经典丢分点：循环试除到 √n 结束后，如果此时剩余的 `n > 1`（例如 n = 14，除掉 2 后剩 7，而 3*3 > 7 循环结束了！），忘记把最后的 7 输出出去！"
    - "为什么不用额外判断试除因子 p 是不是素数？因为比 p 小的所有素因子早就被 while 彻底除干净了，能整除剩余 n 的最小因子 p 一定是素数！"
  guidingQuestions:
    - "对 14 做质因数分解：p = 2 时把 14 除成了 7，接着 p = 3 满足 3*3 > 7 跳出循环——此时剩下的 7 该怎么处理？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在试除法质因数分解中，为什么我们从 `p = 2` 往上一个个试除（包括 4、6、9 这些合数），却**永远不会**拆出合数因子？（结论→原因→举个 4 的因子 2 早已在 p=2 时除光了的例子→再确认）"
externalRefs:
  - title: "OI Wiki：质因数分解"
    url: "https://oi-wiki.org/math/number-theory/pollard-rho/"
  - title: "洛谷 B3871 [GESP202309 五级] 因数分解"
    url: "https://www.luogu.com.cn/problem/B3871"
---

:::story
数论秘境塔第二层摆着一块刻着 `360` 的巨型乐高石碑，要求把它写成规范的素数幂次乘积：`2^3 * 3^2 * 5`！哪怕数字大到 **$10^{12}$**，只要掌握今天这招 **$O(\sqrt{n})$ 试除法质因数分解**，1 秒之内稳稳拆得干干净净！
:::

## 一、STAR 模型：$O(\sqrt{n})$ 质因数分解黄金模板

:::thinking-card{model="STAR" title="STAR 模型：质因数分解 4 步滴水不漏"}
- **S（范围与类型）**：输入 $n$ 最大可达 $10^{12}$，必须使用 **`long long n`**！试除上限只需到 $\sqrt{n}$（约 $10^6$ 次，0.01 秒！）。
- **T（目标格式）**：按质因数从小到大输出 `p^e`（指数 `e == 1` 时只输出 `p`），中间用 ` * ` 连接。
- **A（核心试除两连击）**：
  1. `for (long long p = 2; p <= n / p; p++)`（写成 `p <= n / p` 绝不溢出！）；
  2. 如果 `n % p == 0`，就用 `while (n % p == 0) { n /= p; cnt++; }` 把因子 `p` **一次性除干净**！
- **R（防漏大尾巴！）**：循环结束后，**如果 `n > 1`，说明剩下的 `n` 一定是一个大于 $\sqrt{\text{原数}}$ 的质因数**（一个数最多只会剩下 1 个大于 $\sqrt{n}$ 的质因数！），必须补上输出！
:::

## 二、跟着敲一敲：真题《因数分解》（`B3871`）（15 分钟）

打开小熊猫 C++，新建 `l5_05_factor.cpp`，25 行代码直接拿下 2023 年 9 月 GESP 五级官方真题满分！

:::code-demo{title="GESP 五级真题：试除法质因数分解（l5_05_factor.cpp）" ttsSummary="请看屏幕上的代码，用长整型读入 n，从 2 开始试除直到 p 的平方超过当前剩余 n，每发现一个质因数就用 while 除干净并统计指数，最后别忘了输出可能剩下的大于 1 的大质因数。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long n = 0;
    cin >> n;

    bool first = true;
    for (long long p = 2; p <= n / p; p++) {
        if (n % p != 0) continue;
        int cnt = 0;
        while (n % p == 0) {
            n /= p;
            cnt++;
        }
        if (!first) cout << " * ";
        cout << p;
        if (cnt > 1) cout << "^" << cnt;
        first = false;
    }

    // 千万别漏掉最后剩下的大质因数！（例如输入素数 17 或 2*7=14 时！）
    if (n > 1) {
        if (!first) cout << " * ";
        cout << n;
    }
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：请让孩子用上面程序测试两个经典边界：① 输入本身就是素数的 `17`（测试最后 `if (n > 1)` 分支是否正常工作，应输出 `17`）；② 输入 `360`（应输出 `2^3 * 3^2 * 5`，首尾没有多余乘号）！随后即可直达洛谷 AC `B3871`！
:::

## 三、星图小结与口诀

> **试除从 2 到根号，`while` 除尽算指数；合数因子早扫光，循环结束看尾巴：若 `n > 1` 必大质，千万别漏补输出！**

点击进入 **30 分钟闯关练习**，再挑战 `B3871 因数分解` 与 `B4070 奇妙数字` 吧！
