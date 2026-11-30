---
id: "l5-13-divide-merge-sort"
level: 5
order: 13
type: "lesson"
title: "分而治之（上）：归并排序原理、稳定 O(n log n) 与逆序对"
subtitle: "把十万个数一劈两半再有序拉链合并，兼顾 O(n log n) 极速、稳定排序与求逆序对神技！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K07-DIVIDE"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（分治三步曲：分 → 治 → 合）"
  applyScene: "把归并排序清清楚楚拆成“切两半 → 各自排好 → 双指针拉链合并”三步结构"
devcppSkills:
  - "默写手写归并排序 mergeSort(l, r)，顺手一行统计十万级数组的逆序对总数"
parentGuide:
  summary: "四级学的冒泡/插入/选择都是 $O(n^2)$，面对 10 万个数就超时啦！今天学的**归并排序（Merge Sort）**完美演绎了‘分而治之（Divide and Conquer）’思想：不管数据多乱，最坏情况也稳稳保持 **$O(n \\log n)$** 且是**稳定排序**，唯一的代价是需要 $O(n)$ 辅助数组！"
  commonPitfalls:
    - "合并两段有序数组时，左边比较条件必须写 `a[i] <= a[j]`（带等号 `<=`！），这样相同值优先取左边的，归并排序才是严格稳定排序！"
    - "顺手求逆序对时：当发现 `a[i] > a[j]`，说明左半段从 `i` 到 `mid` 的所有元素全都大于 `a[j]`，一次性 `invCnt += (mid - i + 1)`！答案记得开 `long long`！"
  guidingQuestions:
    - "为什么归并排序的递归树一共有大约 $\\log_2 n$ 层，而每一层合并总共花费 $O(n)$ 时间，合起来正好是 $O(n \\log n)$？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：归并排序在合并左右两段有序数组时，为什么判断条件写 `a[i] <= a[j]` 就能保证它是**稳定排序**？（结论→原因→举个左右各有一个 5 时优先把左边 5 放进临时数组的例子→再确认）"
externalRefs:
  - title: "OI Wiki：归并排序"
    url: "https://oi-wiki.org/basic/merge-sort/"
---

:::story
要把 10 万张成绩单排好序，一个人冒泡要排到天黑！**阿尔法导师** 一声令下：“把成绩单从中间**一劈两半**分给两个助手，助手再劈成四份……等每个人手里只剩 1 张牌（天然有序！）时，再像**拉衣服拉链**一样两两合并起来！”——这就是分治算法的王者：**归并排序（Merge Sort）**！
:::

## 一、金字塔原理：分治算法三步曲

:::thinking-card{model="PYRAMID" title="金字塔原理：分治（Divide & Conquer）= 分 + 治 + 合"}
对区间 `[l, r]` 执行归并排序：
1. **分（Divide）**：若 `l >= r` 直接返回（1 个元素已经有序！）；否则取中点 `mid = (l + r) / 2`，把区间一分为二成 `[l, mid]` 和 `[mid + 1, r]`；
2. **治（Conquer）**：递归把左半边排好 `mergeSort(l, mid)`，递归把右半边排好 `mergeSort(mid + 1, r)`；
3. **合（Combine · 双指针拉链合并）**：左指针 `i = l`、右指针 `j = mid + 1`，谁小就把谁放进辅助数组 `tmp[]`（相等时用 **`a[i] <= a[j]`** 优先取左边，保证**稳定排序**！），最后把 `tmp[l..r]` 拷回 `a[l..r]`！

**核心性能指标（五级客观题必背！）**：
- 时间复杂度：最好、平均、最坏**永远稳稳 $O(n \log n)$**！
- 空间复杂度：**$O(n)$**（需要等长辅助数组 `tmp[]`）！
- 稳定性：**稳定排序 ✅**！
:::

## 二、附赠竞赛神技：归并顺手 $O(n \log n)$ 算逆序对！

还记得 L4 用冒泡算逆序对是 $O(n^2)$、面对 10 万个数会超时吗？在归并合并那一行，只要出现 **`a[i] > a[j]`**：
因为左半段 `[i .. mid]` 已经从小到大排好序了，所以 `a[i], a[i+1], ..., a[mid]` 全都严格大于 `a[j]`——一口气加上 **`invCnt += (mid - i + 1);`**，0.03 秒就能算出十万个数的逆序对总数！

## 三、跟着敲一敲：归并排序 + 逆序对计数模板（15 分钟）

打开小熊猫 C++，新建 `l5_13_mergesort.cpp`：

:::code-demo{title="归并排序与 O(n log n) 逆序对计数模板（l5_13_mergesort.cpp）" ttsSummary="请看屏幕上的代码，通过递归将数组不断对半拆分，再用双指针和辅助数组 tmp 完成稳定有序合并，并在右半元素更小时一次性累加 mid 减 i 加 1 统计全部逆序对。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 100005;
int a[MAXN], tmp[MAXN];
long long invCnt = 0;   // 逆序对最多约 n*(n-1)/2 ≈ 5*10^9，必须用 long long！

void mergeSort(int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(l, mid);
    mergeSort(mid + 1, r);

    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) {          // <= 保证归并排序是稳定排序！
            tmp[k++] = a[i++];
        } else {
            tmp[k++] = a[j++];
            invCnt += (mid - i + 1); // 左边剩余的 mid - i + 1 个数都大于 a[j]！
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int p = l; p <= r; p++) a[p] = tmp[p];
}

int main() {
    int n = 0;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    mergeSort(0, n - 1);
    cout << "逆序对总数: " << invCnt << endl;
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以拿 4 张扑克牌 `[4, 1, 3, 2]` 陪孩子在桌上按归并树演一遍：拆成 `[4, 1]` 和 `[3, 2]` → 各排好成 `[1, 4]`（1 对）和 `[2, 3]`（1 对）→ 拉链合并成 `[1, 2, 3, 4]`（2 对），总计 `1 + 1 + 2 = 4` 对逆序对，与冒泡交换次数完全吻合！
:::

## 四、星图小结与口诀

> **分治三步分治合，归并拉链稳又快；最好最坏全 $O(n \log n)$，代价辅助 $O(n)$ 空间；小于等于保稳定，右小即加 `mid - i + 1`！**

点击进入 **30 分钟闯关练习** 吧！
