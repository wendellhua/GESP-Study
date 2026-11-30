---
id: "l7-11-hash-theory"
level: 7
order: 11
type: "lesson"
title: "哈希表：抽屉编号与冲突"
subtitle: "哈希函数选桶，拉链法处理同一个桶里的多个钥匙"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K05-HASH-BASIC"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理）"
  applyScene: "把钥匙、抽屉和冲突分成三层"
devcppSkills:
  - "用手写取模桶统计整数出现次数"
parentGuide:
  summary: "本课把哈希从魔法数组还原成抽屉和拉链。"
  commonPitfalls:
    - "只比较桶号不比较原始 key，会把冲突元素算成同一个数。"
    - "负数取模在 C++ 中可能得到负下标，需要先修正。"
  guidingQuestions:
    - "冲突是哈希函数写错了吗？"
    - "为什么拉链法找到桶之后还要逐个比较？"
  prepPrompt: "请用搭积木金字塔讲 7 和 12 为什么会进同一个抽屉。"
externalRefs:
  - title: "OI Wiki：哈希表"
    url: "https://oi-wiki.org/ds/hash/"
---

:::story
星仔有很多登机牌，不能每查一张都翻完整箱。阿尔法导师给每个号码分配一个抽屉，同一抽屉里再用小链表串起来。
:::

## 一、先把最小例子算在纸上

桶数取 5 时，7 和 12 都落进 2 号桶，因为 7%5=2、12%5=2。这就是冲突。拉链法允许一个桶保存多把钥匙，查找仍从该桶开始。

## 二、搭积木金字塔（金字塔原理）

:::thinking-card{model="PYRAMID" title="哈希三层"}
1. 哈希函数把 key 变成桶号。
2. 不同 key 可能进入同一桶，称为冲突。
3. 拉链法在桶内逐个比较真正的 key。
:::

## 三、跟着敲一敲

:::code-demo{title="用取模桶统计一个数的出现次数" ttsSummary="把每个整数放进取模得到的桶中，查询时只扫描同一个桶。"}
```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int MOD = 10007;
    vector<int> buckets[MOD];
    int n = 0, x = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> x;
        buckets[(x % MOD + MOD) % MOD].push_back(x);
    }
    int query = 0;
    cin >> query;
    int count = 0;
    vector<int>& bucket = buckets[(query % MOD + MOD) % MOD];
    for (int value : bucket) if (value == query) count++;
    cout << count << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用 5 个杯子演示 7 和 12 落入同一杯，再逐张核对号码。
:::

## 四、星图小结

> 本课把哈希从魔法数组还原成抽屉和拉链。
