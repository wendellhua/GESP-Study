---
id: "l7-12-hash-stl"
level: 7
order: 12
type: "lesson"
title: "unordered_map：单词出现次数"
subtitle: "平均 O(1) 查询，但不保证遍历顺序"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K05-HASH-APP"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR）"
  applyScene: "确定键、值和查询，再选择哈希容器"
devcppSkills:
  - "使用 unordered_map 完成计数"
parentGuide:
  summary: "本课把理论哈希落到 STL，并明确平均复杂度和无序性。"
  commonPitfalls:
    - "要求按字典序输出全部键时，unordered_map 的遍历顺序不可用。"
    - "把 map 和 unordered_map 的复杂度都记成 O(1) 是不准确的。"
  guidingQuestions:
    - "为什么查询没出现过的单词会得到 0？"
    - "什么时候应改用 map 而不是 unordered_map？"
  prepPrompt: "请用破案四步卡说明 apple 被计数两次的过程。"
externalRefs:
  - title: "洛谷 P1102 A-B 数对"
    url: "https://www.luogu.com.cn/problem/P1102"
---

:::story
星仔不再手写抽屉，C++ 的 unordered_map 已经把拉链封装好。他只需要说出键是单词、值是次数。
:::

## 一、先把最小例子算在纸上

apple、banana、apple 三次插入后，apple 的值是 2。容器遍历顺序可能是 banana 先输出，所以题目要求顺序时不能依赖它。

## 二、破案四步卡（STAR）

:::thinking-card{model="STAR" title="计数四步"}
S：每个单词是 key。
T：查询某个单词的次数。
A：count[word]++。
R：缺席的 key 会得到 0。
:::

## 三、跟着敲一敲

:::code-demo{title="unordered_map 单词计数" ttsSummary="把每个单词作为键并加一，查询不存在的单词时结果为零。"}
```cpp
#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    unordered_map<string, int> count;
    for (int i = 0; i < n; i++) {
        string word;
        cin >> word;
        count[word]++;
    }
    string query;
    cin >> query;
    cout << count[query] << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：让孩子多次运行遍历输出，观察顺序可能变化。
:::

## 四、星图小结

> 本课把理论哈希落到 STL，并明确平均复杂度和无序性。
