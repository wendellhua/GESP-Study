---
id: "l1-05-scanf-and-printf"
level: 1
order: 5
type: "lesson"
title: "精准排版大师：scanf 与 printf 格式化专题"
subtitle: "掌握 %d/%lf/& 取址符与保留两位小数 %.2lf 神技，吃透两套 I/O 真题对比"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L1-K04-IO-C"
  - "L1-K04-IO-CPP"
  - "L1-K07-FLOAT"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（四大类型 × 两套 I/O 速查表）"
  applyScene: "把零散的占位符归类整理成一张清晰对照总表，告别混淆"
devcppSkills:
  - "熟练包含 <cstdio> 并书写 scanf 与 printf 格式化语句"
  - "使用 printf(\"%.2lf\\n\", x) 精准控制小数保留位数"
parentGuide:
  summary: "前 4 课我们用 cin/cout 让孩子轻松上路，今天专门用 1 节课攻克 GESP 一级另一套必考输入输出——scanf 和 printf！最实用的是 printf(\"%.2lf\") 保留小数，最容易错的是 scanf 漏写 & 取址符。"
  commonPitfalls:
    - "写完 scanf(\"%d\", a); 漏掉变量前的 &（门牌号），运行后会立刻闪退或读入乱码。"
    - "double 变量在 scanf 里必须写 %lf，写成 %f 会读入错误数值！"
  guidingQuestions:
    - "为什么 scanf 需要给变量加 &（门牌号），而 printf 打印的时候不需要加 &？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：既然已经学会了 cin 和 cout，为什么 GESP 一级还要学习 scanf 和 printf？（结论→原因→举个保留两位小数的例子→再确认）"
externalRefs:
  - title: "OI Wiki：scanf 与 printf 格式化输入输出"
    url: "https://oi-wiki.org/lang/basic/#scanf-%E4%B8%8E-printf"
  - title: "洛谷 B2012 甲流疫情死亡率"
    url: "https://www.luogu.com.cn/problem/B2012"
---

:::story
机械萌芽岛的星际果汁店找 **星仔** 帮忙做电子价签：总价 10 元分 3 杯，每杯 `3.333333` 元，顾客只想看到精确到分的 **`3.33`**！阿尔法导师笑道：“平时聊天用 `cin/cout` 很轻松，但遇到**保留两位小数**或**带百分号精准排版**，就该请出 C++ 里的超级印刷机——**`scanf` 和 `printf`** 啦！”
:::

## 一、搭积木金字塔：一张表看懂两套输入输出

使用 `scanf` 和 `printf` 之前，记得在程序最上面多搬来一个工具箱：**`#include <cstdio>`**！

:::thinking-card{model="PYRAMID" title="搭积木金字塔：四大类型 × 占位符密码总表"}
不要死记硬背零散规则，把前面学过的所有基本类型全部收进这张总表里对比记忆：
:::

| 数据类型 | 日常读写（`<iostream>`） | 精准读写占位符（`<cstdio>`） | `scanf` 读入示例（**必须加 `&`!**） | `printf` 输出示例（**不加 `&`!**） |
| --- | --- | :---: | --- | --- |
| `int` | `cin >> a; cout << a;` | **`%d`** | `scanf("%d", &a);` | `printf("%d\n", a);` |
| `long long` | `cin >> b; cout << b;` | **`%lld`** | `scanf("%lld", &b);` | `printf("%lld\n", b);` |
| `double` | `cin >> x; cout << x;` | **`%lf`** | `scanf("%lf", &x);` | `printf("%.2lf\n", x);` |
| `char` | `cin >> c; cout << c;` | **`%c`** | `scanf("%c", &c);` | `printf("%c\n", c);` |

### 3 个必须刻进 DNA 的排版超能力
1. **为什么 `scanf` 要加 `&`？** 把 `&a` 想象成给快递员的“盒子 `a` 的门牌号”，不给门牌号快递员不知道往哪塞数据；而 `printf` 只是把盒子里的值打印出来，**绝不能加 `&`**！
2. **保留小数神技 `%.2lf`**：点号 `.` 后面的数字写几，就**四舍五入保留几位小数**！例如 `%.2lf` 保留 2 位，`%.3lf` 保留 3 位！
3. **转义字符 `\n` 与双百分号 `%%`**：在 `printf` 引号里用 **`\n`** 换行；因为单个 `%` 是占位符暗号，如果想真正在屏幕上打印一个 `%` 号，必须连写两个 **`%%`**！

## 二、跟着敲一敲：星际果汁精准价签（15 分钟）

打开小熊猫 C++，新建 `l1_05_price.cpp`，亲自体验 `scanf` 和 `printf` 的丝滑排版：

:::code-demo{title="星际果汁精准价签（l1_05_price.cpp）" ttsSummary="请看屏幕上的代码，我们先引入 cstdio 头文件，用 scanf 读入双精度总价和整数杯数，再用 printf 保留两位小数输出单价，并演示了用两个百分号输出折扣标志。"}
```cpp
#include <cstdio>
using namespace std;

int main() {
    double total = 0;
    int cups = 0;

    // 注意：scanf 读入 double 用 %lf，变量前必须加 &！
    scanf("%lf %d", &total, &cups);

    double unit = total / cups;
    // %.2lf 保留两位小数，%% 打印出一个百分号，\n 换行
    printf("每杯单价: %.2lf 元 (含税 5%%)\n", unit);
    return 0;
}
```
:::

:::warning
**GESP 一级 `scanf/printf` 3 大红灯坑**：
1. `scanf("%d", a);` 漏写 **`&`** → 运行直接崩退或出乱码！
2. `double x; scanf("%f", &x);` 少写字母 **`l`** → 必须写 **`%lf`**！
3. `scanf("%d,%d", &a, &b);` 引号里写了逗号 → 运行输入时也必须跟着敲逗号（如 `3,5`），平时建议占位符间只写空格或紧挨着写 `%d%d`！
:::

## 三、火眼金睛：两套 I/O 真题大比拼

1. 已知 `int a = 3, b = 4;`，下面两条语句屏幕输出完全一样吗？
   - `cout << a << "+" << b << "=" << a + b << endl;`
   - `printf("%d+%d=%d\n", a, b, a + b);`
   - （**完全一样**！都输出 `3+4=7` 并换行！）
2. 执行 `double pi = 3.14159; printf("%.2lf", pi);` 会输出什么？（输出 **`3.14`**！）
3. 能不能在同一个程序里既写 `#include <iostream>` 又写 `#include <cstdio>`，平时用 `cin` 读入，需要保留小数时用 `printf("%.2lf\n", ans);` 输出？（**完全可以**！这正是信息学竞赛选手最喜欢的黄金组合！）

:::parent-only
**家长陪伴提示**：今天可以告诉孩子一个小秘密——平时做题完全可以“用 `cin` 读入（不容易忘写 `&`），遇到保留小数再用 `printf("%.2lf\n", x);` 输出”！但 `scanf` 的规则依然要懂，因为 GESP 一级单选和判断题经常直接考 `scanf` 的读程序题。
:::

## 四、星图小结与口诀

> **整数 `%d` 长整 `%lld`，双精小数用 `%lf`；`scanf` 记得加 `&` 号，保留两位 `%.2lf` 妙；想打百分写 `%%`，`\n` 负责把行换！**

点击下方进入 **30 分钟闯关练习**，去洛谷挑战保留 2 位与 3 位小数的经典题吧！
