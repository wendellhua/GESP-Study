---
id: "l7-18-l7-mock-exam"
level: 7
order: 18
type: "review"
title: "星际航路网终极试炼"
subtitle: "进入 180 分钟双套模拟卷，交卷后看知识块雷达图"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K02-DP-2D"
  - "L7-K03-GRAPH-TRAV"
  - "L7-K05-HASH-APP"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "用四步完成读题、建模、编码和复盘"
devcppSkills:
  - "在 Dev-C++ 中独立完成一套编程题"
parentGuide:
  summary: "本课是考试入口，正文不再扩展新算法。"
  commonPitfalls:
    - "模考时翻开课程模板逐行抄，无法发现自己是否真正会选模型。"
    - "交卷后只看总分，不记录错在哪一个知识块。"
  guidingQuestions:
    - "雷达图上的低分知识块应该回到哪一课？"
    - "热身题通过后，正式考试的第一步是什么？"
  prepPrompt: "请用破案四步卡说出今天模考的时间、目标和复盘方式。"
externalRefs:
  - title: "本平台七级模拟卷"
    url: "https://gesp.ccf.org.cn/"
---

:::story
航路网的终点不是再看一个模板，而是在限时环境里独立做出选择、判断和编程。
:::

## 一、先把最小例子算在纸上

第一套卷检查数学库、二维 DP、图和哈希；第二套卷更换数据但使用同一批知识块。交卷后优先复盘错题所属 kpId，而不是只看总分。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="模考四步"}
S：确认 180 分钟和 100 分结构。
T：客观题稳定，编程题分层。
A：先写状态或图的含义。
R：用雷达图回到对应课时。
:::

## 三、跟着敲一敲

:::code-demo{title="模考热身：三个数的最大值" ttsSummary="读入三个整数并输出最大值，用来检查输入输出状态。"}
```cpp
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int a = 0, b = 0, c = 0;
    cin >> a >> b >> c;
    cout << max(a, max(b, c)) << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：模考期间不要提示答案；结束后只问孩子错题属于哪一个模型。
:::

## 四、星图小结

> 本课是考试入口，正文不再扩展新算法。
