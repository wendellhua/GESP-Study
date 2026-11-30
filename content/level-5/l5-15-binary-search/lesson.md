---
id: "l5-15-binary-search"
level: 5
order: 15
type: "lesson"
title: "猜数字的最高境界（上）：有序数组二分查找与防死循环模板"
subtitle: "告别 O(n) 傻找，O(log n) 闪电定位“第一个 >= x”与“最后一个 <= x”且永不死循环！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K05-BSEARCH"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（二分闭区间防死循环万能模板）"
  applyScene: "固定使用 [L, R] 闭区间 + 独立 ans 变量记录可行解，彻底消灭 l = mid 死循环烦恼！"
devcppSkills:
  - "熟练默写“找第一个 >= x”和“找最后一个 <= x”的无死循环二分模板，并了解 STL lower_bound"
parentGuide:
  summary: "二分查找（Binary Search）是 GESP 五级到 CSP-S 最常写错却又最好拿分的算法！为什么很多人写二分容易死循环？因为他们把边界缩成 l = mid 却忘了 mid 向上取整！本课教孩子一套竞赛界最稳、绝对 0 死循环的‘闭区间 + ans 记录法’，以后写二分百发百中！"
  commonPitfalls:
    - "二分查找的铁前提是数组必须**有序（单调不降或单调不升）**！乱序数组不能直接二分（必须先 sort）！"
    - "计算中点推荐写 `int mid = l + (r - l) / 2;`，彻底避免 `(l + r)` 相加超出 `int` 上限溢出！"
  guidingQuestions:
    - "如果一个有序数组里有 100 万个数，最多比较几次就能确定数字 `x` 在不在里面？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：用二分查找在有序数组里找目标数时，为什么推荐写 `mid = l + (r - l) / 2` 而不是 `(l + r) / 2`？（结论→原因→举个 l=15亿、r=18亿相加爆 int 的例子→再确认）"
externalRefs:
  - title: "OI Wiki：二分查找"
    url: "https://oi-wiki.org/basic/binary-search/"
  - title: "洛谷 B3929 [GESP202312 五级] 小杨的幸运数"
    url: "https://www.luogu.com.cn/problem/B3929"
---

:::story
数论秘境塔的档案柜按编号从小到大整齐排着 **100 万份**档案！**比特狗** 要查 10 万次某个编号在不在柜子里——如果每次从第 1 份挨个翻，1000 亿次直接超时！**星仔** 想起数学加油站 M04“对半切西瓜”的绝招：**每次直接翻最中间，一刀扔掉一半！**
:::

## 一、MECE 逻辑树：绝对零死循环的“闭区间 + `ans` 记录”万能模板

很多新手写二分一不小心就写出死循环！只要死守下面这套 **“闭区间 `[L, R]` + 独立变量 `ans`”** 模板，每次 `l = mid + 1` 或 `r = mid - 1` 严格缩小区间，**数学上 100% 保证绝不死循环！**

:::thinking-card{model="MECE" title="MECE 逻辑树：两种高频边界查找模板（前提：数组已升序有序！）"}
1. **找第一个 `>= target` 的下标**（等价于 STL `lower_bound`）：
   ```cpp
   int l = 0, r = n - 1, ans = -1;
   while (l <= r) {
       int mid = l + (r - l) / 2;
       if (a[mid] >= target) {
           ans = mid;       // 先把可行解记下来！
           r = mid - 1;     // 继续往左边找有没有更靠前的！
       } else {
           l = mid + 1;     // 太小了，答案一定在右边！
       }
   }
   ```
2. **找最后一个 `<= target` 的下标**：
   - 只需把条件改成 `if (a[mid] <= target)` → `ans = mid; l = mid + 1;`（继续往右边找更靠后的！），`else r = mid - 1;`！
:::

## 二、跟着敲一敲：十万次有序查找 + 统计某数出现次数（15 分钟）

想知道有序数组中数字 `x` 一共出现了多少次？只需找 **“第一个 `>= x` 的位置 `L`”** 和 **“最后一个 `<= x` 的位置 `R`”**，如果找到且 `a[L] == x`，出现次数瞬间算出：**`R - L + 1`**！

:::code-demo{title="零死循环二分查找与频次统计（l5_15_bsearch.cpp）" ttsSummary="请看屏幕上的代码，封装了找第一个大于等于目标值的 firstGE 函数和找最后一个小于等于目标值的 lastLE 函数，用闭区间加 ans 记录法在 O(log n) 时间内完成精确查询。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 100005;
int a[MAXN];

int firstGE(int n, int target) {
    int l = 0, r = n - 1, ans = -1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= target) { ans = mid; r = mid - 1; }
        else l = mid + 1;
    }
    return ans;
}

int lastLE(int n, int target) {
    int l = 0, r = n - 1, ans = -1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] <= target) { ans = mid; l = mid + 1; }
        else r = mid - 1;
    }
    return ans;
}

int main() {
    int n = 0, q = 0;
    cin >> n >> q;
    for (int i = 0; i < n; i++) cin >> a[i];   // 假设输入已升序有序
    while (q--) {
        int x = 0;
        cin >> x;
        int L = firstGE(n, x);
        int R = lastLE(n, x);
        if (L == -1 || a[L] != x) cout << 0 << endl;
        else cout << (R - L + 1) << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子记住一个顺手彩蛋——在 `<algorithm>` 中，C++ 也内置了现成的二分函数 `lower_bound(a, a + n, x) - a`（返回第一个 `>= x` 的下标）和 `upper_bound(a, a + n, x) - a`（返回第一个 `> x` 的下标），但**手写二分模板必须烂熟于心**，因为下节课的“二分答案”只能靠手写！
:::

## 三、星图小结与口诀

> **二分前提须有序，中点 `l + (r - l) / 2` 防溢出；闭区间配 `ans` 记，左移 `mid + 1` 右 `mid - 1`；永不死循环，$O(\log n)$ 稳如山！**

点击下方进入 **30 分钟闯关练习** 吧！
