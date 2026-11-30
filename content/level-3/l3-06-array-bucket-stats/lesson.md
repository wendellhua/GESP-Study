---
id: "l3-06-array-bucket-stats"
level: 3
order: 6
type: "lesson"
title: "桶计数与数组标记：春游点名与频率统计"
subtitle: "用数组下标当编号“对号入座”，1 行代码搞定去重、查缺席与最高频统计"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K05-ARR-APP"
  - "L3-K05-ARR-BASIC"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（每人一个专属小桶）"
  applyScene: "给每个学号分配唯一布尔桶 arrived[id]，把全班同学不重不漏切成‘已到达’和‘未到达’两堆"
devcppSkills:
  - "用 bool visited[MAXN] 做存在性标记、用 int cnt[MAXN] 做频次桶统计"
parentGuide:
  summary: "‘桶思想’是信息学竞赛最惊艳的一维数组应用之一！把数组的下标直接当成‘学号/数字本身’，里面存 true/false 表示来没来、存整数表示出现了几次——像 2023 年 6 月三级真题《春游》(B3842)，用桶标记 15 行代码秒杀！"
  commonPitfalls:
    - "桶数组的大小一定要大于等于‘可能出现的最大数值 + 1’，而不是数据个数 n！"
    - "在《春游》真题里，别忘了特判‘如果所有同学都到了，要输出 N’这个关键出口！"
  guidingQuestions:
    - "如果一个调皮的同学连续报了 5 次自己的学号 0，我们把 arrived[0] = true 执行 5 次，会不会把学号 0 算错成来了 5 个人？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在春游点名（有人可能重复报号）时，为什么用一个 `bool arrived[1005]` 桶数组就能轻松找出所有没来的同学？（结论→原因→举个 3 人报 0 0 0 的例子→再确认）"
externalRefs:
  - title: "洛谷 B3842 [GESP202306 三级] 春游"
    url: "https://www.luogu.com.cn/problem/B3842"
---

:::story
春游集合啦！班上有 $N$ 位同学（学号 `0` 到 `N-1`），大家纷纷报出自己的学号，但有几个调皮鬼故意重复报了好多遍自己的号码！**星仔** 怎么才能瞬间找出**哪些学号没来**、并且按从小到大排好队报给老师呢？请出数组界的神级技巧——**桶标记法**！
:::

## 一、什么是“桶（Bucket）”思想？

想象在操场上排开 $N$ 个贴着学号 `0, 1, 2, ..., N-1` 的小桶：
- **布尔标记桶 `bool arrived[MAXN]`**：每听见学号 `x` 报到，就把 `x` 号桶贴上“已到”标签：**`arrived[x] = true;`**！（哪怕他调皮报 100 次，桶里依然只是 `true`，天然去重！）
- **频次计数桶 `int cnt[MAXN]`**：每看见一个数字 `x`（比如 `0~100` 的得分），就往 `x` 号桶里扔一颗豆子：**`cnt[x]++;`**！最后从头扫一遍，哪个桶豆子最多谁就是“众数（出现最多次的数）”！

:::thinking-card{model="MECE" title="切蛋糕法则：点名结束只有两种互斥结局！"}
扫完 `0` 到 `N-1` 号小桶统计没来的人时，别漏掉“全员到齐”的特殊情况：
- **结局 1（有人缺席）**：依次从小到大输出所有 `arrived[i] == false` 的学号 `i`（用空格隔开）；
- **结局 2（全员到齐，`missingCnt == 0`）**：按题目规定直接输出总人数 **`N`**！
:::

## 二、跟着敲一敲：真题《春游点名器》（`B3842`）（15 分钟）

打开小熊猫 C++，新建 `l3_06_outing.cpp`，一气呵成 AC 2023 年 6 月 GESP 三级官方真题：

:::code-demo{title="GESP 三级真题：春游点名器（l3_06_outing.cpp）" ttsSummary="请看屏幕上的代码，用全局布尔桶数组 arrived 记录每个学号是否报到，读完所有 M 次报号后，按从小到大扫描 0 到 N 减 1 输出缺席学号，如果全部到齐则输出 N。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 1005;
bool arrived[MAXN];   // 全局 bool 数组默认全部为 false

int main() {
    int N = 0, M = 0;
    cin >> N >> M;

    for (int i = 0; i < M; i++) {
        int id = 0;
        cin >> id;
        arrived[id] = true;   // 重复报号也丝毫不受影响！
    }

    int missing = 0;
    for (int i = 0; i < N; i++) {
        if (!arrived[i]) {
            if (missing > 0) cout << " ";
            cout << i;
            missing++;
        }
    }

    if (missing == 0) {
        cout << N;
    }
    cout << endl;
    return 0;
}
```
:::

:::warning
**桶数组大小大坑**：桶数组的长度取决于**“要装进去的数字本身最大是多少”**！比如有 5 个数，但数值可能大到 `10000`，桶数组就必须开到 `10005`（而不是 `5`！），如果数值高达 $10^9$ 就不能直接用普通数组开桶（那要等 L7 哈希表解决！）。
:::

:::parent-only
**家长陪伴提示**：今天可以顺便让孩子体会一下“桶排序”的萌芽——因为我们是从小到大扫描桶号 `0..N-1` 的，所以输出缺席同学编号时**根本不用再排序**，天生就已经从小到大排好队啦！
:::

## 三、星图小结与口诀

> **下标就是身份证，桶里记来或记次；重复报号不怕乱，从零扫桶自带序；数组大小看值域，全员到齐别忘判！**

点击进入 **30 分钟闯关练习**，再上洛谷拿下 `B3842 春游` 吧！
