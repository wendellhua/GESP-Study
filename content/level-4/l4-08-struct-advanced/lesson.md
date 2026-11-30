---
id: "l4-08-struct-advanced"
level: 4
order: 8
type: "lesson"
title: "结构体进阶：嵌套结构体、结构体指针 -> 与 const 护盾"
subtitle: "100% 吃透四级考纲结构体全部高阶考点：嵌套、箭头运算符 -> 与 const 传参！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K03-STRUCT"
  - "L4-K01-PTR"
  - "L4-K04-FUNC-PASS"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE 逻辑树 · 结构体成员访问 . vs ->）"
  applyScene: "普通结构体变量用点号 . ，结构体指针用箭头 -> ，分工明确零混淆"
devcppSkills:
  - "熟练使用嵌套结构体（如 Hero.birth.year）、结构体指针 p->hp 与 const Student &s 只读传参"
parentGuide:
  summary: "CCF 四级官方考纲特别列出了 4 个结构体进阶细节：结构体嵌套结构体、结构体指针（->）、结构体作函数参数、结构体中 const 的使用场景！这节课全部一次性讲透、练实，不留任何盲区！"
  commonPitfalls:
    - "有了结构体指针 `Student *p = &s;`，写 `p.name` 会报错！要么写成 `(*p).name`（括号不能省，因为点号优先级高于星号！），要么用最帅的箭头写法 **`p->name`**！"
    - "函数参数写 `const Student &s`（常引用）一举两得：既像引用一样不用拷贝整张大卡片（超快！），又有 `const` 玻璃罩保护防止函数内部手抖改坏数据！"
  guidingQuestions:
    - "对于结构体指针 p，`p->hp` 和 `(*p).hp` 意思一样吗？为什么不能漏括号写成 `*p.hp`？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：把一个很大的结构体传给一个只需要打印信息的函数时，为什么 `void print(const Student &s)` 是最优秀的写法？（结论→原因→对比值传递拷贝慢和普通引用怕误改→再确认）"
externalRefs:
  - title: "洛谷 B3851 [GESP202306 四级] 图像压缩"
    url: "https://www.luogu.com.cn/problem/B3851"
---

:::story
星舰角色卡升级啦！每位星舰长不仅有名字和血量，还带有一张内置的 **“出生日期小卡（年/月/日）”**，而且维修机器人还要拿着 **结构体指针** 远程读取数据——但为了防止机器人手抖把船长名字改乱，必须套上一层 **`const` 透明玻璃罩**！
:::

## 一、结构体进阶 4 大官方考点全通关

### 1. 结构体嵌套结构体（卡里套小卡！）
```cpp
struct Date {
    int year, month, day;
};
struct Captain {
    string name;
    int level;
    Date birthday;   // 结构体里嵌套另一个结构体！
};
```
访问嵌套成员只需连用点号：**`cap.birthday.year = 2016;`**！

### 2. 结构体指针与箭头运算符 `->`
:::thinking-card{model="MECE" title="MECE 逻辑树：访问结构体成员什么时候用 `.`、什么时候用 `->`？"}
- **左边是普通结构体变量**（如 `cap`、`cls[i]`） → 用**小数点 `.`**：`cap.level`
- **左边是指向结构体的指针**（如 `Captain *p = &cap;`） → 用**箭头 `->`**：**`p->level`**（完全等价于 `(*p).level`，既简洁又绝不会漏括号！）
:::

### 3. 结构体做函数参数 + `const` 护盾（考纲必考！）
在 C++ 中，结构体的 `const` 有两个高频应用场景：
1. **常引用参数 `void printCard(const Captain &c)`**：不拷贝大结构体（省时省内存），同时锁死只读权限，函数里敢写 `c.level = 0;` 编译器立刻红灯拦住！
2. **只读指针参数 `const Captain *p` 或常结构体对象 `const Captain HERO = ...;`**：同样表示“只许看、不许改”！

## 二、跟着敲一敲：嵌套结构体 + 指针 `->` + `const` 护盾全演练（15 分钟）

打开小熊猫 C++，新建 `l4_08_struct_pro.cpp`，一次性亲手验证 4 大进阶语法：

:::code-demo{title="结构体嵌套、指针箭头与 const 护盾（l4_08_struct_pro.cpp）" ttsSummary="请看屏幕上的代码，先定义了嵌套日期的 Captain 结构体，演示了用 const 常引用只读打印信息，再用结构体指针通过箭头运算符升级等级并修改嵌套成员。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Date {
    int y, m, d;
};

struct Captain {
    string name;
    int level;
    Date joinDate;   // 嵌套结构体
};

// 场景 1：const 常引用传参——高效不拷贝，且只读防误改！
void showCaptain(const Captain &c) {
    cout << c.name << " | Lv." << c.level
         << " | 入学: " << c.joinDate.y << "-" << c.joinDate.m << "-" << c.joinDate.d << endl;
}

// 场景 2：结构体指针传参——用箭头 -> 修改真身！
void levelUp(Captain *p) {
    if (p == nullptr) return;
    p->level += 1;
}

int main() {
    Captain xing = {"Xingzai", 3, {2026, 9, 1}};
    showCaptain(xing);

    Captain *ptr = &xing;
    levelUp(ptr);
    ptr->joinDate.d = 15;   // 指针用 -> 取到 joinDate，再用 . 取 d！
    showCaptain(xing);
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以指着 `ptr->joinDate.d` 让孩子讲清为什么前面是箭头 `->`、后面是点号 `.`——因为 `ptr` 是指针所以用 `->`，拿到 `joinDate` 后它是一个普通结构体变量所以用 `.`！这一句能秒懂，指针和结构体就全部通透啦！
:::

## 三、星图小结与口诀

> **结构嵌套点连点，指针访问箭号 `->`；`p->x` 就是 `(*p).x`，大卡传参 `const &` 最优雅！**

点击下方进入 **30 分钟闯关练习** 吧！
