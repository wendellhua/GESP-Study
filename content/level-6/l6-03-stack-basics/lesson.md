---
id: "l6-03-stack-basics"
level: 6
order: 3
type: "lesson"
title: "叠盘子的艺术：栈（LIFO）、std::stack 与括号匹配"
subtitle: "吃透后进先出原则、合法出栈序列判定与括号匹配经典模板！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K06-STACK-QUEUE"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（括号匹配失败的 3 种完整情况）"
  applyScene: "右括号遇空栈、左右类型不配对、扫完栈里还剩左括号——三种非法情形无一遗漏！"
devcppSkills:
  - "同时掌握手写数组栈（top 指针）与 STL <stack> 的 push/pop/top/empty/size"
parentGuide:
  summary: "栈（Stack）是最简洁却用途无穷的数据结构——就像食堂叠盘子，永远只能在最顶上放盘子（push）、从最顶上拿盘子（pop），遵循**后进先出（LIFO）**！六级选择题超级喜欢考‘给定入栈顺序 1,2,3,4，哪一个出栈顺序是不可能的？’！"
  commonPitfalls:
    - "取栈顶 `st.top()` 或弹栈 `st.pop()` 前，**必须先检查 `!st.empty()`**，否则空栈调用会直接段错误崩溃（RE）！"
    - "判断合法出栈序列的小口诀：如果某个大数已经先出栈了，那么**比它小的数在它后面出栈时，必须按降序（从大到小）排列**！（例如 1,2,3,4 不可能出栈成 3,1,2,4，因为 3 出去时 1 和 2 已经在栈里，2 压在 1 上面，必须先出 2 再出 1！）"
  guidingQuestions:
    - "按 `1, 2, 3` 顺序进栈（中间可以随时出栈），有没有可能得到 `3, 1, 2` 这个出栈序列？为什么？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：按 `1, 2, 3, 4` 顺序入栈（允许中途随时出栈），为什么出栈顺序不可能是 `3, 1, 4, 2`？（结论→原因→推演 3 出栈时栈内 2 压在 1 上方→再确认）"
externalRefs:
  - title: "OI Wiki：栈"
    url: "https://oi-wiki.org/ds/stack/"
---

:::story
森罗决策林的食堂里，**比特狗** 把刚洗好的盘子一个摞一个叠在深桶里：最先放进去的 1 号盘子被压在最底下，最后放进去的 5 号盘子最先被拿走！**阿尔法导师** 笑着说：“这种只在一端进出、**后进先出（LIFO）** 的神奇桶，就是计算机核心数据结构——**栈（Stack）**！”
:::

## 一、栈的两种实现（手写数组栈 vs STL `std::stack`）

- **手写数组栈（极快、可遍历）**：开 `int st[MAXN]; int top = 0;` → 入栈 `st[++top] = x;`、查栈顶 `st[top]`、弹栈 `top--`、判空 `top == 0`！
- **STL 标准栈 `#include <stack>`**：`stack<char> st;` → `st.push(c)`、`st.top()`、`st.pop()`、`st.empty()`、`st.size()`。

### 六级选择题送分神技巧：3 秒识破“非法出栈序列”！
若入栈顺序为 `1, 2, 3, ..., n`（允许随时出栈），合法出栈序列绝不能出现 **“大数后面跟着‘先小后中’”**（如 `3 ... 1 ... 2` ❌）！因为 `3` 出来时 `1` 和 `2` 已经进栈且 `2` 压在 `1` 头顶，`2` 一定比 `1` 先出来！

## 二、MECE 逻辑树：括号匹配检验（`() [] {}`）

:::thinking-card{model="MECE" title="MECE 逻辑树：括号串不合法的 3 种全部可能"}
从左往右扫描括号字符串：遇到左括号 `(` `[` `{` 就压栈；遇到右括号时检查：
1. **右多左少**：栈已经空了（`st.empty()`）却来了个右括号 → ❌ 非法！
2. **类型错配**：栈顶左括号和当前右括号不是一对（如 `[` 配 `)`） → ❌ 非法！
3. **左多右少**：整个字符串扫完了，栈里竟然还没空（`!st.empty()`） → ❌ 非法！
只有上面 3 条全避开，括号串才 100% 合法！
:::

## 三、跟着敲一敲：三种括号全能匹配安检机（15 分钟）

打开小熊猫 C++，新建 `l6_03_stack.cpp`：

:::code-demo{title="使用 std::stack 验证 ()[]{} 括号匹配（l6_03_stack.cpp）" ttsSummary="请看屏幕上的代码，引入 stack 头文件，遇到左括号压栈，遇到右括号先检查非空再核对栈顶配对并弹栈，遍历结束后检查栈为空即合法。"}
```cpp
#include <iostream>
#include <string>
#include <stack>
using namespace std;

bool isValidBrackets(const string &s) {
    stack<char> st;
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else {
            if (st.empty()) return false;   // 情况 1：右多左少
            char t = st.top();
            if ((c == ')' && t != '(') ||
                (c == ']' && t != '[') ||
                (c == '}' && t != '{')) {
                return false;               // 情况 2：类型错配
            }
            st.pop();
        }
    }
    return st.empty();                      // 情况 3：扫完栈必须清空！
}

int main() {
    string s;
    cin >> s;
    cout << (isValidBrackets(s) ? "Yes" : "No") << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以告诉孩子，我们之前在 L5 学的**递归调用栈**、平时编辑器里按 **`Ctrl + Z` 撤销**，底层全都是今天学的 **栈（LIFO）** 在默默工作！
:::

## 四、星图小结与口诀

> **栈像叠盘后进先，操作全在栈顶干；取值弹栈先判空，防雷不崩记心间；括号匹配左进右消，扫完空栈才过关！**

点击进入 **30 分钟闯关练习** 吧！
