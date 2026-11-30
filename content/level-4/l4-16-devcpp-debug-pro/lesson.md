---
id: "l4-16-devcpp-debug-pro"
level: 4
order: 16
type: "lesson"
title: "排错大师课：小熊猫 C++ / Dev-C++ 断点与 Watch 监视实战"
subtitle: "正式解锁专业程序员的单步断点调试技能，结合四级真题《进制转换》(B3869) 实战排雷！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K04-FUNC-BASIC"
  - "L4-K01-PTR"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR 模型 · 专业断点排错工作流）"
  applyScene: "遇到复杂函数或数组 Bug 时，用‘打断点 → F5 调试 → Watch 盯变量 → F7 单步’30 秒抓出真凶"
devcppSkills:
  - "熟练掌握小熊猫 C++ 与经典 Dev-C++ 5.11 的断点设置、单步步过（Next Line）、步入函数（Step Into）与 Watch 变量监视"
parentGuide:
  summary: "按照 PRD 的 Dev-C++ 阶梯实操路径，到达四级必须从‘只会插 cout 打印’正式升级为‘会打断点、单步步过、看 Watch 变量监视窗口’！学会这招，到了 L5~L8 面对递归、搜索和动态规划时，孩子自己就能独立定位复杂 Bug！"
  commonPitfalls:
    - "经典 Dev-C++ 5.11 调试前必须先去‘工具 → 编译选项 → 代码生成/优化 → 连接器’把“产生调试信息”设为 Yes（小熊猫 C++ 默认已经开启，超级省心！）。"
    - "单步步过（Next Line）会把一个函数调用一步跑完；如果想钻进自定义函数里面逐行看，要点‘步入（Step Into）’！"
  guidingQuestions:
    - "在调试器里，‘步过（Next Line）’和‘步入（Step Into）’在遇到自定义函数调用时有什么区别？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：当你的 60 行程序没有编译错误、运行却输出了错误答案时，你会怎么按 STAR 四步结合断点调试找出 Bug？（结论→原因→举个数组越界或变量未清零的例子→再确认）"
externalRefs:
  - title: "洛谷 B3869 [GESP202309 四级] 进制转换"
    url: "https://www.luogu.com.cn/problem/B3869"
---

:::story
随着代码写到 50 行以上，程序里有了函数、指针、结构体和二维数组，单靠肉眼一行行瞪着找 Bug 就像大海捞针！今天 **阿尔法导师** 带 **星仔** 开启小熊猫 C++ 与 Dev-C++ 的隐藏超能力——**时间暂停器（断点调试与变量监视 Watch）**！
:::

## 一、双 IDE 断点调试快捷键对照表

| 调试动作 | 形象理解 | 小熊猫 C++ | 经典 Dev-C++ 5.11 |
| --- | --- | --- | --- |
| **开启调试信息** | 装上追踪芯片 | 默认已开启 ✅ | 工具→编译选项→连接器→产生调试信息设 `Yes` |
| **设置/取消断点** | 放一张“暂停牌” | 点击行号左侧出**小红点** | 点击行号左侧出**红勾/红点** |
| **启动调试运行** | 启动慢动作模式 | 按 **`F5`** | 按 **`F5`** |
| **单步步过 (Next)** | 走 1 行（不钻进函数） | 按 **`F7`** | 点工具栏「下一步」(`F7`) |
| **单步步入 (Step Into)** | 钻进自定义函数里看 | 按 **`F8`** | 点工具栏「进入函数」(`F8`) |
| **监视变量 (Watch)** | 贴身监控屏幕 | 底部「调试 → 监视」添加变量名 | 底部「添加查看」输入变量或数组名 |

:::thinking-card{model="STAR" title="STAR 模型：30 秒精准抓 Bug 四步工作流"}
- **S（复现错误现象）**：找一组**最小的出错样例**（不要拿 1000 个数去调试，手造 3 个数的小样例！）。
- **T（锁定嫌疑区域）**：在哪一段循环或自定义函数里数值开始偏离预期？就在那里点亮**小红点断点**！
- **A（Watch 盯紧变量）**：按 `F5` 启动调试，把关键变量（如 `i`, `ans`, `a[i]`）加进 Watch 监视窗，按 `F7` 一行行往前走，一旦发现某个变量突然变怪，立刻揪出真凶！
- **R（修复并测极值）**：修好代码后取消红点，用所有样例和边界再测一遍！
:::

## 二、跟着敲一敲：模块化真题《多进制转十进制》（`B3869`）+ 现场调试演练（15 分钟）

先看 2023 年 9 月 GESP 四级真题《进制转换》（`B3869`）：输入 $N$ 组数据，每组给一个进制 $K$（$2 \le K \le 16$）和一个 $K$ 进制数串 $S$，要求输出它的十进制值（结果可达 $10^9$ 以上，用 `long long`！）。

打开小熊猫 C++，新建 `l4_16_debug.cpp`，故意在第 18 行打上一个**小红点断点**，把 `ans` 和 `digit` 加进 Watch 监视窗，按 `F5` → `F7` 亲眼看着 `ans = ans * K + digit` 一步步把 `16 FF` 变成 `15 → 255`！

:::code-demo{title="GESP 四级真题：多进制转十进制（适合断点监视体验，l4_16_debug.cpp）" ttsSummary="请看屏幕上的代码，将单个字符转数码值和 K 进制转十进制分别封装成两个函数，建议在循环内部设置断点并用监视窗口逐轮观察 ans 的累乘变化。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int charToVal(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    return c - 'A' + 10;
}

long long toDecimal(int K, const string &s) {
    long long ans = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        int digit = charToVal(s[i]);   // <-- 建议在这里打小红点断点，Watch 监视 digit 和 ans！
        ans = ans * K + digit;
    }
    return ans;
}

int main() {
    int N = 0;
    cin >> N;
    while (N--) {
        int K = 0;
        string s;
        cin >> K >> s;
        cout << toDecimal(K, s) << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天请务必陪孩子亲手点一次红点断点、按 `F5` 再按 `F7` 走完 3 步！很多学了两年编程的学生都没用过断点调试，四年级/五年级就学会看 Watch 监视窗，以后查数组越界和递推错位效率是别人的 5 倍！
:::

## 三、星图小结与口诀

> **排错先造小样例，嫌疑行号点红点；`F5` 启动慢动作，`F7` 步过 `F8` 钻；Watch 窗里盯数值，隐藏 Bug 一秒现！**

点击下方进入 **30 分钟闯关练习**，再上洛谷拿下四级真题 `B3869 进制转换` 吧！
