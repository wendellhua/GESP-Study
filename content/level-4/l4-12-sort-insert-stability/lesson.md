---
id: "l4-12-sort-insert-stability"
level: 4
order: 12
type: "lesson"
title: "排队整理大师（下）：插入排序、排序稳定性与 std::sort"
subtitle: "用理扑克牌学会插入排序，彻底吃透三大排序对比表与结构体自定义比较函数！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K06-SORT-ALGO"
  - "L4-K06-COMPLEXITY"
  - "L4-K03-STRUCT"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP 表达法 · 讲透排序稳定性）"
  applyScene: "讲清为什么学生按总分排序时，稳定排序能保留同分同学原本的学号先后次序"
devcppSkills:
  - "手写插入排序，并掌握 std::sort 搭配普通 bool cmp(const Student &a, const Student &b) 排序结构体"
parentGuide:
  summary: "本课集齐四级官方要求的全部三大基础排序（冒泡、选择、插入），并顺势教会竞赛中最常用的标准库 `std::sort`（用普通比较函数 cmp，严守 2026 四级考纲不考匿名函数 Lambda 的规范！）。"
  commonPitfalls:
    - "插入排序条件必须是 `while (j >= 0 && a[j] > key)`（严格大于 `>`！）；如果写成 `>=`，会把相等元素也往右挪，瞬间破坏稳定性！"
    - "写 `std::sort(a, a + n, cmp)` 的比较函数 `cmp(a, b)` 时，相等元素必须返回 `false`（严格弱序），千万不能写 `>=` 或 `<=`！"
  guidingQuestions:
    - "冒泡、选择、插入这三种排序里，哪两种是稳定排序？哪一种在数据“几乎已经排好序”时快到飞起？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在冒泡、选择、插入三种基础排序中，哪两种是稳定排序？什么是排序稳定性？（结论→原因→举个同分同学名字先后不乱的例子→再确认）"
externalRefs:
  - title: "OI Wiki：插入排序与排序稳定性"
    url: "https://oi-wiki.org/basic/insertion-sort/"
  - title: "洛谷 B3959 [GESP202403 四级] 做题"
    url: "https://www.luogu.com.cn/problem/B3959"
---

:::story
星仔打扑克牌时总是左手握着已经排好序的牌，右手每摸起一张新牌 `key`，就从右往左比，把比 `key` 大的牌统统往右挪一格，然后把 `key` 稳稳插进空位——**阿尔法导师** 鼓掌道：“你刚才顺手用出来的，就是大名鼎鼎的 **插入排序（Insertion Sort）**！”
:::

## 一、排序动画实验室：切换到「插入排序」观察摸牌过程！

:::viz{name="SortStepViz" preset="insertion"}
:::

## 二、三大基础排序全景对比表（四级必背送分表！）

| 排序算法 | 核心思想 | 最坏时间 | 最好时间 | 额外空间 | **是否稳定？** | 最佳适用场景 |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| **冒泡排序** | 相邻两两比，大数右冒 | $O(n^2)$ | $O(n)$ (加优化) | $O(1)$ | **稳定 ✅** | 教学直观、近乎有序 |
| **选择排序** | 每轮找最小下标换 1 次 | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **不稳定 ❌** | 元素搬运代价极大时 |
| **插入排序** | 摸新牌插入左侧有序区 | $O(n^2)$ | **$O(n)$** | $O(1)$ | **稳定 ✅** | **小规模或基本有序数据极快！** |

:::thinking-card{model="PREP" title="PREP 表达法：一句话记住稳定排序名单"}
- **口诀：“冒插稳，选择不稳！”**（冒泡、插入都是稳定排序；选择排序跨距交换，不稳定！）
- **什么是稳定？** 如果排序前“小明（95 分）”排在“小红（95 分）”前面，按成绩排完序后，**所有同分的人依然保持原来的先后顺序**，就是稳定排序！
:::

## 三、跟着敲一敲：手写插入排序 + `std::sort` 结构体多关键字排序（15 分钟）

当数据量达到 $n = 10^5$ 时，$O(n^2)$ 会超时，考场直接召唤 `<algorithm>` 里的 **`std::sort`**（速度 $O(n \log n)$），再配一个清晰的普通比较函数 `cmp`（**注意：四级不写 Lambda 匿名函数！**）：

:::code-demo{title="手写插入排序与结构体多关键字 sort（l4_12_insert_sort.cpp）" ttsSummary="请看屏幕上的代码，前半段实现了手写插入排序函数 insertionSort，后半段示范了用普通比较函数 cmp 搭配 std::sort 对学生结构体按总分降序、语文降序、学号升序排序。"}
```cpp
#include <iostream>
#include <algorithm>
#include <string>
using namespace std;

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {   // 严格大于 > 保证稳定！
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

struct Student {
    int id;
    string name;
    int total;
};

// 标准普通比较函数：总分高的排前面；同分时学号小的排前面！
bool cmpStudent(const Student &a, const Student &b) {
    if (a.total != b.total) return a.total > b.total;
    return a.id < b.id;
}

int main() {
    int nums[5] = {9, 4, 7, 4, 2};
    insertionSort(nums, 5);
    for (int i = 0; i < 5; i++) cout << nums[i] << " ";
    cout << endl;

    Student cls[3] = {{2, "Bob", 280}, {1, "Alice", 280}, {3, "Cindy", 295}};
    sort(cls, cls + 3, cmpStudent);
    for (int i = 0; i < 3; i++) {
        cout << cls[i].id << " " << cls[i].name << " " << cls[i].total << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以提醒孩子 `std::sort(a, a + n)` 是“左闭右开”区间（如果是 `1..n` 存数据，要写 `sort(a + 1, a + n + 1)`！），而且 `std::sort` 本身是不稳定排序，如果想保持稳定性可以用 `<algorithm>` 里的 `stable_sort` 或在 `cmp` 中把原始下标 `id` 当最后决胜条件！
:::

## 四、星图小结与口诀

> **插入摸牌往左挪，严格大于保稳定；冒插稳定选不稳，额外空间全 $O(1)$；大数据用 `std::sort`，写好普通 `cmp` 秒多键！**

点击下方进入 **30 分钟闯关练习**，再挑战 2024 年 3 月四级真题 `B3959 做题` 与 `B3928 田忌赛马` 吧！
