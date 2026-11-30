---
id: "l4-11-sort-bubble-select"
level: 4
order: 11
type: "lesson"
title: "排队整理大师（上）：内/外排序、冒泡排序与选择排序"
subtitle: "用交互排序动画实验室亲眼看懂冒泡与选择排序每一步，吃透四级必考排序原理！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K06-SORT-ALGO"
  - "L4-K06-COMPLEXITY"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE 逻辑树 · 冒泡 vs 选择核心差异）"
  applyScene: "对比每趟怎么选出最值、交换次数多少以及稳定还是不稳定"
devcppSkills:
  - "手写带提前终止优化的冒泡排序与选择排序完整 C++11 代码"
parentGuide:
  summary: "排序算法是 GESP 四级的重中之重！先分清内排序（全在内存里排，如冒泡/选择/插入）与外排序（数据大到内存装不下、要借硬盘分批归并）；再通过下面酷炫的「排序动画实验室」，让孩子亲眼看着柱状图一步步排好序，再也不靠死背两层循环下标！"
  commonPitfalls:
    - "冒泡排序内层边界一定要写 j < n - 1 - i（因为每趟比较的是 a[j] 和 a[j+1]，如果写 j < n 会越界访问 a[n]！）。"
    - "冒泡排序只交换相邻元素且仅当严格大于 > 时交换，是**稳定排序**；选择排序跨越很远把最小值换过来，可能把相同的数先后顺序换反，是**不稳定排序**！"
  guidingQuestions:
    - "长度为 6 的数组用冒泡排序，第 1 趟结束后，哪一个数字一定已经稳稳站到了最右边 a[5] 的位置？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：冒泡排序和选择排序时间复杂度都是 $O(n^2)$，它们的**交换次数**有什么明显区别？（结论→原因→举个每趟最多只换 1 次的选择排序例子→再确认）"
externalRefs:
  - title: "OI Wiki：冒泡排序与选择排序"
    url: "https://oi-wiki.org/basic/bubble-sort/"
  - title: "洛谷 B4041 [GESP202409 四级] 区间排序"
    url: "https://www.luogu.com.cn/problem/B4041"
---

:::story
体育课排队啦！6 名小舰长身高乱糟糟地站成一排 `[38, 15, 52, 24, 15, 45]`。**阿尔法导师** 吹响哨子：“不用现成的 `sort()`，今天我们要亲手造出两种经典排序机器——**冒泡排序**和**选择排序**！”
:::

## 一、先认两个大概念：内排序 vs 外排序

- **内排序（Internal Sorting）**：全部待排数据能一次性放进**电脑内存（RAM）**中完成的排序（我们学的冒泡、选择、插入、归并、快排都属于内排序）。
- **外排序（External Sorting）**：数据实在太庞大（比如几十 GB 的全网日志），内存一次装不下，必须借助**硬盘外存**分批读入排序再合并！

## 二、排序动画实验室：亲眼看懂冒泡与选择！

点击下方 **`SortStepViz` 排序动画实验室**，分别切换 **冒泡排序** 和 **选择排序**，点「自动演示」或「单步前进」，仔细观察两个数字 `15` 以及右上角**比较次数**和**交换次数**的变化：

:::viz{name="SortStepViz" preset="bubble"}
:::

## 三、MECE 逻辑树：冒泡排序 vs 选择排序核心对比

:::thinking-card{model="MECE" title="MECE 逻辑树：两强对比一目了然"}
1. **冒泡排序（Bubble Sort）**：
   - **动作**：像水底泡泡往上冒——每趟从左到右**两两比较相邻元素**，左边大就交换，每趟把**当前最大值**推到最右端归位！
   - **提前结束优化**：如果某一趟全程 `0` 次交换（`swapped == false`），说明已经彻底有序，立刻 `break`！（最好情况时间复杂度降到 $O(n)$！）
   - **稳定性**：**稳定排序**（相同元素从不互相跨越！）。
2. **选择排序（Selection Sort）**：
   - **动作**：每轮 `i` 在右边未排序区扫一遍，只记住**最小值的下标 `minIdx`**，整轮结束**最多只交换 1 次** `swap(a[i], a[minIdx])`！
   - **特点**：交换次数极少（最多 $n - 1$ 次），但无论数据原本多整齐，比较次数永远约 $n(n-1)/2$ 次；且跨距交换会打乱相同值先后顺序 → **不稳定排序**！
:::

## 四、跟着敲一敲：手写冒泡排序与选择排序函数（15 分钟）

打开小熊猫 C++，新建 `l4_11_sort1.cpp`，把两种排序各自封装成干净的函数：

:::code-demo{title="手写冒泡排序与选择排序（l4_11_sort1.cpp）" ttsSummary="请看屏幕上的代码，分别封装了带提前结束标记的冒泡排序 bubbleSort 和每轮找最小下标一步交换的选择排序 selectionSort，并在主函数演示对数组排序。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;   // 一趟零交换，提前收工！
    }
}

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) swap(a[i], a[minIdx]);
    }
}

int main() {
    int a[6] = {38, 15, 52, 24, 15, 45};
    bubbleSort(a, 6);
    for (int i = 0; i < 6; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以问孩子一个 GESP 四级单选高频真题：“如果把序列 `{5, 5, 2}` 用选择排序升序排列，第 1 轮交换后，原本排在前面的那个红 `5` 会跑到哪里？”——它会和 `2` 跨距交换跳到蓝 `5` 的后面！一秒钟就彻底理解什么叫“不稳定排序”啦！
:::

## 五、星图小结与口诀

> **内存排完内排序，借盘分批外排序；冒泡相邻大往右，一趟无换早收工；选择每轮找最小，跨距一换不稳定！**

点击下方进入 **30 分钟闯关练习**，再挑战 2024 年 9 月四级真题 `B4041 区间排序` 吧！
