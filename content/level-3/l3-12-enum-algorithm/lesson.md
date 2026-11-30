---
id: "l3-12-enum-algorithm"
level: 3
order: 12
type: "lesson"
title: "枚举算法：不重不漏的地毯式搜查与范围剪枝"
subtitle: "系统掌握枚举三要素（对象、范围、条件），拿下三级真题《完全平方数》！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K04-ENUM"
  - "L3-K05-ARR-APP"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（枚举空间不重不漏！）"
  applyScene: "枚举数组中的无序数对 (i, j) 时，固定令 j = i + 1 起步，确保每对只查 1 次且一个不漏"
devcppSkills:
  - "熟练编写数组两两配对枚举（for i=0..n-1, for j=i+1..n-1）并结合 sqrt 校验"
parentGuide:
  summary: "枚举算法（俗称‘暴力穷举’）是信息学竞赛最基础也最常拿保底分甚至满分的算法！本课用 MECE 不重不漏思想讲清枚举三要素，并直接实操 2024 年 3 月三级官方真题《完全平方数》(B3957)。"
  commonPitfalls:
    - "枚举数组里‘不同的两个下标 (i, j)’时，内层如果写 j = 0 会把 (i, i) 自己配自己、且把 (1, 2) 和 (2, 1) 重复数两遍！必须写 j = i + 1！"
    - "要注意估算运算量：n <= 1000 时，两层枚举约 5×10^5 次（0.01 秒跑完）；但如果 n = 10^5，两层枚举就是 5×10^9 会超时！"
  guidingQuestions:
    - "班级有 5 位同学两两握手，为什么第 i 位同学只需要和编号比他大的同学（j = i + 1 到 n - 1）握手，就不会重复也不会漏？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在数组里枚举任意两个不同元素的和时，为什么内层循环写成 `for (int j = i + 1; j < n; j++)` 就能做到“不重不漏”？（结论→原因→举个 3 个数两两配对例子→再确认）"
externalRefs:
  - title: "OI Wiki：枚举"
    url: "https://oi-wiki.org/basic/enumerate/"
  - title: "洛谷 B3957 [GESP202403 三级] 完全平方数"
    url: "https://www.luogu.com.cn/problem/B3957"
---

:::story
比特密码城丢了一把黄金钥匙，保安决定派无人机把城里所有 1000 个角落逐一扫一遍——只要范围可控，**一个不漏、一个不重地全部检查一遍**，一定能找到真相！这就是计算机最硬核、最诚实的算法：**枚举算法（Enumeration）**！
:::

## 一、枚举算法的黄金三要素

设计任何一道枚举题，只需回答清楚 3 个问题：
1. **枚举对象是什么？**（比如：一个数字 `x`、一对数组下标 `(i, j)`、一个切分点 `cut`）
2. **枚举范围有多大？（先算量级防超时！）**
   - 记住竞赛黄金标尺：C++ 每秒大约能算 **$10^8$ 次**！
   - 当 $n \le 1000$ 时，双层枚举 $n \times (n-1) / 2 \approx 5 \times 10^5$ 次，闭着眼睛秒过！
3. **检验条件是什么？**（满足什么条件就算合法答案，计入 `ans++`？）

:::thinking-card{model="MECE" title="切蛋糕法则：数组两两配对如何绝不重复、绝不遗漏？"}
在长度为 `n` 的数组 `a[0..n-1]` 中选出**两个不同位置** `(i, j)`（$i < j$）：
- ❌ 错写：`for (int i = 0; i < n; i++) for (int j = 0; j < n; j++)` → 自己配了自己 `(i, i)`，而且 `(0, 1)` 和 `(1, 0)` 算了两次！
- ✅ **标准 MECE 写法**：
  ```cpp
  for (int i = 0; i < n; i++) {
      for (int j = i + 1; j < n; j++) {
          // 恰好覆盖全部 n*(n-1)/2 组无序下标对，不重不漏！
      }
  }
  ```
:::

## 二、跟着敲一敲：真题《完全平方数》（`B3957`）（15 分钟）

2024 年 3 月 GESP 三级官考真题：给定 $n$ 个非负整数 $a_1, \dots, a_n$（$1 \le n \le 1000$，$0 \le a_i \le 10^4$），请你统计有多少对下标 $(i, j)$（$i < j$）满足 **`a[i] + a[j]` 是一个完全平方数**！（注意 `0` 也是完全平方数：$0 \times 0 = 0$！）

打开小熊猫 C++，新建 `l3_12_square_pairs.cpp`：

:::code-demo{title="GESP 三级真题：完全平方数数对（l3_12_square_pairs.cpp）" ttsSummary="请看屏幕上的代码，它读入定长数组后，使用 j 从 i 加 1 开始的双层循环不重不漏枚举所有下标对，求出两数之和并用 sqrt 回乘验证是否为完全平方数。"}
```cpp
#include <iostream>
#include <cmath>
using namespace std;

const int MAXN = 1005;
int a[MAXN];

int main() {
    int n = 0;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];

    int ans = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int s = a[i] + a[j];
            int r = (int)sqrt(s);
            if (r * r == s) {
                ans++;
            }
        }
    }

    cout << ans << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺手问孩子一个细节——如果题目给的 `a[i]` 里有负数（如 `-3` 和 `1` 相加得 `-2`），上面 `sqrt(-2)` 就会出事！所以如果数据可能有负数，必须先加一句 `if (s < 0) continue;`！养成防御式编程习惯非常棒！
:::

## 三、星图小结与口诀

> **枚举三问先定好：对象、范围、检验条；两两配对 `j = i + 1`，不重不漏无烦恼；一秒亿次算量级，巧妙剪枝跑得飙！**

点击进入 **30 分钟闯关练习**，再上洛谷拿下 `B3957 完全平方数` 吧！
