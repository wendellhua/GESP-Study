---
id: "l7-05-dp-interval"
level: 7
order: 5
type: "lesson"
title: "区间 DP：石子合并的最后一刀"
subtitle: "按区间长度枚举，最后一次分割点决定代价"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-INTERVAL"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "用 STAR 标出已知石子、最后一刀、左右子区间和答案"
devcppSkills:
  - "用前缀和与三重循环计算石子合并"
parentGuide:
  summary: "区间 DP 的顺序是长度从小到大，不是从左到右随意填表。"
  commonPitfalls:
    - "先枚举起点再枚举长度，会导致长区间使用尚未计算的短区间。"
    - "dp 初值应是极大值；用 0 会让最小代价永远是 0。"
  guidingQuestions:
    - "最后一刀为什么一定把区间分成两段？"
    - "区间和为什么可以用前缀和在常数时间得到？"
  prepPrompt: "请用破案四步卡讲 1、3、5、2 的最后一刀可能切在哪里。"
externalRefs:
  - title: "OI Wiki：区间 DP"
    url: "https://oi-wiki.org/dp/interval/"
---

:::story
一排能量石每次合并相邻两堆，代价是两堆之和。星仔发现最后一刀一定把整排放成左右两段。
:::

## 一、先把最小例子算在纸上

石子 1、3、5、2 的前缀和是 0、1、4、9、11。枚举最后一刀后，最小总代价是 22。短区间必须先算完，长区间才能使用。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="石子合并四步"}
S：每堆重量已知。
T：求合并成一堆的最小代价。
A：枚举最后分割点 k。
R：代价加上区间总和，并先算短区间。
:::

## 三、跟着敲一敲

:::code-demo{title="石子合并区间 DP" ttsSummary="先做前缀和，再按区间长度枚举左右端点和最后一刀。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    long long a[105] = {}, sum[105] = {}, dp[105][105] = {};
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        sum[i] = sum[i - 1] + a[i];
    }
    for (int len = 2; len <= n; len++) {
        for (int l = 1; l + len - 1 <= n; l++) {
            int r = l + len - 1;
            dp[l][r] = 1000000000000000000LL;
            for (int k = l; k < r; k++) dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + sum[r] - sum[l - 1]);
        }
    }
    cout << dp[1][n] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用四枚硬币演示每次合并都要支付当前两堆之和。
:::

## 四、星图小结

> 区间 DP 的顺序是长度从小到大，不是从左到右随意填表。
