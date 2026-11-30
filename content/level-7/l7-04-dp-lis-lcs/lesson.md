---
id: "l7-04-dp-lis-lcs"
level: 7
order: 4
type: "lesson"
title: "最长上升子序列（LIS）"
subtitle: "dp[i] 表示以第 i 个数结尾的最长上升长度"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-LIS-LCS"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "区分子串必须连续、子序列可以跳过"
devcppSkills:
  - "用双重循环完成 O(n^2) LIS"
parentGuide:
  summary: "本课只攻严格上升的 O(n^2) LIS。LCS 在后面单独用二维表讲解。"
  commonPitfalls:
    - "把小于写成小于等于会把相等元素算成严格上升。"
    - "只输出 dp[n] 会漏掉最高点不在末尾的序列。"
  guidingQuestions:
    - "为什么 dp[i] 的初值是 1 而不是 0？"
    - "序列末尾突然变小，答案还要检查前面吗？"
  prepPrompt: "请用切蛋糕法则区分子串、子序列和上升子序列，并用 1 7 3 5 演示。"
externalRefs:
  - title: "OI Wiki：最长上升子序列"
    url: "https://oi-wiki.org/dp/basic/#lis"
---

:::story
星仔挑选能量水晶，后选的水晶必须比前面某颗更大，但可以跳过中间的水晶。
:::

## 一、先把最小例子算在纸上

序列 1 7 3 5 9 4 8 的一种最长上升子序列是 1、3、5、8，长度为 4。dp[i] 至少是 1，只有 a[j] < a[i] 时才能从 dp[j] 转移。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="子序列两问"}
- 连续子串不能跳过元素。
- 上升子序列可以跳过，但结尾必须严格更大。
- 答案是所有 dp[i] 的最大值，不一定是 dp[n]。
:::

## 三、跟着敲一敲

:::code-demo{title="O(n^2) 最长严格上升子序列" ttsSummary="每个位置先把自己设为长度一，再尝试接到前面更小元素的序列后面。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    int a[1005] = {}, dp[1005] = {};
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        dp[i] = 1;
        for (int j = 1; j < i; j++) if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        ans = max(ans, dp[i]);
    }
    cout << ans << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子把每个 dp[i] 写在数字下面，亲眼看到答案取的是最大值。洛谷 P1020 是不上升子序列，而且数据范围需要 O(n log n)，不要拿本课代码直接提交。
:::

## 四、星图小结

> 本课只攻严格上升的 O(n^2) LIS。LCS 在后面单独用二维表讲解。
