---
id: "l1-10-break-continue-debug"
level: 1
order: 10
type: "lesson"
title: "急刹车与跳栏杆：break、continue 与调试初体验"
subtitle: "彻底区分跳出与跳过，学会在小熊猫 C++ 中抓出隐藏 Bug"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L1-K04-CTRL"
  - "L1-K05-COMMENT"
  - "L1-K02-IDE"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（Bug 侦探排错法）"
  applyScene: "遇到循环结果不对或卡死时，按‘现象 S → 预期 T → 查初值/条件/步长 A → 修复验证 R’精准抓虫"
devcppSkills:
  - "准确运用 break 提前结束循环与 continue 跳过本轮"
  - "掌握打印中间变量与小熊猫 C++ 点击红点断点单步调试"
parentGuide:
  summary: "本课是 L1 最后一个新语法课！重点把 break（退赛散场）和 continue（跳栏杆进入下一轮）区分得一清二楚，并教孩子两招小学生立即可用的 Debug 排错法，为考前复习打通最后一公里。"
  commonPitfalls:
    - "孩子容易把 break 和 continue 记混，尤其在阅读程序题中误以为 continue 会跳出整个循环。"
    - "在 while 循环中使用 continue 时，如果把 i++ 写在 continue 后面，一旦触发 continue 就会跳过 i++ 导致死循环！"
  guidingQuestions:
    - "操场跑 10 圈，第 3 圈扭伤退赛直接回家是 break 还是 continue？第 3 圈跳过喝水站继续跑第 4 圈呢？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在循环里遇到 `break` 和 `continue`，程序接下来走的路线有什么不同？（结论→原因→举个操场跑步或 1~5 报数例子→再确认）"
externalRefs:
  - title: "OI Wiki：循环控制（break 与 continue）"
    url: "https://oi-wiki.org/lang/loop/"
  - title: "洛谷 B3922 [GESP202312 一级] 小杨报数"
    url: "https://www.luogu.com.cn/problem/B3922"
---

:::story
机械萌芽岛举办了两场趣味大赛：第一场叫 **“躲避 3 的倍数报数赛”**（轮到 3 的倍数要跳过不报，继续报后面的数）；第二场叫 **“寻宝开箱赛”**（只要开出金钥匙立刻提前结束回家）！**星仔** 举手问：“两场比赛都需要中途改变循环节奏，按哪个控制键才不会出错？”
:::

## 一、`break` vs `continue`：退赛散场 vs 跳栏杆

在循环跑道里，有两个超好用的控制按键：
- **`break`（急刹车 · 退赛散场）**：一旦执行 `break;`，**立刻结束整个当前循环**，后面的圈数全部不跑了，直接走到循环大括号外！
- **`continue`（跳栏杆 · 跳过本轮）**：一旦执行 `continue;`，只**跳过本轮循环剩下的代码**，立刻开始下一轮循环！

| 对比维度 | `break`（急刹车） | `continue`（跳栏杆） |
| --- | --- | --- |
| **形象比喻** | 寻宝找到金钥匙，立刻收工回家 | 报数遇到雷区数字，闭嘴跳过继续报下一个 |
| **对循环的影响** | **彻底结束**当前这一层循环 | **只跳过本轮**剩余语句，循环继续 |
| **典型真题场景** | 找立方数 `B4001`、找第一个满足条件的数 | 跳过 M 的倍数报数 `B3922` |

:::warning
**高危真题陷阱：`while` 遇到 `continue` 容易死循环！**
- 在 `for (int i = 1; i <= 5; i++)` 中遇到 `continue`，电脑依然会自动帮你执行 `i++`，非常安全！
- 但在 `while` 中，如果你把 `i++` 写在了 `continue;` 的**后面**，一旦触发 `continue`，`i++` 就被跳过、`i` 永远卡在原地变死循环！所以在 `while` 里用 `continue` 前，务必先把步长更新好！
:::

## 二、认识调试（Debug）：把藏起来的虫子揪出来！

