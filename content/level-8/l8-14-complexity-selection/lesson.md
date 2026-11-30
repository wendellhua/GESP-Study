---
id: "l8-14-complexity-selection"
level: 8
order: 14
type: "lesson"
title: "从数据范围倒推算法"
subtitle: "5000 内可平方，百万级找 n log n"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K07-COMPLEXITY"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "先算操作次数，再打开编辑器"
devcppSkills:
  - "根据 n 输出推荐复杂度"
parentGuide:
  summary: "本课把复杂度变成可执行的选型规则。"
  commonPitfalls:
    - "只记模板不记适用规模。"
    - "把 10^8 当成精确物理定律，忽略常数过大。"
  guidingQuestions:
    - "为什么 5000 的平方仍可能可以？"
    - "百万级数据为什么优先考虑排序或堆？"
  prepPrompt: "请用四句话给三个不同 n 选择算法。"
externalRefs:
  - title: "OI Wiki：复杂度"
    url: "https://oi-wiki.org/basic/complexity/"
---

:::story
星仔看到 n=100000，终于先口算而不是先写二重循环。
:::

## 一、先把最小例子算在纸上

100000 的平方是 10^10，超过常见一秒预算。n log n 大约是 1.7×10^6，可以接受。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="选型四句话"}
结论：范围决定算法。
原因：计算机每秒大约处理 10^8 次简单操作。
例子：100000 选择 NLOGN。
确认：还要留出常数和输入开销。
:::

## 三、跟着敲一敲

:::code-demo{title="复杂度推荐器" ttsSummary="n 不超过 5000 输出 SQUARE，不超过一百万输出 NLOGN，否则输出 LINEAR。"}
```cpp
#include <iostream>
using namespace std;
int main(){long long n;cin>>n;if(n<=5000)cout<<"SQUARE\n";else if(n<=1000000)cout<<"NLOGN\n";else cout<<"LINEAR\n";return 0;}
```
:::

:::parent-only
**家长陪伴提示**：出三个 n，让孩子先说算法族再写代码。
:::

## 四、星图小结

> 本课把复杂度变成可执行的选型规则。
