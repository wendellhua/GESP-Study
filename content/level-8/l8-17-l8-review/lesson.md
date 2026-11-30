---
id: "l8-17-l8-review"
level: 8
order: 17
type: "review"
title: "八级复盘：五张选型卡"
subtitle: "计数、倍增、几何、生成树和最短路各留一个反例"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L8-K03-PASCAL"
  - "L8-K04-DOUBLING"
  - "L8-K06-MST"
  - "L8-K06-SHORTEST"
  - "L8-K08-OPTIMIZATION"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP）"
  applyScene: "用四句话讲清每张卡的适用边界"
devcppSkills:
  - "复算组合数与最短路样例"
parentGuide:
  summary: "复盘用反例而不是算法名单结束八级。"
  commonPitfalls:
    - "五张卡片背下来却说不出反例。"
    - "Floyd 与 Dijkstra 的代码互相复制。"
  guidingQuestions:
    - "哪一张卡片禁止负边？"
    - "哪一张卡片要求最终边数是 n-1？"
  prepPrompt: "请孩子抽一张卡片，用四句话讲规则和反例。"
externalRefs:
  - title: "CCF GESP 官网"
    url: "https://gesp.ccf.org.cn/"
---

:::story
毕业考前，星仔把八级算法收成五张卡片，每张卡片背面写一个反例。
:::

## 一、先把最小例子算在纸上

C(6,2)=15；2^10 mod 1000=24；生成树样例权值 3；负边不能交给 Dijkstra；区间和要用 prefix[r]-prefix[l-1]。

## 二、小小讲师四句话（PREP）

:::thinking-card{model="PREP" title="五张卡片"}
1. 顺序重要用排列，不重要用组合。
2. 指数很大用快速幂。
3. 叉积看转向和面积。
4. 连通最小代价才是生成树。
5. 非负边用 Dijkstra，全源小图可用 Floyd。
:::

## 三、跟着敲一敲

:::code-demo{title="复盘：再算一次组合数" ttsSummary="用杨辉三角重新计算 C(6,2)。"}
```cpp
#include <iostream>
using namespace std;
int main(){int n,k;cin>>n>>k;long long c[35][35]={};for(int i=0;i<=n;i++){c[i][0]=c[i][i]=1;for(int j=1;j<i;j++)c[i][j]=c[i-1][j-1]+c[i-1][j];}cout<<c[n][k]<<endl;return 0;}
```
:::

:::parent-only
**家长陪伴提示**：随机抽出一张卡片，要求孩子当场手算。
:::

## 四、星图小结

> 复盘用反例而不是算法名单结束八级。
