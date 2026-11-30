---
id: "l7-06-dp-optimization"
level: 7
order: 6
type: "lesson"
title: "最长公共子序列（LCS）与滚动数组"
subtitle: "字符相等走斜上方，不相等取上或左的较大值"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-LIS-LCS"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "用四句话讲清相等、不相等、边界和空间压缩"
devcppSkills:
  - "填写 LCS 二维表，并知道它可压成两行"
parentGuide:
  summary: "本课单独把 LCS 从 LIS 中拆开，并用最小表格演示斜向转移。"
  commonPitfalls:
    - "不等时误用左上角加一会把不同字符算进公共序列。"
    - "滚动数组若从左向右覆盖，可能把本行刚刚算出的左值当成上一行。"
  guidingQuestions:
    - "LCS 与 LIS 分别比较的是几条序列？"
    - "为什么相等时要看左上角而不是正上方？"
  prepPrompt: "请孩子讲 ABC 与 AC 的表格，说明答案为什么是 2。"
externalRefs:
  - title: "OI Wiki：最长公共子序列"
    url: "https://oi-wiki.org/dp/basic/#lcs"
---

:::story
两份星图日志删掉一些字符后可能变成同一串。星仔要找保留顺序的最长公共部分。
:::

## 一、先把最小例子算在纸上

ABCBDAB 与 BDCABA 的 LCS 长度是 4，例如 BCBA。相等时使用左上角加一；不等时不能斜着加，只能从上或左继承。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="LCS 四句话"}
结论：公共子序列保持两串原顺序。
原因：末尾字符只有相等或不等两类。
例子：A 与 A 的长度是 1，A 与 B 的长度是 0。
确认：二维表只依赖上一行时可以滚动覆盖。
:::

## 三、跟着敲一敲

:::code-demo{title="二维 LCS 长度" ttsSummary="末尾字符相等就让左上角加一，否则取上方和左方的较大值。"}
```cpp
#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int dp[505][505] = {};
    for (int i = 1; i <= (int)a.size(); i++) {
        for (int j = 1; j <= (int)b.size(); j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    cout << dp[a.size()][b.size()] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用两排字母卡片，只允许删除、不允许调换顺序。洛谷 P1439 会把排列 LCS 化成 LIS，数据范围到 10^5，本课二维表不能直接提交。
:::

## 四、星图小结

> 本课单独把 LCS 从 LIS 中拆开，并用最小表格演示斜向转移。
