---
id: "l5-07-sieve-euler"
level: 5
order: 7
type: "lesson"
title: "素数捕捉网（下）：欧拉线性筛法 O(n) 终极加速"
subtitle: "只靠一句 `if (i % primes[j] == 0) break;` 让每个合数只被最小质因数筛 1 次！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K01-SIEVE"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "PREP"
  kidName: "PREP 表达法（讲透欧拉筛 break 那一行神来之笔！）"
  applyScene: "用具体数字 12 和 18 讲清楚为什么遇到 i % primes[j] == 0 就必须立刻 break"
devcppSkills:
  - "默写欧拉线性筛模板，并利用线性筛顺手解决五级真题《B-smooth 数》(B3969)"
parentGuide:
  summary: "埃氏筛已经很快了，但它有个小遗憾：合数 12 会被 2 划一次，又被 3 重复划一次！数学大师欧拉想出了一句惊艳全球的优化：`if (i % primes[j] == 0) break;`，保证每个合数只会被它的**最小质因数**精准筛掉唯一 1 次，从而达到理论极限的严格线性时间 $O(n)$！"
  commonPitfalls:
    - "一定要把 `isComp[i * primes[j]] = true;` 写在 `if (i % primes[j] == 0) break;` 的**前面**！（先把本次标记做完再 break！）"
    - "内层循环条件 `i * primes[j] <= n` 建议写成 `primes[j] <= n / i` 彻底防止 `i * primes[j]` 溢出 int！"
  guidingQuestions:
    - "在欧拉线性筛里，合数 `12`（$= 2 \times 2 \times 3$）是在 `i = 6, p = 2` 时被筛掉的，还是在 `i = 4, p = 3` 时被筛掉的？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在欧拉线性筛里，当 `i = 4`、`primes[j] = 2` 满足 `4 % 2 == 0` 时，为什么要立刻 `break` 不继续去筛 `4 × 3 = 12`？（结论→原因→举出 12 最小质因数是 2 会由 i=6 时精准筛掉的例子→再确认）"
externalRefs:
  - title: "OI Wiki：欧拉筛法（线性筛）"
    url: "https://oi-wiki.org/math/number-theory/sieve/#%E7%BA%BF%E6%80%A7%E7%AD%9B"
  - title: "洛谷 B3969 [GESP202403 五级] B-smooth 数"
    url: "https://www.luogu.com.cn/problem/B3969"
---

:::story
上节课的埃氏筛里，合数 `12` 委屈地喊道：“我已经被 `2` 划掉一次了，`3` 怎么又跑来划我一次呀！”大数学家 **欧拉** 走上数论秘境塔微笑道：“只要定下一条规矩——**每个合数只由它的『最小质因数』亲手划掉唯一 1 次**，就能达到真正的极致线性速度 **$O(n)$**！”
:::

## 一、欧拉线性筛的灵魂一句：`if (i % p == 0) break;`

维护一张不断增长的素数表 `primes[0 .. pCnt-1]`。当外层扫到数字 `i`（无论 `i` 是素数还是合数！）时：
1. 若 `!isComp[i]`，把 `i` 收入素数表：`primes[pCnt++] = i;`；
2. 用已知素数 `p = primes[j]` 去乘 `i`，划掉合数 **`i * p`**；
3. **灵魂刹车**：一旦发现 **`i % p == 0`**，立刻 **`break`**！

:::thinking-card{model="PREP" title="PREP 表达法：30 秒悟透那句传奇的 break！"}
- **P（观点）**：遇到 `i % p == 0` 立刻 `break`，就能保证每个合数**有且仅有 1 次**被自己的最小质因数筛掉！
- **R（理由）**：因为 `i % p == 0` 说明 `p` 已经是 `i` 的最小质因数了；如果继续乘后面更大的素数 `p_next`，那么 `i * p_next` 的最小质因数依然是 `p`（而不是 `p_next`），抢着划就会重复！
- **E（例子）**：当 `i = 4, p = 2` 时，先划掉 `4 × 2 = 8`，因为 `4 % 2 == 0` 立刻 `break` 停手，绝不去划 `4 × 3 = 12`——把 `12` 乖乖留给后面 `i = 6, p = 2` 时由最小质因数 `2` 精准划掉！
- **P（重申）**：每个合数仅标记 1 次，所以总运算次数严格不超过 $O(n)$！
:::

## 二、跟着敲一敲：欧拉线性筛标准模板（15 分钟）

打开小熊猫 C++，新建 `l5_07_euler_sieve.cpp`，把这 15 行竞赛必备黄金模板亲手跑通：

:::code-demo{title="欧拉线性筛法 O(n) 黄金模板（l5_07_euler_sieve.cpp）" ttsSummary="请看屏幕上的代码，用 primes 数组收集所有素数，用 isComp 标记合数；外层枚举 i，内层用已知素数筛去 i 乘以素数，并在 i 整除当前素数时立刻跳出，实现严格的 O(n) 线性复杂度。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 1000005;
bool isComp[MAXN];
int primes[MAXN];   // 存放按升序筛出的全部素数
int pCnt = 0;

void eulerSieve(int n) {
    isComp[0] = isComp[1] = true;
    for (int i = 2; i <= n; i++) {
        if (!isComp[i]) {
            primes[pCnt++] = i;
        }
        for (int j = 0; j < pCnt && primes[j] <= n / i; j++) {
            isComp[i * primes[j]] = true;
            if (i % primes[j] == 0) break;   // 保证每个合数只被最小质因数筛 1 次！
        }
    }
}

int main() {
    int n = 0;
    cin >> n;
    eulerSieve(n);
    cout << "素数总个数: " << pCnt << endl;
    if (pCnt > 0) cout << "最大素数: " << primes[pCnt - 1] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺便让孩子比较埃氏筛和欧拉筛的额外彩蛋——欧拉筛不仅速度严格 $O(n)$，还顺便把所有素数按从小到大整齐收进了 `primes[]` 数组，而且还能顺手记录每个数的**最大质因数 `maxP[x]`**，直接秒杀 2024 年 3 月五级真题《B-smooth 数》（`B3969`）！
:::

## 三、星图小结与口诀

> **埃氏筛 $O(n \log \log n)$，欧拉筛法真线性 $O(n)$；外层合数也参与，内层先标后刹车：`i % primes[j] == 0` 立刻停，最小质因唯一筛！**

点击下方进入 **30 分钟闯关练习**，再挑战 2024 年 3 月五级真题 `B3969 B-smooth 数` 吧！
