---
id: "l7-15-l7-review"
level: 7
order: 15
type: "review"
title: "七级复盘：十条真正会丢分的红灯"
subtitle: "用一张选型表区分 DP、BFS、泛洪和哈希"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-2D"
  - "L7-K02-DP-LIS-LCS"
  - "L7-K03-GRAPH-TRAV"
  - "L7-K04-FLOOD-FILL"
  - "L7-K05-HASH-APP"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "每条红灯都说出错误结果和修正动作"
devcppSkills:
  - "根据题面关键词选择模型"
parentGuide:
  summary: "复盘课把七级模型收成一张选型表，并用旧题重新手算。"
  commonPitfalls:
    - "复盘只背模板名，不写状态含义，考试换一层外壳就不会做。"
    - "十条红灯一次都想用上，反而没有针对本题选择模型。"
  guidingQuestions:
    - "看到同时蔓延应该联想到哪种 BFS？"
    - "看到两个字符串保持顺序应联想到 LIS 还是 LCS？"
  prepPrompt: "请孩子任选一条红灯，用四句话讲错例、原因、修正和检查。"
externalRefs:
  - title: "CCF GESP 官网"
    url: "https://gesp.ccf.org.cn/"
---

:::story
出征 180 分钟考试前，阿尔法导师不再讲新算法，而是逐条点亮七级最容易丢分的红灯。
:::

## 一、先把最小例子算在纸上

路线数看右和下；LIS 看一个序列的结尾；LCS 看两个序列的末尾；无权最短路用 BFS；同时蔓延用多源 BFS；计数查询用哈希。样例 1 7 3 5 的 LIS 是 3。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="十条红灯"}
1. sin 直接传入角度。
2. 浮点用双等号。
3. 无向边只存一端。
4. 图不标记访问。
5. BFS 出队才标记。
6. LIS 输出 dp[n]。
7. LCS 不等时斜向加一。
8. 区间 DP 初值设 0。
9. 对角线误作四连通。
10. 依赖 unordered_map 的遍历顺序。
:::

## 三、跟着敲一敲

:::code-demo{title="复盘题：再写一次 LIS" ttsSummary="复盘时重新计算以每个位置结尾的上升长度，并取全局最大值。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    int a[1005] = {}, dp[1005] = {}, ans = 0;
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
**家长陪伴提示**：盖住代码，只留题面，让孩子先说出该用哪一种模型。
:::

## 四、星图小结

> 复盘课把七级模型收成一张选型表，并用旧题重新手算。
