---
id: "l5-06-sieve-eratosthenes"
level: 5
order: 6
type: "lesson"
title: "素数捕捉网（上）：埃拉托斯特尼筛法与平方倍数筛"
subtitle: "告别一个个慢吞吞试除，一张筛网 0.01 秒捞出 100 万以内的全部素数！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K01-SIEVE"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（筛法思想：反过来划掉所有合数！）"
  applyScene: "不逐个检验谁是素数，而是每发现一个素数 i，就顺手把它从 i*i 开始的全部倍数一网划掉"
devcppSkills:
  - "默写埃氏筛标准代码，牢记内层从 j = i * i 起步的优化与 long long 防溢出"
parentGuide:
  summary: "如果要查 1~100 万里哪些是素数，对每个数分别试除要跑几亿次直接超时！古希腊数学家埃拉托斯特尼发明的‘埃氏筛法’换了个绝妙思路：拿一张布满数字的纸，看到素数 2 就划掉 4, 6, 8...，看到素数 3 就划掉 9, 12, 15...，最后没被划掉的全是素数！"
  commonPitfalls:
    - "埃氏筛内层可以从 `j = i * i` 开始划（因为 `2i, 3i, ..., (i-1)i` 早就被比 i 小的素数划掉啦！），但注意如果 `i > 46340`，`i * i` 会爆 `int`！要么外层写 `i * i <= n`（或 `i <= n / i`），要么用 `long long`！"
    - "别忘了先把 `isComp[0] = isComp[1] = true;`（0 和 1 都不是素数！）。"
  guidingQuestions:
    - "当埃氏筛扫描到素数 `5` 时，为什么可以从 `25`（5×5）开始划倍数，而不用重新划 `10, 15, 20`？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在埃氏筛法里，轮到素数 `7` 时，为什么可以从 `49` 开始划掉它的倍数，而不会漏掉 `14, 21, 28, 35, 42`？（结论→原因→逐个指出它们早被 2、3、5 划掉了→再确认）"
externalRefs:
  - title: "OI Wiki：埃拉托斯特尼筛法"
    url: "https://oi-wiki.org/math/number-theory/sieve/"
  - title: "洛谷 B3929 [GESP202312 五级] 小杨的幸运数"
    url: "https://www.luogu.com.cn/problem/B3929"
---

:::story
数论秘境塔需要一张 **$1 \sim 10^6$ 的全量素数地图**，并且随时能在 $O(1)$ 时间内回答 20 万次“数字 `x` 是不是素数？”的提问！一个个用试除法查绝对超时——今天我们撒出古希腊最伟大的捕捉网：**埃拉托斯特尼筛法（埃氏筛）**！
:::

## 一、MECE 逻辑树：为什么“反向划倍数”快如闪电？

:::thinking-card{model="MECE" title="MECE 逻辑树：把 2..n 切成素数与合数，用合数筛法一网打尽"}
准备一张布尔数组 `bool isComposite[MAXN]`（全局默认全 `false`，先假设大家都是素数）：
1. 把 `0` 和 `1` 标为非素数：`isComposite[0] = isComposite[1] = true;`；
2. 从 `i = 2` 遍历到 `i <= n / i`：
   - 如果 `isComposite[i]` 还是 `false`，说明 **`i` 没被任何更小的数划掉 → `i` 必是素数！**
   - 立刻把 `i` 的所有倍数（直接从 **`j = i * i`** 开始，每次 `j += i`）统统标记 `isComposite[j] = true`！
3. **惊人速度**：埃氏筛的时间复杂度是接近线性的 **$O(n \log \log n)$**（100 万个数只需约 200 万次操作，不到 0.02 秒！）。
:::

## 二、跟着敲一敲：埃氏筛与百万素数快速查询（15 分钟）

打开小熊猫 C++，新建 `l5_06_eratosthenes.cpp`，体验 0.02 秒生成 100 万以内全部 78498 个素数的畅快感：

:::code-demo{title="埃拉托斯特尼筛法标准模板（l5_06_eratosthenes.cpp）" ttsSummary="请看屏幕上的代码，用全局布尔数组 isComp 标记合数，外层只跑到 i 不超过 n 除以 i，每找到一个未被标记的素数 i 就从 i 乘 i 起步划掉其全部倍数，最后统计并输出区间素数个数。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 1000005;
bool isComp[MAXN];   // true 表示合数（非素数），false 表示素数

int main() {
    int n = 0;
    cin >> n;   // 试试输入 1000000（一百万）！

    isComp[0] = isComp[1] = true;
    for (int i = 2; i <= n / i; i++) {
        if (!isComp[i]) {
            for (int j = i * i; j <= n; j += i) {
                isComp[j] = true;
            }
        }
    }

    int cnt = 0;
    for (int i = 2; i <= n; i++) {
        if (!isComp[i]) cnt++;
    }
    cout << "1 到 " << n << " 共有素数: " << cnt << " 个" << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：埃氏筛的这种“标记倍数”思想还能直接变形解出 2023 年 12 月五级官考真题《小杨的幸运数》（`B3929`：把所有 $\ge a$ 的完全平方数的倍数全部标记为幸运数，再倒序预处理出每个数右边最近的幸运数！）——一招鲜吃遍天！
:::

## 三、星图小结与口诀

> **埃氏筛法反着来，见素划尽它倍数；内层起跳 `i * i`，外层止于 `n / i`；速度逼近 $O(n \log \log n)$，百万素数眨眼筛！**

点击进入 **30 分钟闯关练习**，再挑战五级真题 `B3929 小杨的幸运数` 吧！
