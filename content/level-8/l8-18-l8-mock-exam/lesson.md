---
id: "l8-18-l8-mock-exam"
level: 8
order: 18
type: "review"
title: "智慧巅峰殿终极试炼"
subtitle: "180 分钟双套模拟卷与毕业雷达图"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K07-COMPLEXITY"
  - "L8-K06-MST"
  - "L8-K06-SHORTEST"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "限时完成读题、证明、实现和复盘"
devcppSkills:
  - "独立完成一套八级编程题"
parentGuide:
  summary: "本课是考试入口和毕业诊断。"
  commonPitfalls:
    - "毕业卷只追求总分，不记录错题模型。"
    - "考试中临时更改已经正确的输入格式。"
  guidingQuestions:
    - "八级 60 分、80 分和 90 分，哪一个是合格，哪一个是免 CSP-J 一轮，哪一个才是跨级？"
    - "试炼结束后先看哪张诊断图？"
  prepPrompt: "请用破案四步卡说明今天不做新算法，只完成限时诊断。"
externalRefs:
  - title: "CCF GESP 官网"
    url: "https://gesp.ccf.org.cn/"
---

:::story
智慧巅峰殿的最后一关是限时试炼。星仔合上模板，只留下状态定义和测试清单。
:::

## 一、先把最小例子算在纸上

八级卷面仍是 15 道单选、10 道判断和 2 道编程。达标后用雷达图决定进入 CSP-J 复赛前还需补哪张卡片。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="毕业四步"}
S：180 分钟、100 分。
T：稳定客观题，分层完成编程。
A：先写正确性理由。
R：按知识块复盘。
:::

## 三、跟着敲一敲

:::code-demo{title="试炼前的最大值热身" ttsSummary="输出三个整数的最大值，确认输入输出正常。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;
int main(){int a,b,c;cin>>a>>b>>c;cout<<max(a,max(b,c))<<endl;return 0;}
```
:::

:::parent-only
**家长陪伴提示**：考试中不提示；结束后只讨论错题属于哪张卡片。
:::

## 四、星图小结

> 本课是考试入口和毕业诊断。
