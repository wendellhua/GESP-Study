---
id: "l5-16-binary-answer"
level: 5
order: 16
type: "lesson"
title: "猜数字的最高境界（下）：二分答案与单调性 check(mid)"
subtitle: "把“求最大值最小 / 最小值最大”的难题变成简单的判断题，秒杀竞赛高频大题！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K05-BANSWER"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（二分答案四步通关法）"
  applyScene: "确定答案上下界 [L, R] → 确认单调性 → 写 O(n) 检验函数 check(mid) → 套闭区间二分！"
devcppSkills:
  - "熟练编写 check(long long mid) 判定函数 + 二分答案求解最值问题"
parentGuide:
  summary: "‘二分答案（二分枚举法）’是 GESP 五级到 CSP-J 复赛最神奇、最提分的算法思维！直接正面算最优答案往往超级难，但如果我们反过来‘猜一个答案 mid，写个简单的 check(mid) 问问它行不行’，只要可行性具备单调性（小的都行、大的都不行），用 30 次二分就能把 10^9 范围里的唯一最优解精准逼出来！"
  commonPitfalls:
    - "一定要确认答案满足**单调性**（例如：锯片调得越低砍下的木头越多，调得越高砍下的木头越少 → 答案呈现 1,1,1,...,1,0,0,0 的分界线！）。"
    - "二分答案的 check(mid) 里统计总和（如砍下的总木头长度）经常超过 int 上限，必须用 `long long`！"
  guidingQuestions:
    - "要从森林里砍出至少 M 米木头，锯片高度 H 调得越高，砍下来的木头总量会变多还是变少？这说明它有没有单调性？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么在“砍树求最高锯片高度 H”这类题里，我们可以用**二分答案**在 $O(n \\log H)$ 时间内求出最优解？（结论→原因→讲清高度越高木头越少的单调性→再确认）"
externalRefs:
  - title: "OI Wiki：二分答案"
    url: "https://oi-wiki.org/basic/binary-search/#%E4%BA%8C%E5%88%86%E7%AD%94%E6%A1%88"
---

:::story
星舰基地要建造新码头，森林里有 $n$ 棵大树（每棵高度 $h_i$ 最高可达 $10^9$），需要用一台可调高度的激光锯一刀水平切过所有树，把**切下来的树梢总长度凑够至少 $M$ 米**！为了保护森林，要求把激光锯的高度 $H$ 调得**越高越好**！高度范围高达 10 亿，怎么一秒找到最完美的 $H$？请出五级王牌神技——**二分答案**！
:::

## 一、STAR 模型：4 步把“最优化难题”变“简单判断题”！

:::thinking-card{model="STAR" title="STAR 模型：二分答案万能 4 步曲"}
只要看到题目问 **“最多能有多大 / 最少需要多少 / 最大值的最小值”**，立刻启动二分答案：
- **S（定答案范围 `[L, R]`）**：激光锯高度最低 `L = 0`，最高 `R = 最高那棵树的高度 maxH`。
- **T（确认单调性！）**：锯片调得越矮，切下的木头越多（肯定够 `M`）；锯片调得越高，切下的木头越少（超过临界值就不够了！）→ 呈现清晰的 `行, 行, ..., 行 | 不行, 不行` 分界线！
- **A（写超级简单的 `bool check(long long H)`）**：
  - 假设高度定成 `H`，扫一遍全部 $n$ 棵树累加 `max(0LL, h[i] - H)`，看总和是不是 `>= M`！
- **R（套闭区间二分找“最后一个行的 H”）**：
  - `if (check(mid)) { ans = mid; l = mid + 1; }`（可行！记录下来，试试把锯片再调高点！）
  - `else { r = mid - 1; }`（太高不够木头了，把锯片调低！）
  - 总时间仅为 **$O(n \log(\max H))$**，10 万棵树 30 轮瞬间秒杀！
:::

## 二、跟着敲一敲：经典二分答案《激光锯砍树保护森林》（15 分钟）

打开小熊猫 C++，新建 `l5_16_banswer.cpp`：

:::code-demo{title="二分答案经典实战：激光锯最高高度（l5_16_banswer.cpp）" ttsSummary="请看屏幕上的代码，先编写 check 函数统计激光锯在高度 H 时切下的总木头长度是否达到 M，再用闭区间加 ans 记录法在 0 到最大树高之间二分出可行的最大高度。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

const int MAXN = 100005;
long long h[MAXN];
int n = 0;
long long M = 0;

bool check(long long cutH) {
    long long wood = 0;
    for (int i = 0; i < n; i++) {
        if (h[i] > cutH) wood += (h[i] - cutH);
        if (wood >= M) return true;   // 提前达标直接返回，既提速又防溢出！
    }
    return wood >= M;
}

int main() {
    cin >> n >> M;
    long long maxH = 0;
    for (int i = 0; i < n; i++) {
        cin >> h[i];
        maxH = max(maxH, h[i]);
    }

    long long l = 0, r = maxH, ans = 0;
    while (l <= r) {
        long long mid = l + (r - l) / 2;
        if (check(mid)) {
            ans = mid;       // 可行！尝试调得更高！
            l = mid + 1;
        } else {
            r = mid - 1;     // 不够木头，必须调低！
        }
    }

    cout << ans << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天这招“二分答案（把求解题转化为 `check(mid)` 判断题）”是 CSP-J 复赛第三题和 GESP 五级编程压轴题的常客！重点检查孩子是否把 `wood` 和 `l, r, mid` 全部开成了 `long long`！
:::

## 三、星图小结与口诀

> **最值难题正面难，反手二分猜答案；先验单调定上下，再写 `check` 判行否；求最大时可行往右逼，求最小时可行往左缩！**

点击下方进入 **30 分钟闯关练习**，再挑战一道经典的“切绳子二分答案”题吧！
