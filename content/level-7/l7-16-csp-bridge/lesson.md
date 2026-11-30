---
id: "l7-16-csp-bridge"
level: 7
order: 16
type: "review"
title: "CSP-J 衔接：先看 n 再写算法"
subtitle: "GESP 可多次提交，CSP 复赛没有实时分数"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K03-GRAPH-TRAV"
  - "L7-K02-DP-2D"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "用数据范围决定能不能使用平方算法"
devcppSkills:
  - "为自己的程序设计极小、极大和重复边界"
parentGuide:
  summary: "衔接课训练的是赛制差异和数据范围反射，不额外增加新算法。"
  commonPitfalls:
    - "看到熟悉模板就不看数据范围。"
    - "只测试样例，不测试 n=1、不可达和重复输入。"
  guidingQuestions:
    - "n=100000 时为什么不能直接写二重循环？"
    - "没有实时分数时，自己至少要准备哪三类边界？"
  prepPrompt: "请用破案四步卡说明 1000 和 100000 两个规模的不同选择。"
externalRefs:
  - title: "OI Wiki：复杂度"
    url: "https://oi-wiki.org/basic/complexity/"
---

:::story
星仔习惯提交后立刻看分。阿尔法导师提醒：CSP 复赛提交后没有实时反馈，所以进考场前要先算时间预算。
:::

## 一、先把最小例子算在纸上

n=1000 时 n² 是 10^6，通常可以；n=100000 时 n² 是 10^10，不能通过。此时应寻找 O(n log n) 或线性做法，并自己准备空图、单点和重复边。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="迁移四步"}
S：读 n、m 和时限。
T：选择能在预算内完成的模型。
A：先写可证明的朴素版本，再替换慢循环。
R：自己构造边界，不依赖实时评测。
:::

## 三、跟着敲一敲

:::code-demo{title="判断平方算法是否安全" ttsSummary="当 n 不超过 5000 时认为平方算法安全，否则输出 NO。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    long long n = 0;
    cin >> n;
    cout << (n <= 5000 ? "YES" : "NO") << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子先口算 n²，再决定是否打开编辑器。
:::

## 四、星图小结

> 衔接课训练的是赛制差异和数据范围反射，不额外增加新算法。
