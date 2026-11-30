---
id: "l5-14-divide-quick-sort"
level: 5
order: 14
type: "lesson"
title: "分而治之（下）：快速排序、基准划分与最坏退化分析"
subtitle: "掌握不用额外大数组的原地分治快排，彻底记住“归并 vs 快排”全部考级对比考点！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K07-DIVIDE"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（归并排序 vs 快速排序终极对比）"
  applyScene: "清晰区分两者在最坏时间、额外空间、稳定性以及基准选错退化条件上的全部差异"
devcppSkills:
  - "默写取中间值 pivot = a[(l + r) / 2] 的双指针快速排序，防有序数组退化成 O(n^2)"
parentGuide:
  summary: "快速排序（Quick Sort）是历史上实际运行速度最快的通用排序之一！与归并‘先分再合’不同，快排是‘先挑一个基准值 pivot，把小的扔左边、大的扔右边（原地划分），再分别排左右两边’！重点记住：如果傻傻总选第一个元素当基准，遇上已经排好序的数组就会退化成 $O(n^2)$，而选中间位置或随机元素当基准就能稳住 $O(n \\log n)$！"
  commonPitfalls:
    - "五级必考稳定性对比：归并排序**稳定**，快速排序**不稳定**！"
    - "快排最好/平均时间复杂度 $O(n \\log n)$，最坏退化为 **$O(n^2)$**；不需要归并的 $O(n)$ 大数组，只需平均 $O(\\log n)$ 的递归栈空间！"
  guidingQuestions:
    - "为什么如果快排每次固定选最左边的数当基准值，遇到一个原本已经从小到大排好序的数组反而跑得最慢？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：归并排序和快速排序都是分治算法，它们在**稳定性、最坏时间复杂度和额外空间复杂度**上有哪些关键区别？（结论→原因→逐项列出对比表→再确认）"
externalRefs:
  - title: "OI Wiki：快速排序"
    url: "https://oi-wiki.org/basic/quick-sort/"
---

:::story
归并排序虽然稳如泰山，却要额外多花一整份 `tmp[]` 数组空间！今天 **阿尔法导师** 请出另一位分治传奇——**快速排序（Quick Sort）**：“找一位身高居中的队长当**基准（Pivot）**，喊一声『比队长矮的站左边，比队长高的站右边！』，原地分完两队再各自递归，不用额外开大数组照样快如闪电！”
:::

## 一、MECE 逻辑树：快速排序 vs 归并排序终极对比（必背！）

:::thinking-card{model="MECE" title="MECE 逻辑树：五级分治双雄考纲全对比"}
| 对比维度 | 归并排序（Merge Sort） | 快速排序（Quick Sort） |
| --- | :---: | :---: |
| **分治顺序** | 先无脑对半劈，**回溯时拉链合并** | **先按基准值原地划分左右**，再各自递归 |
| **平均时间复杂度** | $O(n \log n)$ | **$O(n \log n)$**（常数极小，实战超快） |
| **最坏时间复杂度** | **$O(n \log n)$（永不退化！）** | **$O(n^2)$**（每次基准选到极值时退化！） |
| **辅助空间复杂度** | $O(n)$（需额外辅助数组） | 平均 **$O(\log n)$**（递归调用栈，最坏 $O(n)$） |
| **是否稳定？** | **稳定 ✅** | **不稳定 ❌** |
:::

### 怎么避免快速排序退化成 $O(n^2)$？
只要**不要傻傻固定选最左端 `a[l]` 当基准**，改成选**中间位置 `int pivot = a[(l + r) / 2]`** 或**随机位置**当基准，遇上有序/逆序数组也能瞬间切得均匀，稳稳 $O(n \log n)$！

## 二、跟着敲一敲：防退化中值双指针快速排序（15 分钟）

打开小熊猫 C++，新建 `l5_14_quicksort.cpp`，记住这套竞赛中最短、最稳、绝不死循环的 Hoare 双指针快排模板：

:::code-demo{title="中值基准双指针快速排序标准模板（l5_14_quicksort.cpp）" ttsSummary="请看屏幕上的代码，选取区间中点元素作为基准值 pivot，用左右指针 i 和 j 相向扫描把不小于 pivot 的放右边、不大于 pivot 的放左边，然后递归排序左右两个子区间。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

const int MAXN = 100005;
int a[MAXN];

void quickSort(int l, int r) {
    if (l >= r) return;
    int pivot = a[l + (r - l) / 2];   // 取中点防有序退化！
    int i = l, j = r;
    while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) {
            swap(a[i], a[j]);
            i++;
            j--;
        }
    }
    if (l < j) quickSort(l, j);
    if (i < r) quickSort(i, r);
}

int main() {
    int n = 0;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    quickSort(0, n - 1);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：快排思想还有一个超级神奇的副产品——**快速选择（Quick Select）**，求十万个数里的第 `k` 小值，每次划分后只需钻进包含 `k` 的那**一半**继续找，另一半直接扔掉，平均时间竟然快到线性 **$O(n)$**！
:::

## 三、星图小结与口诀

> **快排分治先划分，小扔左来大扔右；中点随机选基准，防退平方保 $O(n \log n)$；原地省空间不稳，归并稳定最坏稳！**

点击下方进入 **30 分钟闯关练习** 吧！
