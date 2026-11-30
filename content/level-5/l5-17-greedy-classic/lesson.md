---
id: "l5-17-greedy-classic"
level: 5
order: 17
type: "lesson"
title: "只看眼前的智慧（上）：排队接水与区间活动选择模型"
subtitle: "掌握竞赛出镜率最高的两大贪心模型——“短作业优先”与“按结束时间最早排序”！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K08-GREEDY"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（贪心两大王牌排序模板）"
  applyScene: "遇到等待时间最小化按耗时升序排；遇到互不重叠最多活动按结束时间升序排！"
devcppSkills:
  - "用结构体 + 自定义普通 cmp 排序，15 行搞定排队接水与区间活动调度"
parentGuide:
  summary: "贪心算法 80% 以上的竞赛题都围绕几个经典母模型变化而来！今天先吃透最核心的两大母模型：① 排队接水（打水慢的人放最后，减少后面全部人的总等待时间）；② 活动选择（在一间礼堂里塞进最多场不冲突的活动，绝不是选开始最早或时长最短的，而是**选结束时间最早的**！）。"
  commonPitfalls:
    - "区间活动选择最容易错选成‘按开始时间排’或‘按时长最短排’——用 1 组极小反例就能瞬间推翻它们（比如一场从 0 到 24 点霸占全天的活动最早开始，却让你只能看 1 场！）。"
  guidingQuestions:
    - "为什么礼堂安排最多不重叠活动时，每次挑‘结束时间最早’的活动一定最划算？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：想在礼堂一天内安排尽量多场互不冲突的讲座，为什么不能“按开始时间最早”排序，而必须“按结束时间最早”排序？（结论→原因→举出 0~24 点霸占全天反例→再确认）"
externalRefs:
  - title: "OI Wiki：贪心经典问题"
    url: "https://oi-wiki.org/basic/greedy/"
  - title: "洛谷 B3930 [GESP202312 五级] 烹饪问题"
    url: "https://www.luogu.com.cn/problem/B3930"
---

:::story
数论秘境塔里只有一台饮水机，却排着 5 个水壶大小不同的小舰长；隔壁礼堂今天有 10 场科幻讲座，时间互相重叠，**星仔** 想尽可能多听几场！今天我们解锁贪心界最负盛名的 **两大经典排程模型**！
:::

## 一、金字塔原理：贪心两大王牌母模型

:::thinking-card{model="PYRAMID" title="金字塔原理：背熟这两大排序贪心，横扫半壁竞赛贪心题！"}
### 模型 1：排队接水（最小化总等待时间）
- **贪心策略**：**接水时间短的人排前面**（按接水耗时 `t[i]` **升序排序**）！
- **微调交换法秒证**：如果耗时长的排在前面，后面全部 $(n - 1)$ 个人都要多干等他很久；把耗时短的放前面，被累加放大最多次的数最小，总等待时间必然全局最小！

### 模型 2：区间活动选择（一间教室安排最多互不冲突活动）
- **贪心策略**：**按活动的结束时间 `end` 从小到大排序**！
- **为什么不是“开始最早”？** 反例：`[1, 100]` 最早开始，但它霸占了全场，不如选 `[2, 5]`、`[6, 10]`、`[11, 20]` 听 3 场！
- **为什么“结束最早”必最优？** 越早结束，留给后面挑选活动的**剩余空闲时间越多**，绝不吃亏！
- **执行**：维护上一场选中活动的结束时间 `lastEnd`，依次扫每个活动：只要 `act[i].start >= lastEnd`，立刻选中它并更新 `lastEnd = act[i].end`！
:::

## 二、跟着敲一敲：礼堂最多活动安排器（15 分钟）

打开小熊猫 C++，新建 `l5_17_activity.cpp`：

:::code-demo{title="经典区间活动选择贪心模板（l5_17_activity.cpp）" ttsSummary="请看屏幕上的代码，定义包含开始和结束时间的 Activity 结构体，按结束时间升序排序，维护上一场选中活动的结束时间 lastEnd，贪心选出最多互不重叠的活动数量。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

struct Activity {
    int start, finish;
};

const int MAXN = 100005;
Activity act[MAXN];

bool cmpAct(const Activity &a, const Activity &b) {
    if (a.finish != b.finish) return a.finish < b.finish;
    return a.start < b.start;
}

int main() {
    int n = 0;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> act[i].start >> act[i].finish;

    sort(act, act + n, cmpAct);

    int cnt = 0;
    int lastFinish = -1;
    for (int i = 0; i < n; i++) {
        if (act[i].start >= lastFinish) {
            cnt++;
            lastFinish = act[i].finish;
        }
    }

    cout << cnt << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以和孩子聊一个有趣的延伸——2023 年 12 月 GESP 五级真题《烹饪问题》(B3930) 用的是“按位贪心”（从二进制最高位第 30 位往第 0 位贪心试探，因为 $2^k$ 比后面所有低位加起来还要大，高位能取 `1` 一定优先取 `1`！），这也是贪心思维在位运算里的炫酷变身！
:::

## 三、星图小结与口诀

> **排队接水短在前，等待放大最省钱；区间选多按结束，越早腾空越自由；高阶还有按位贪，高位能 1 绝不留！**

点击下方进入 **30 分钟闯关练习** 吧！