当代码编译通过了、没有红字，运行结果却不对时，该怎么当“Bug 侦探”？阿尔法导师教你两招零门槛绝活：
1. **显微镜打印法（最快最通用）**：在循环里临时加一行 `cout << "调试: i=" << i << " sum=" << sum << endl;`，把每一步的中间值全打印出来，一眼看出哪一圈算歪了！（提交前记得用 `//` 注释掉或删掉！）
2. **小熊猫 C++ 红点单步调试**：在代码左侧行号栏点一下亮出**小红点（断点）** → 按 **`F5`** 启动调试 → 按 **`F7`** 一行一行慢动作前进，亲眼盯着变量盒数值变化！

:::thinking-card{model="STAR" title="破案四步卡：循环 Bug 侦探实战流"}
以后程序跑出怪结果别急着胡乱删代码，按四步破案：
- **S（现象）**：输入样例后实际输出了什么？是不是死循环或少算了 1 轮？
- **T（预期）**：手算前 3 轮，每一轮变量本来应该变成多少？
- **A（行动）**：用显微镜 `cout` 或红点断点，依次检查“初值清零了没 → 边界 `<=` 对不对 → 步长更新会不会被 `continue` 跳过”。
- **R（验证）**：修好后删掉临时调试打印，重新测完所有样例与边界！
:::

## 三、跟着敲一敲：双任务演练场（15 分钟）

打开小熊猫 C++，新建 `l1_10_ctrl.cpp`，同时练会 **`continue` 跳数** 与 **`bool found + break` 提前结束** 两大 GESP 官考必考套路：

:::code-demo{title="continue 报数与 break 找立方数（l1_10_ctrl.cpp）" ttsSummary="请看屏幕上的代码，前半段使用 continue 跳过所有 3 的倍数输出 1 到 10 的其余数字；后半段读入正整数 n，使用循环配合布尔标记和 break 判断 n 是否为某个整数的立方。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    // 任务 1：用 continue 跳过 3 的倍数（输出 1 2 4 5 7 8 10）
    for (int i = 1; i <= 10; i++) {
        if (i % 3 == 0) continue;
        cout << i << " ";
    }
    cout << endl;

    // 任务 2：用 break 判断 n 是否为立方数（如 8 = 2*2*2）
    int n = 0;
    cin >> n;
    bool isCube = false;
    for (int x = 1; x * x * x <= n; x++) {
        if (x * x * x == n) {
            isCube = true;
            break;   // 找到答案立刻急刹车收工！
        }
    }
    cout << (isCube ? "Yes" : "No") << endl;
    return 0;
}
```
:::

## 四、火眼金睛：一字之差，输出差多少？

快速心算两段几乎一模一样的代码：
- 代码 A：`for (int i = 1; i <= 5; i++) { if (i == 3) break; cout << i; }` → 输出 **`12`**（碰到 3 直接退赛！）
- 代码 B：`for (int i = 1; i <= 5; i++) { if (i == 3) continue; cout << i; }` → 输出 **`1245`**（跳过 3，继续报 4 和 5！）

:::parent-only
**家长陪伴提示**：今天让孩子完成“显微镜打印法”体验——哪怕代码没写错，也请孩子在任务 2 的循环里临时加一行 `cout << "正在尝试 x=" << x << endl;`，输入 `27` 看看电脑是怎么一步步试出 `3*3*3 == 27` 然后用 `break` 刹车的。学会这一招，后面学 L2~L8 都能自己排查 80% 的逻辑 Bug！
:::

## 五、星图小结与口诀

> **`break` 一按就散场，`continue` 跳过奔下趟；`while` 遇它要小心，步长一定写前头；查错别慌插 `cout`，红点单步显神通！**

恭喜你学完了 GESP 一级全部新知识点！点击进入 **30 分钟闯关练习**，去洛谷挑战 `B3922 小杨报数` 与 `B4001 立方数` 两道真题吧！
