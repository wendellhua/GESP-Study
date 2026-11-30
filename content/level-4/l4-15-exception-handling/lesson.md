---
id: "l4-15-exception-handling"
level: 4
order: 15
type: "lesson"
title: "程序安全气囊：try / catch / throw 异常处理机制"
subtitle: "当程序遇上除数为 0 或非法越界时优雅接住错误、不崩溃退出！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K08-EXCEPT"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE 逻辑树 · 多分支异常类型捕获）"
  applyScene: "按抛出的异常类型逐个 catch 精准接住，并在最后用 catch(...) 兜底全部未知意外"
devcppSkills:
  - "掌握 try { ... throw ... } catch (...) 语法结构及按类型匹配顺序"
parentGuide:
  summary: "异常处理（try/catch/throw）是 GESP 四级官方第 8 大知识块！用汽车‘安全气囊’比喻给孩子听：平时开车一切正常时气囊安静待命，一旦发现危险（throw 抛出警报），立刻跳进对应的 catch 气囊稳稳接住，不让整辆车当场散架！"
  commonPitfalls:
    - "一旦在 try 代码块里执行了 throw 语句，try 里后面的代码会**立刻跳过不再执行**，直接飞进类型匹配的 catch 块！"
    - "catch(...) 三个点代表‘万能兜底气囊’（捕获任意类型异常），必须写在所有具体类型 catch 的**最后面**！"
  guidingQuestions:
    - "如果在 try 块里抛出了一个字符串异常 `throw string(\"Error\");`，但下面只有 `catch (int e)`，能不能接得住？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 `try` 代码块中执行 `throw 1;` 之后，`throw` 下面那一行 `cout << \"Done\";` 还会不会执行？（结论→原因→举个安全气囊弹出立刻中断的例子→再确认）"
externalRefs:
  - title: "洛谷 B3958 [GESP202403 四级] 相似字符串"
    url: "https://www.luogu.com.cn/problem/B3958"
---

:::story
星舰在航行时突然遇到“除数为 0”的致命输入，整个仪表盘差点瞬间黑屏崩溃！**阿尔法导师** 按下紧急保护开关：“给程序装上 **安全气囊——异常处理机制（`try / catch / throw`）**，就算遇到意外也能稳稳接住、礼貌报错！”
:::

## 一、异常处理的 3 个铁三角关键字

1. **`try { ... }`（监视区）**：把可能出意外的危险代码包进 `try` 花括号里重点盯防。
2. **`throw 异常值;`（拉响警报！）**：一旦检测到非法情况（如除数为 `0`、年龄为负数），立刻抛出一个错误信号（可以是整数错误码、`const char*` 或 `runtime_error`），**`try` 里剩下的代码瞬间跳过不跑了！**
3. **`catch (类型 e) { ... }`（安全气囊接住！）**：按抛出的**数据类型**精准接住警报并给出友好补救！

:::thinking-card{model="MECE" title="MECE 逻辑树：异常捕获的精准匹配与兜底"}
可以连续挂多个 `catch` 气囊，系统从上到下按类型匹配第一个吻合的：
- `catch (int errCode)` → 专门接整数错误码；
- `catch (const char* msg)` → 专门接 C 风格文字提示；
- **`catch (...)`** → **万能兜底气囊**（接住上面没匹配到的任何异常，**必须放在最后一个**！）。
:::

## 二、跟着敲一敲：防除零崩溃的安全除法器（15 分钟）

打开小熊猫 C++，新建 `l4_15_except.cpp`，亲自测试输入 `10 2`（正常执行）和 `10 0`（触发 `throw` 飞进 `catch` 安全气囊！）：

:::code-demo{title="try/catch/throw 安全除法器（l4_15_except.cpp）" ttsSummary="请看屏幕上的代码，在 safeDivide 函数里检测到除数为 0 时抛出字符串异常，在主函数中用 try 包裹调用并用 catch 接住异常优雅输出错误提示而不崩溃。"}
```cpp
#include <iostream>
using namespace std;

double safeDivide(double a, double b) {
    if (b == 0.0) {
        throw "警告：除数不能为 0！";   // 拉响警报，立刻中断函数！
    }
    return a / b;
}

int main() {
    double a = 0, b = 0;
    cin >> a >> b;

    try {
        double ans = safeDivide(a, b);
        cout << "安全计算结果: " << ans << endl;
    } catch (const char *msg) {
        cout << "安全气囊已接住异常 -> " << msg << endl;
    } catch (...) {
        cout << "接住了其他未知异常！" << endl;
    }

    cout << "程序没有崩溃，依然平稳收尾！" << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子追踪一下：当输入 `10 0` 时，“安全计算结果”那一行被跳过了，但走出 `catch` 后的最后一句“程序没有崩溃，依然平稳收尾！”依然稳稳打印出来了——这就是异常处理让大型软件稳如泰山的奥秘！
:::

## 三、星图小结与口诀

> **`try` 块盯防危险区，`throw` 报警立刻飞；`catch` 按类稳接住，三个点儿 `...` 放末尾；气囊接完不崩溃，程序继续平安归！**

点击下方进入 **30 分钟闯关练习**，再挑战 2024 年 3 月四级真题 `B3958 相似字符串` 吧！
