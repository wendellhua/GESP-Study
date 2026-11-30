---
id: "l8-15-optimization-toolkit"
level: 8
order: 15
type: "lesson"
title: "前缀和：把重复区间求和变成减法"
subtitle: "一次预处理，每次询问 O(1)"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K08-OPTIMIZATION"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "区分预处理、询问和边界"
devcppSkills:
  - "编写一维前缀和"
parentGuide:
  summary: "本课用区间和把优化讲成可见的减法。"
  commonPitfalls:
    - "prefix[r]-prefix[l] 少加了第 l 项。"
    - "询问很多时仍每次从 l 加到 r。"
  guidingQuestions:
    - "为什么要减去 l-1 而不是 l？"
    - "前缀和适合静态数组还是频繁改值？"
  prepPrompt: "请用切蛋糕法则说明前缀和、堆和剪枝各解决什么重复。"
externalRefs:
  - title: "OI Wiki：前缀和"
    url: "https://oi-wiki.org/basic/prefix-sum/"
---

:::story
星仔要回答很多区间和。导师让他先写累计账本。
:::

## 一、先把最小例子算在纸上

数组 1 2 3 4 5 的前缀是 0 1 3 6 10 15。第 2 到 4 项之和是 10-1=9。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="优化三刀"}
- 重复求和用前缀和。
- 动态最小值可用堆。
- 搜索中不可能的分支要剪掉。
:::

## 三、跟着敲一敲

:::code-demo{title="区间和" ttsSummary="先构造前缀和，再用右端点减去左端点前一项。"}
```cpp
#include <iostream>
using namespace std;
int main(){int n,q;cin>>n>>q;long long prefix[100005]={};for(int i=1;i<=n;i++){long long x;cin>>x;prefix[i]=prefix[i-1]+x;}while(q--){int l,r;cin>>l>>r;cout<<prefix[r]-prefix[l-1]<<endl;}return 0;}
```
:::

:::parent-only
**家长陪伴提示**：用累计零花钱账本查询某一周的花费。
:::

## 四、星图小结

> 本课用区间和把优化讲成可见的减法。
