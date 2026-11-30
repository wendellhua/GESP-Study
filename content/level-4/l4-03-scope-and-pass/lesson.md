---
id: "l4-03-scope-and-pass"
level: 4
order: 3
type: "lesson"
title: "变量住在哪？全局/局部作用域、值传递与引用传递"
subtitle: "彻底破解“函数里改了变量，为什么外面没变？”的千古谜案！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K04-FUNC-BASIC"
  - "L4-K04-FUNC-PASS"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE 逻辑树 · 作用域与传参对照）"
  applyScene: "清清楚楚区分全局变量 vs 局部变量，以及值传递（复印件）vs 引用传递（起外号）"
devcppSkills:
  - "熟练使用引用传递 void mySwap(int &a, int &b) 在函数内修改外部变量"
parentGuide:
  summary: "值传递 vs 引用传递，加上全局变量与局部变量同名遮蔽，是 GESP 四级选择题命中率几乎 100% 的超高频考点！用‘发试卷复印件（值传递）’vs‘给原件起小名（引用传递）’一讲就通！"
  commonPitfalls:
    - "孩子写 void mySwap(int a, int b) 却忘了加 &，结果在函数里换得热火朝天，回到 main() 一看原变量纹丝不动！"
    - "函数内部如果定义了和全局变量同名的局部变量，在函数里面会优先访问‘离自己更近的局部变量’（就近遮蔽原则）。"
  guidingQuestions:
    - "如果函数参数写了 int &x（带 &），在函数里执行 x += 10，外面传进来的实参会不会跟着加 10？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：写出两个交换函数 `void swap1(int a, int b)` 和 `void swap2(int &a, int &b)`，为什么只有 `swap2` 能真正把 `main()` 里的两个变量换掉？（结论→原因→用复印件 vs 本尊举例→再确认）"
externalRefs:
  - title: "OI Wiki：作用域与引用传参"
    url: "https://oi-wiki.org/lang/func/"
  - title: "洛谷 B3850 [GESP202306 四级] 幸运数"
    url: "https://www.luogu.com.cn/problem/B3850"
---

:::story
**星仔** 兴冲冲地写了一个交换函数 `void mySwap(int a, int b)`，可回到 `main()` 打印 `x` 和 `y` 时，它俩竟然丝毫没换！**比特狗** 眨眨眼：“汪！你传给函数的只是一张**复印件**，你在复印件上涂改，原件当然不会变呀！”今天我们彻底搞懂**作用域**和**引用传递 `&`**！
:::

## 一、变量住在哪？全局变量 vs 局部变量

- **全局变量**：写在所有函数（包括 `main()`）外面的变量。
  - **地盘大**：整个文件的所有函数都能看到并修改它；
  - **自动清零**：程序启动前默认初始化为 `0`！
- **局部变量**：写在某个函数或 `{ }` 花括号里面的变量（包括函数形参）。
  - **地盘小**：只在这个 `{ }` 里面活着，走出大括号就被销毁；
  - **不自动清零**：必须手动初始化！
  - **同名遮蔽原则**：如果局部变量和全局变量撞名了，函数内部**优先认身边的局部变量**！

## 二、切蛋糕法则（MECE 逻辑树）：值传递 vs 引用传递

:::thinking-card{model="MECE" title="切蛋糕法则 → 正式揭晓真名：MECE 逻辑树（传参两大流派）"}
给函数传参数时，今天先掌握两大流派（下节课补齐第三派“指针传递”）：
1. **值传递 `void f(int a)`（发复印件！）**：
   - 把实参的值**拷贝一份**放进形参 `a`；在函数里随便改 `a`，**绝不影响**外面的实参！
2. **引用传递 `void f(int &a)`（给原件起外号！）**：
   - 在参数类型和名字中间加一个 **`&`**；形参 `a` 就是外面实参的**别名（同一个人！）**；
   - 在函数里改 `a`，**外面的实参立刻同步改变**！而且不用拷贝大型字符串/结构体，速度飞快！
:::

## 三、跟着敲一敲：真假交换大对比（15 分钟）

打开小熊猫 C++，新建 `l4_03_pass.cpp`，亲眼见证值传递 vs 引用传递与同名遮蔽的真实运行结果：

:::code-demo{title="值传递 vs 引用传递与作用域实验（l4_03_pass.cpp）" ttsSummary="请看屏幕上的代码，对比了不带取址符的值传递交换和带引用符号的引用传递交换，并演示了局部同名变量遮蔽全局变量的运行现象。"}
```cpp
#include <iostream>
using namespace std;

int g = 100;   // 全局变量

void fakeSwap(int a, int b) {      // 值传递（复印件）
    int t = a; a = b; b = t;
}

void realSwap(int &a, int &b) {    // 引用传递（真身别名）
    int t = a; a = b; b = t;
}

void showScope() {
    int g = 5;                     // 同名局部变量，遮蔽全局 g！
    cout << "函数内部 g = " << g << endl;
}

int main() {
    int x = 3, y = 8;
    fakeSwap(x, y);
    cout << "fakeSwap 后: " << x << " " << y << endl;  // 仍是 3 8！

    realSwap(x, y);
    cout << "realSwap 后: " << x << " " << y << endl;  // 成功变成 8 3！

    showScope();                                       // 输出 5
    cout << "main 里的全局 g = " << g << endl;          // 输出 100
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以提醒孩子一个小技巧：在 `int &a` 里，`&` 跟在类型后面表示“引用”；而在下节课 `int *p = &x;` 里，`&` 放在已有变量前面表示“取地址”。把这两个位置分清，指针和引用就永远不会混淆！
:::

## 四、星图小结与口诀

> **全局到处都能看，默认清零活到底；局部只住花括号，同名优先认自己；值传只改复印件，引用加 `&` 动真身！**

点击下方进入 **30 分钟闯关练习**，再挑战 2023 年 6 月四级真题 `B3850 幸运数` 吧！
