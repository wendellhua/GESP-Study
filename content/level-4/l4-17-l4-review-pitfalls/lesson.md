---
id: "l4-17-l4-review-pitfalls"
level: 4
order: 17
type: "review"
title: "第四星域大盘点：L4 八大知识块全景复盘与 10 大避坑"
subtitle: "收官整个 Phase 2（GESP 1–4 级基础语法全景）！扫清指针/结构体/排序/文件 10 大红灯坑"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K01-PTR"
  - "L4-K02-ARR2D"
  - "L4-K03-STRUCT"
  - "L4-K04-FUNC-BASIC"
  - "L4-K04-FUNC-PASS"
  - "L4-K05-RECURRENCE"
  - "L4-K06-SORT-ALGO"
  - "L4-K06-COMPLEXITY"
  - "L4-K07-FILE"
  - "L4-K08-EXCEPT"
thinkingTool:
  model: "PREP"
  kidName: "小小讲师四句话（PREP 表达法 · 四级错题总清零）"
  applyScene: "打开错题本把指针、结构体、排序稳定性与文件重定向历史错题讲给家长听"
devcppSkills:
  - "综合运用模块化函数、结构体、sort、断点调试完成四级限时双题演练"
parentGuide:
  summary: "恭喜孩子走到 GESP 四级终极总复习！通过四级意味着孩子已经彻底拿下了 C++11 全部核心语法基础与基础算法，即将迈入五至八级的真正算法竞赛殿堂！本课用 10 大红灯榜做最后体检，随后即可进入 L4-18 全真模拟考与 L4 静态大题库智能刷题！"
  commonPitfalls:
    - "四级客观题分值最密集的四大易错点：指针与引用的区别、结构体指针 `->` 与结尾分号、三大排序的稳定性与最好/最坏复杂度、freopen 的 `\"r\"`/`\"w\"` 模式！"
  guidingQuestions:
    - "请你一口气回答：冒泡/选择/插入哪两个稳定？结构体定义末尾别漏什么？freopen 写输入文件用什么模式？"
  prepPrompt: "请孩子进入平台「诊断与错题本中心」，任选 3 道四级错题用 PREP 四句话讲给爸爸妈妈听，确保轻装上阵 L4-18 全真模拟考！"
externalRefs:
  - title: "洛谷 B4040 [GESP202409 四级] 黑白方块"
    url: "https://www.luogu.com.cn/problem/B4040"
  - title: "洛谷 B4041 [GESP202409 四级] 区间排序"
    url: "https://www.luogu.com.cn/problem/B4041"
---

:::story
函数工坊镇的毕业钟声敲响啦！只要在下一课 **`L4-18` 四级全真模拟考** 中稳稳过关，你就正式打通了 **GESP 1–4 级全部 C++ 基础与初级算法星域**！出发前，**阿尔法导师** 献上四级 8 大知识块全景地图与 10 大高危失分红灯榜！
:::

## 一、GESP 四级 8 大官方知识块全景图

| 编号 | 官方知识块 | 核心必记抓手 |
| :---: | --- | --- |
| `L4-K01` | 指针基础 | `&` 取地址、`*` 解引用、`nullptr` 护盾；`int *p, *q;` 防星号陷阱；指针传参传 `&x` |
| `L4-K02` | 二维/多维数组 | **严禁变长数组 VLA**；行优先连续存放；初始化/传参**不可省略列数**；方向数组 `dr/dc` |
| `L4-K03` | 结构体 | 结尾**必加分号 `;`**；普通变量用 `.`、指针用 `->`；嵌套结构体；`const Student &s` 只读高效传参 |
| `L4-K04` | 函数与作用域 | **不含匿名函数/运算符重载**；后定义先声明；全局清零/局部遮蔽；值传递/引用 `&`/指针 `*` |
| `L4-K05` | 递推算法 | 初始条件 + 递推关系式；一维爬楼梯/Recamán、二维网格寻路/杨辉三角；防溢出开 `long long` |
| `L4-K06` | 排序与复杂度 | 内/外排序；**冒插稳、选不稳**；冒泡/选择/插入均 $O(n^2)$ 额外空间 $O(1)$；多项式 vs 指数 $O(2^n)$ |
| `L4-K07` | 文件操作 | `freopen("a.in","r",stdin)` 与 `"w", stdout`；`<fstream>`：`ifstream` 读、`ofstream` 写、`fstream` 读写 |
| `L4-K08` | 异常处理 | `try` 监视、`throw` 抛出立刻跳过剩余代码、`catch` 按类型接住、`catch(...)` 万能兜底放最后 |

## 二、四级考场“10 大高危失分红灯榜”

:::warning
1. **写 `int *p, q;` 以为 `q` 也是指针** → `q` 只是普通 `int`！
2. **对未初始化野指针或 `nullptr` 解引用 `*p`** → 程序当场崩溃（RE）！
3. **写 `int a[n][m];` 变长数组或 `int a[2][]` 省略列数** → 违反四级 C++11 规范 / 编译报错！
4. **结构体 `struct S { ... }` 结尾漏分号 `;`** → 必报红字！
5. **用结构体指针写 `p.x` 或 `*p.x`** → 必须写 **`p->x`** 或 `(*p).x`！
6. **以为选择排序是稳定排序** → 牢记“**冒插稳、选择不稳**”！
7. **插入排序写成 `a[j] >= key`** → 必须严格大于 `>` 才稳定！
8. **`std::sort(a + 1, a + n)` 漏写 `+ 1`** → 左闭右开，排 `a[1..n]` 必须是 `sort(a + 1, a + n + 1)`！
9. **`freopen` 把 `"r"` 和 `"w"` 或 `stdin`/`stdout` 写反** → 输入用 `"r", stdin`，输出用 `"w", stdout`！
10. **以为 `throw` 之后 `try` 块里后面的代码还会执行** → `throw` 立刻中断当前 `try` 块直奔 `catch`！
:::

:::code-demo{title="GESP 四级综合考场标准框架" ttsSummary="请看屏幕上的四级考场综合框架，展示了结构体定义、常引用自定义比较函数以及标准头文件组合。"}
```cpp
#include <iostream>
#include <cstdio>
#include <string>
#include <algorithm>
#include <cmath>
using namespace std;

struct Item {
    int id;
    long long val;
};

bool cmpItem(const Item &a, const Item &b) {
    if (a.val != b.val) return a.val > b.val;
    return a.id < b.id;
}

int main() {
    // 若参加 CSP 复赛记得在开头按题目要求加两行 freopen；GESP 机考和洛谷提交不用加！
    return 0;
}
```
:::

:::thinking-card{model="PREP" title="PREP 表达法：考前把错题清零，稳拿 90+！"}
点击顶部进入 **「诊断与错题本」**，把四级还没攻克的错题用 PREP 四句话讲清，准备迎接 **`L4-18` 四级全真模拟考**（含 2 套精编卷 + L4 静态大题库一键智能组卷）！
:::

点击下方完成本课考前最后热身吧！
