---
id: "l4-09-recurrence-1d"
level: 4
order: 9
type: "lesson"
title: "多米诺骨牌倒下！一维递推：爬楼梯与 Recamán 数列"
subtitle: "学会从“最后一步怎么走过来”反推递推公式，攻克 2024 年 12 月真题《Recamán》(B4068)！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K05-RECURRENCE"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR 模型 · 推递推式四步法）"
  applyScene: "先定 f[i] 含义，再看到达第 i 阶的最后一步，最后配初始值与 long long 循环推进"
devcppSkills:
  - "用一维数组实现顺推计算，并结合布尔桶数组实现 Recamán 数列判重递推"
parentGuide:
  summary: "递推算法不仅是 GESP 四级的核心算法考点，更是六级动态规划（DP）的亲爸爸！今天用‘爬楼梯每次走 1 阶或 2 阶’让孩子彻底悟透‘站在终点往回看最后一步’的推导心法，再实战 2024 年 12 月四级真题《Recamán 数列》(B4068)！"
  commonPitfalls:
    - "爬楼梯/斐波那契数列增长极快：f[50] 就已经超过 200 亿爆掉 int 了！递推数组务必开 long long！"
    - "做 Recamán 数列（n <= 3000）时，数列的中间值可能涨到 10000 以上，用来判重的 bool used[] 桶数组要开够大（如 50005）！"
  guidingQuestions:
    - "星仔每次只能跨 1 级或 2 级台阶，他要想踩上第 10 级台阶，最后一步只能是从哪两级台阶跨上来的？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：如果每次能上 1 级或 2 级台阶，为什么登上第 `n` 级台阶的方案数一定满足 `f[n] = f[n-1] + f[n-2]`？（结论→原因→举个 n=4 的例子→再确认）"
externalRefs:
  - title: "洛谷 B4068 [GESP202412 四级] Recamán"
    url: "https://www.luogu.com.cn/problem/B4068"
---

:::story
星舰基地有一座 40 级台阶的瞭望塔，**星仔** 每次可以跨 **1 级** 或者 **2 级**台阶，一共有多少种不同的走法？用手指头数到第 10 级就晕了，可一旦看懂 **“退后看最后一步”** 的递推魔法，3 行循环就能瞬间算出第 40 级的精确答案！
:::

## 一、推递推公式的万能心法：“站在终点，看最后一步！”

:::thinking-card{model="STAR" title="STAR 模型：4 步轻松拿下任意一维递推题"}
- **S（给状态起清晰定义）**：设 `f[i]` 表示“走到第 `i` 级台阶一共有多少种不同走法”。
- **T（站在第 `i` 级往回看最后一步）**：要踏上第 `i` 级，只有**两条互不重叠（MECE！）的来路**：
  - 从第 `i - 1` 级跨 1 步上来 → 有 `f[i - 1]` 种；
  - 从第 `i - 2` 级跨 2 步上来 → 有 `f[i - 2]` 种！
  - 因此递推关系式瞬间诞生：**`f[i] = f[i - 1] + f[i - 2]`**！
- **A（填好头两张骨牌初始值）**：`f[1] = 1`（走 1），`f[2] = 2`（1+1 或 2），然后 `for (int i = 3; i <= n; i++)` 顺推！
- **R（防溢出核验）**：斐波那契增长很快，`f[45]` 就超 `int` 了，一律开 **`long long f[MAXN]`**！
:::

## 二、跟着敲一敲：2024 年 12 月四级真题《Recamán 数列》（`B4068`）（15 分钟）

Recamán 数列递推规则超有趣：
- $a_1 = 1$；
- 对第 $k$ 项（$k \ge 2$）：如果 $a_{k-1} - k > 0$ **且**这个数之前**没在数列中出现过**，则 $a_k = a_{k-1} - k$；否则 $a_k = a_{k-1} + k$！
- 最后把前 $n$ 项（$n \le 3000$）从小到大排序输出！

打开小熊猫 C++，新建 `l4_09_recaman.cpp`：

:::code-demo{title="GESP 四级真题：Recamán 递推数列（l4_09_recaman.cpp）" ttsSummary="请看屏幕上的代码，用全局数组 a 存放递推数列，并用布尔桶数组 used 记录哪些正整数已经出现过，从第 2 项顺推到第 n 项，最后调用 sort 升序输出。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

const int MAXN = 3005;
const int MAXV = 50005;
int a[MAXN];
bool used[MAXV];   // 布尔桶标记已经出现过的数列值

int main() {
    int n = 0;
    cin >> n;

    a[1] = 1;
    used[1] = true;
    for (int k = 2; k <= n; k++) {
        int cand = a[k - 1] - k;
        if (cand > 0 && !used[cand]) {
            a[k] = cand;
        } else {
            a[k] = a[k - 1] + k;
        }
        used[a[k]] = true;
    }

    sort(a + 1, a + n + 1);   // 下节课我们还要亲手剖析排序算法！
    for (int i = 1; i <= n; i++) {
        if (i > 1) cout << " ";
        cout << a[i];
    }
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以再给孩子加一个小思考题：“如果星仔变成弹簧鞋，每次可以跨 **1 级、2 级或 3 级**台阶，那走到第 `i` 级的递推公式是什么？需要填几个初始值？”（`f[i] = f[i-1] + f[i-2] + f[i-3]`，初始 `f[1]=1, f[2]=2, f[3]=4`！）。孩子能自己举一反三，递推思维就彻底打通啦！
:::

## 三、星图小结与口诀

> **递推先定 `f[i]` 义，站在终点看末步；初始骨牌摆稳当，大数记得 `long long` 护；一维顺推像多米诺，六级 DP 提前铺！**

点击下方进入 **30 分钟闯关练习**，再上洛谷 AC 四级真题 `B4068 Recamán` 吧！
