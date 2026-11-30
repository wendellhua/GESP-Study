---
id: "l2-06-math-toolbox"
level: 2
order: 6
type: "lesson"
title: "数学工具箱：abs、sqrt、max、min 与随机数 rand"
subtitle: "解锁 <cmath> 与 <algorithm> 高频函数，学会用 rand 生成指定区间随机数"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L2-K08-ABS-SQRT"
  - "L2-K08-MAX-MIN"
  - "L2-K08-RAND"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（三大头文件工具箱分类）"
  applyScene: "把常用数学函数按所属头文件整齐归类，上考场绝不漏写 #include"
devcppSkills:
  - "熟练引入 <cmath>、<algorithm>、<cstdlib>、<ctime> 调用标准数学和随机函数"
  - "注意 max/min 两参数必须同类型，rand() 搭配 srand(time(0)) 播撒随机种子"
parentGuide:
  summary: "本课覆盖 GESP 二级考纲中全部常用数学函数（abs、sqrt、max、min、rand/srand；按官纲不含三角/对数/指数）。学完这些现成工具，孩子以后求距离差、判完全平方数、比大小都能一行秒杀！"
  commonPitfalls:
    - "max(a, b) 要求两个参数类型完全一致！例如 max(int变量, long long变量) 会编译报错，需写成 max((long long)a, b)。"
    - "仅调用 rand() 而不调用 srand(time(0)) 时，每次重新运行生成的‘随机数’序列其实一模一样（伪随机数）。"
  guidingQuestions:
    - "如果想生成一个 1 到 6 之间的随机骰子点数，应该写 rand() % 6 还是 rand() % 6 + 1？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：想用 `rand()` 模拟掷 1 到 6 点的骰子，为什么必须写成 `rand() % 6 + 1` 而不能只写 `rand() % 6`？（结论→原因→举出余数范围 0~5 例子→再确认）"
externalRefs:
  - title: "洛谷 B4002 [GESP202406 二级] 平方之和"
    url: "https://www.luogu.com.cn/problem/B4002"
---

:::story
齿轮逻辑谷的工程车要测算两座雷达站的距离差、给随机抽奖机做 1~6 点骰子，还要判断一块地板是不是正方形！**星仔** 感叹：“每次都要自己写 `if` 算绝对值和找最大值太麻烦了！”**阿尔法导师** 递过来一只银色工具箱：“C++ 早就帮你造好了 5 件现成的数学魔法工具！”
:::

## 一、搭积木金字塔：5 大常用数学函数与头文件对照

:::thinking-card{model="PYRAMID" title="搭积木金字塔：按工具箱（头文件）记住 5 件法宝"}
用别人造好的工具前，先在顶部 `#include` 把对应工具箱搬过来：
:::

| 工具函数 | 所需头文件 | 作用与举例 | 避坑重点 |
| --- | :---: | --- | --- |
| **`abs(x)` / `fabs(x)`** | `<cmath>` / `<cstdlib>` | 求绝对值（把负号去掉）：`abs(-7) == 7`，`fabs(-3.5) == 3.5` | 整数用 `abs`，小数推荐 `fabs`（C++ `<cmath>` 也重载了 `abs`） |
| **`sqrt(x)`** | `<cmath>` | 求平方根：`sqrt(16) == 4.0`，`sqrt(25) == 5.0` | **参数 `x` 不能为负数**！返回 `double` 小数 |
| **`max(a, b)` / `min(a, b)`** | `<algorithm>` | 快速求两数较大值 / 较小值：`max(3, 9) == 9` | **两参数类型必须完全相同**！三数可嵌套 `max(a, max(b, c))` |
| **`rand()` / `srand(seed)`** | `<cstdlib>` + `<ctime>` | 生成伪随机整数（范围 `0 ~ RAND_MAX`） | 开头加 `srand(time(0));` 换种子，区间 `[L, R]` 公式：**`rand() % (R - L + 1) + L`** |

### 巧用 `sqrt` 判断完全平方数（防浮点精度坑！）
怎么判断正整数 `m` 是不是某个整数的平方（如 `25 = 5×5`）？
```cpp
int r = (int)sqrt(m);
if (r * r == m) { /* m 是完全平方数！*/ }
```
*为什么不直接比 `sqrt(m) == (int)sqrt(m)`？* 因为小数可能有 `4.999999999` 的微小误差，用整数回乘验证 `r * r == m` 最稳妥（或者检查 `r` 附近即可）！

## 二、跟着敲一敲：多功能数学实验室（15 分钟）

打开小熊猫 C++，新建 `l2_06_math.cpp`，一次试遍 5 大数学函数：

:::code-demo{title="5 大数学工具与随机骰子（l2_06_math.cpp）" ttsSummary="请看屏幕上的代码，引入了 cmath、algorithm、cstdlib 和 ctime 头文件，依次演示了绝对值、三数最大值、平方根判完全平方数，以及模拟掷 1 到 6 点随机骰子。"}
```cpp
#include <iostream>
#include <cmath>
#include <algorithm>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    int a = -12, b = 25, c = 9;
    cout << "绝对值 |a| = " << abs(a) << endl;
    cout << "三数最大值 = " << max(a, max(b, c)) << endl;
    cout << "三数最小值 = " << min(a, min(b, c)) << endl;

    int r = (int)sqrt(b);
    cout << "sqrt(25) = " << r << ", 是否完全平方: " << (r * r == b) << endl;

    // 播撒当前时间作为随机种子，模拟掷 3 次 1~6 点骰子
    srand((unsigned int)time(0));
    cout << "三次随机骰子: ";
    for (int i = 1; i <= 3; i++) {
        int dice = rand() % 6 + 1;   // 区间 [1, 6]
        cout << dice << " ";
    }
    cout << endl;
    return 0;
}
```
:::

:::warning
**随机区间万能公式记忆法**：想生成 `[L, R]` 之间的随机整数（含两端），一共有 `R - L + 1` 种可能，所以先 `% (R - L + 1)` 得到 `0 ~ (R - L)`，再整体 `+ L` 平移到 `[L, R]`！例如 `[10, 20]` 共有 11 个数：`rand() % 11 + 10`！
:::

:::parent-only
**家长陪伴提示**：今天可以和孩子把 `dice = rand() % 6 + 1;` 连续按 `F11` 运行 3 次，观察每次骰子点数都在变化；再把 `srand(...)` 注释掉跑 3 次，孩子会惊讶地发现“随机数居然每次都一模一样”——这就彻底懂了“伪随机数种子”的考点！
:::

## 三、星图小结与口诀

> **去负 `abs` 开方 `sqrt`，都在 `<cmath>` 工具盒；比大 `max` 比小 `min`，两数类型须对齐；随机区间记住它：`rand() % (R - L + 1) + L`！**

点击下方进入 **30 分钟闯关练习**，用 `sqrt` 思路秒杀洛谷二级真题 `B4002 平方之和` 吧！
