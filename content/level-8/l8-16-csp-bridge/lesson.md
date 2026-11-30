---
id: "l8-16-csp-bridge"
level: 8
order: 16
type: "review"
title: "CSP-J/S 衔接：自己构造反例"
subtitle: "没有实时分数时，用极小、极大和断图测试"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K07-COMPLEXITY"
  - "L8-K06-SHORTEST"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "把正确性、复杂度和测试分成四步"
devcppSkills:
  - "识别一份解是否处理不连通"
parentGuide:
  summary: "衔接课强调自测和反例，不把 MAYBE 误写成已经连通。"
  commonPitfalls:
    - "只拍样例就认为 CSP 程序正确。"
    - "边数够 n-1 仍可能不连通，所以输出 MAYBE 而不是 YES。"
  guidingQuestions:
    - "为什么边数达到 n-1 还不能证明连通？"
    - "复赛至少要自测哪三类数据？"
  prepPrompt: "请用破案四步卡设计一个断图反例。"
externalRefs:
  - title: "OI Wiki：对拍"
    url: "https://oi-wiki.org/tools/judger/"
---

:::story
八级毕业后，星仔进入没有实时反馈的复赛。他必须自己证明程序。
:::

## 一、先把最小例子算在纸上

最小生成树至少测试一条连通样例和一张断图。最短路至少测试直达不是最优的样例。计数题至少测试 n=1。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="复赛四步"}
S：确认没有实时分数。
T：证明模型并估算复杂度。
A：实现最清晰的正确版本。
R：用极小、重复、断开和最大值测试。
:::

## 三、跟着敲一敲

:::code-demo{title="断图检测热身" ttsSummary="读入边数和点数，边数小于点数减一就输出 NO。"}
```cpp
#include <iostream>
using namespace std;
int main(){int n,m;cin>>n>>m;cout<<(m<n-1?"NO":"MAYBE")<<endl;return 0;}
```
:::

:::parent-only
**家长陪伴提示**：给孩子两张分离的点和一条多余边，讨论边数陷阱。
:::

## 四、星图小结

> 衔接课强调自测和反例，不把 MAYBE 误写成已经连通。
