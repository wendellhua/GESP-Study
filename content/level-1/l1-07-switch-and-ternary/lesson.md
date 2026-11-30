---
id: "l1-07-switch-and-ternary"
level: 1
order: 7
type: "lesson"
title: "多路开关与快捷判断（switch 与三目运算）"
subtitle: "破解 switch 穿透效应，用逻辑运算写出万年历闰年判定"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L1-K04-SWITCH"
  - "L1-K06-TERNARY"
  - "L1-K03-BRANCH"
  - "L1-K06-LOGIC"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（多分支审题与边界验证）"
  applyScene: "面对闰年和每月天数这类规则题，用 S/T/A/R 拆解所有特例并测完关键年份"
devcppSkills:
  - "规范编写 switch-case-break-default 与三目运算表达式"
  - "一眼识别 switch 漏写 break 导致的滑梯穿透现象"
parentGuide:
  summary: "本课完善分支结构的另外两个官方考点：switch 多路开关与三目运算符（?:），并综合运用上节课的逻辑运算完成经典真题——判断平年闰年与每月天数。"
  commonPitfalls:
    - "GESP 一级选择题非常喜欢故意漏写某几个 case 的 break，让孩子追踪‘滑梯穿透’后的最终数值。"
    - "闰年规则常漏掉‘百年不闰、四百年再闰’（例如 2100 年不是闰年，2000 年是闰年）。"
  guidingQuestions:
    - "如果 case 2 后面忘了写 break，程序执行完 case 2 会立刻离开 switch 吗？还是会继续往下掉？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：2100 年能被 4 整除，为什么它却不是闰年？（结论→原因→举个 2000 年对比例子→再确认）"
externalRefs:
  - title: "OI Wiki：分支结构（switch 与三目）"
    url: "https://oi-wiki.org/lang/branch/"
  - title: "洛谷 B3835 [GESP202303 一级] 每月天数"
    url: "https://www.luogu.com.cn/problem/B3835"
---

:::story
机械萌芽岛的自动零食机上有 1、2、3、4 四个按钮。**星仔** 按下 2 号键想买草莓牛奶，机器却“哐啷哐啷”把 2 号、3 号、4 号零食全都吐了出来！**阿尔法导师** 拆开后盖一看：“哈哈，原来是 `switch` 开关里忘了装挡板 **`break`**，发生‘滑梯穿透’啦！”
:::

## 一、`switch` 多路旋钮开关与“滑梯穿透效应”

当我们要判断一个**整数**或**字符**恰好等于 `1`、`2`、`3` 或 `'A'`、`'B'` 时，用 `switch` 比一长串 `if - else if` 更清爽！

- **`switch (表达式)`**：括号里**只能放整型（如 `int`）或字符型（`char`）**，绝不能放 `double` 小数！
- **`case 常量:`**：像旋钮上的挡位入口标签。
- **`break;`**：挡板！执行完当前挡位后立刻跳出 `switch`。
- **`default:`**：如果前面的 `case` 都没对上，就走这条兜底通道（类似 `else`）。

:::warning
**滑梯穿透效应（双面用法，必考！）**：
- **踩坑版**：如果某个 `case` 末尾忘了写 `break;`，程序不会停下来，会像坐滑梯一样**顺着执行下面所有 `case` 的代码**，直到撞上 `break;` 或走出大括号！
- **妙用版**：大月（1、3、5、7、8、10、12 月）都是 31 天，我们可以故意不写 `break`，把它们合并成一排入口共用同一句 `days = 31; break;`！
:::

## 二、快捷小判断：三目运算符 `?:` 与闰年口诀

### 1. 三目运算符（一句话版 `if-else`）
格式：**`条件 ? 成立时的值 : 不成立时的值`**
- 例子：`int big = (a > b) ? a : b;` —— 如果 `a > b` 为真，结果取 `a`，否则取 `b`！
- 例子：`int feb = isLeap ? 29 : 28;` —— 如果是闰年二月取 `29` 天，否则取 `28` 天！

### 2. 闰年判断万年口诀（逻辑运算合练）
**“四年一闰，百年不闰；或者四百年再闰！”**
翻译成 C++11 布尔表达式：
`(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)`

:::thinking-card{model="STAR" title="破案四步卡：用四步拿下 GESP 真题《每月天数》"}
- **S（已知与范围）**：输入年份 `y`（2000 ~ 3000）和月份 `m`（1 ~ 12）。
- **T（目标输出）**：输出该月共有多少天（28 / 29 / 30 / 31）。
- **A（算法步骤）**：用 `switch (m)` 分 3 大类——大月 31 天、小月 30 天、2 月用闰年公式配合三目运算定 29 或 28 天。
- **R（边界验算）**：必须测 3 个经典年份——`2024 2`（29）、`2100 2`（28，百年不闰！）、`2000 2`（29，四百年再闰！）。
:::

## 三、跟着敲一敲：星舰万年历查表器（15 分钟）

打开小熊猫 C++，新建 `l1_07_calendar.cpp`，把 `switch` 合并挡位、闰年逻辑与三目运算一次性练透：

:::code-demo{title="星舰万年历月份查表器（l1_07_calendar.cpp）" ttsSummary="请看屏幕上的代码，它读入年份和月份，先用逻辑运算符判断是否为闰年，再利用 switch 把大月和小月合并分组，二月则用三目运算符选出 29 或 28 天。"}
```cpp
#include <iostream>
using namespace std;

int main() {
    int y = 0, m = 0;
    cin >> y >> m;

    bool isLeap = (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
    int days = 0;

    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31;
            break;
        case 4: case 6: case 9: case 11:
            days = 30;
            break;
        case 2:
            days = isLeap ? 29 : 28;
            break;
        default:
            days = 0;
    }

    cout << days << endl;
    return 0;
}
```
:::

## 四、火眼金睛：30 秒追踪“滑梯穿透”

试着追踪下面这段经典的 GESP 阅读题：当 `n = 1` 时，`res` 最后等于几？
```cpp
int n = 1, res = 0;
switch (n) {
    case 1: res += 10;
    case 2: res += 20; break;
    case 3: res += 30;
}
```
因为 `case 1` 后面**没写 `break`**，执行完 `res += 10` 后滑进 `case 2` 再加 `20`，撞到 `break` 停下——答案是 **`30`**（不是 `10`，也不是 `60`）！

:::parent-only
**家长陪伴提示**：这份 `l1_07_calendar.cpp` 的核心思路和 2023 年 3 月 CCF GESP 一级官方真题《每月天数》（洛谷 `B3835`）完全一致！孩子在本地测完 `2000 2` 和 `2100 2` 后，强烈建议带他直接去洛谷提交拿下真题 AC！
:::

## 五、星图小结与口诀

> **等值多路用 `switch`，每个 `case` 加 `break`；问号冒号三目式，真走前头假走后；四年一闰百年停，四百整除再补齐！**

至此，分支结构全部通关！点击进入 **30 分钟闯关练习**，再去洛谷通关 `B3835` 与 `B2052` 吧！
