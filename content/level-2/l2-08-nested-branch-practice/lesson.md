---
id: "l2-08-nested-branch-practice"
level: 2
order: 8
type: "lesson"
title: "多层分支综合实战：数字黑洞与三数重排逻辑"
subtitle: "结合 max/min、变量交换与 while 模拟攻克 495 数字黑洞真题"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L2-K06-NEST-IF"
  - "L2-K08-MAX-MIN"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（不用数组也能给三个数排序！）"
  applyScene: "面对 2023 年 9 月二级压轴真题《数字黑洞》，一步步把复杂游戏拆解成清晰小步骤"
devcppSkills:
  - "不依赖数组，仅用 max/min 或 3 次 if 交换将三个数从小到大排好序"
parentGuide:
  summary: "本课用数学史上超级有趣的‘495 卡普雷卡尔数字黑洞’（也是 2023 年 9 月 GESP 二级真实编程考题 B3866！），帮孩子把拆数位、三数排序、max/min 和 while 循环融会贯通！"
  commonPitfalls:
    - "如果不小心输入本来就是 495，应该变换 0 次（所以用 while (n != 495) 而不是 do-while！）。"
    - "给三个数 a, b, c 排大小时，最不容易出错的法宝是：最大值 mx = max(a, max(b, c))，最小值 mn = min(a, min(b, c))，中间值 mid = a + b + c - mx - mn！"
  guidingQuestions:
    - "如果已经知道了三个数的总和、最大值和最小值，怎么用一道减法直接算出中间那个数？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：已知三个数 `a, b, c`，为什么 `mid = a + b + c - mx - mn` 一定等于排在中间的那个数？（结论→原因→举个 3, 5, 2 的例子→再确认）"
externalRefs:
  - title: "洛谷 B3866 [GESP202309 二级] 数字黑洞"
    url: "https://www.luogu.com.cn/problem/B3866"
---

:::story
齿轮逻辑谷深处藏着一个神秘的数学黑洞——**`495`**！不管你随便想一个各位不全相同的三位数（比如 `352`），把它的三个数字重排成**最大三位数**（`532`）减去**最小三位数**（`235`）得到 `297`，再重复做下去：`972-279=693` → `963-369=594` → `954-459=495`——最后**全都会被吸进 495 黑洞**！今天我们要用代码亲手模拟这个宇宙奇观！
:::

## 一、不用数组也能给 3 个数排大小的两大绝招

GESP 二级还没学数组，怎么把三个数字 `a, b, c` 排成 `最大 mx ≥ 中间 mid ≥ 最小 mn`？

### 绝招 A：总和减极值神技（1 行算中间数，零脑细胞损耗！）
1. 最大值：`int mx = max(a, max(b, c));`
2. 最小值：`int mn = min(a, min(b, c));`
3. **中间值**：`int mid = a + b + c - mx - mn;`（三个数加起来，扔掉最大的和最小的，剩下的就是中间那个！）

### 绝招 B：3 次 `if` 冒泡比较法（用多层分支思维！）
```cpp
if (a > b) swap(a, b);   // 保证 a <= b
if (a > c) swap(a, c);   // 保证 a 是最小的
if (b > c) swap(b, c);   // 保证 b <= c，全部排好！
```
（小惊喜：`swap(a, b)` 也藏在 `<algorithm>` 工具箱里，一行就能交换两个变量！）

:::thinking-card{model="STAR" title="破案四步卡：拆解 GESP 二级真题《数字黑洞》"}
- **S（已知）**：一个各位不全相同的三位数 `n`（例如 `352`）。
- **T（目标）**：输出经过多少次“最大减最小”变换后首次变成 `495`。
- **A（行动）**：只要 `while (n != 495)`：① 拆出百十个位 `a, b, c`；② 求出 `mx, mid, mn`；③ 拼出 `big = mx*100 + mid*10 + mn` 与 `small = mn*100 + mid*10 + mx`；④ 更新 `n = big - small; steps++;`。
- **R（核验）**：手测 `352` 应输出 `4`；测 `495` 本身应输出 `0`！
:::

## 二、跟着敲一敲：495 数字黑洞模拟器（15 分钟）

打开小熊猫 C++，新建 `l2_08_blackhole.cpp`，运行后可以随便输入各种三位数看它几步掉进黑洞：

:::code-demo{title="495 数字黑洞模拟器（l2_08_blackhole.cpp）" ttsSummary="请看屏幕上的代码，只要三位数 n 不等于 495，就在 while 循环里拆出百十个位，利用 max、min 与总和减极值求出大中小三个数字，拼出最大数减去最小数并累加变换步数。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n = 0;
    cin >> n;

    int steps = 0;
    while (n != 495) {
        int a = n / 100;
        int b = n / 10 % 10;
        int c = n % 10;

        int mx = max(a, max(b, c));
        int mn = min(a, min(b, c));
        int mid = a + b + c - mx - mn;

        int big = mx * 100 + mid * 10 + mn;
        int small = mn * 100 + mid * 10 + mx;

        n = big - small;
        steps++;
    }

    cout << steps << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以让孩子在循环里临时加一句 `cout << big << " - " << small << " = " << n << endl;`，输入自己的生日组合（如 `718`、`521`），亲眼看着屏幕一步步滑向 `495`，孩子一定会觉得数学和编程酷毙了！提交洛谷 `B3866` 前记得删掉那行调试打印哦。
:::

## 三、星图小结与口诀

> **三数排序真轻松，极值相加总和减；大数拼完减小数，只要不等四九五，循环模拟一步清！**

点击下方进入 **30 分钟闯关练习**，再把洛谷二级真题 `B3866 数字黑洞` 收入囊中吧！
