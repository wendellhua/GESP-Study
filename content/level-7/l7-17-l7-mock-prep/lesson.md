---
id: "l7-17-l7-mock-prep"
level: 7
order: 17
type: "review"
title: "180 分钟节奏：50、110、20"
subtitle: "先稳 50 分客观题，再分层完成两道编程题"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K05-HASH-APP"
  - "L7-K02-DP-2D"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "用四句话复述考场时间分配"
devcppSkills:
  - "统计客观题与编程题得分是否跨过 80"
parentGuide:
  summary: "本课训练考场节奏和 80 分目标，不引入新知识。"
  commonPitfalls:
    - "一开始死磕第二道编程题，导致客观题 50 分没有涂完。"
    - "最后不留时间检查 int 溢出和样例格式。"
  guidingQuestions:
    - "为什么部分分也值得先提交一个正确的慢版本？"
    - "80 分在七级备考中代表哪条衔接线？"
  prepPrompt: "请孩子用四句话讲 50、110、20 的时间安排。"
externalRefs:
  - title: "CCF GESP 考试说明"
    url: "https://gesp.ccf.org.cn/"
---

:::story
星仔把 180 分钟画成三段：前 50 分钟客观题，中间 110 分钟编程题，最后 20 分钟检查边界和 long long。
:::

## 一、先把最小例子算在纸上

客观题 30 分，两道编程题各 25 分，总分 80，正好跨过 CSP-J 免初赛参考线。若编程题只拿到部分分，也要先保证可编译和样例正确。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="考场四句话"}
结论：先拿稳的分。
原因：客观题每题只有 2 分，但总分为 50。
例子：30 加 25 加 25 等于 80。
确认：最后 20 分钟检查溢出、不可达和重复数据。
:::

## 三、跟着敲一敲

:::code-demo{title="判断总分是否达到 80" ttsSummary="把客观题和两道编程题的得分相加，大于等于 80 就输出 YES。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    int objective = 0, first = 0, second = 0;
    cin >> objective >> first >> second;
    cout << (objective + first + second >= 80 ? "YES" : "NO") << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用闹钟做一次 15 分钟客观题小模拟，练习涂卡速度。
:::

## 四、星图小结

> 本课训练考场节奏和 80 分目标，不引入新知识。
