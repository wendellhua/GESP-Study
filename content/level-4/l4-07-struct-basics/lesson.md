---
id: "l4-07-struct-basics"
level: 4
order: 7
type: "lesson"
title: "角色属性卡：结构体定义、结构体数组与字典查找"
subtitle: "把姓名、语文、数学、总分打包进一张自定义卡片，轻松管理复杂对象！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K03-STRUCT"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（金字塔原理 · 对象属性打包）"
  applyScene: "不再把同一个学生的姓名、学号、分数拆散放进 4 个孤立数组，打包成一个完整结构体！"
devcppSkills:
  - "规范定义 struct 类型（牢记右花括号后的分号 ;！）与结构体数组"
parentGuide:
  summary: "结构体（struct）是把多种不同类型的数据‘装订成一张完整信息卡’的神器！就像游戏里的角色卡（包含 string 名字、int 血量、double 速度），以后给学生按总分排序再也不会出现‘分数排好了、名字没跟着动’的惨案！"
  commonPitfalls:
    - "定义结构体 `struct Student { ... };` 时，结尾右花括号后面**必须写英文分号 `;`**！这是 90% 初学者第一次写结构体必报的错！"
    - "访问普通结构体变量的成员使用英文小数点 `.`（例如 `stu[i].name`、`stu[i].score`）。"
  guidingQuestions:
    - "如果用两个分开的数组 name[] 和 score[] 存学生信息，给 score[] 交换顺序时最容易出什么错？用 struct 有什么好处？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么管理全班学生的“学号、姓名、总分”时，用结构体数组 `Student stu[100]` 比开 3 个零散的一维数组更不容易出错？（结论→原因→举个交换两个人成绩时名字跟着一起走的例子→再确认）"
externalRefs:
  - title: "OI Wiki：结构体 struct"
    url: "https://oi-wiki.org/lang/struct/"
  - title: "洛谷 B3927 [GESP202312 四级] 小杨的字典"
    url: "https://www.luogu.com.cn/problem/B3927"
---

:::story
函数工坊镇要评选“全能星舰小英雄”，每位选手都有**姓名（`string`）、语文分（`int`）、数学分（`int`）、总分（`int`）** 4 项数据！以前如果拆成 4 个数组，交换排名时漏换一个数组就张冠李戴了！今天 **阿尔法导师** 教 **星仔** 打造专属角色信息卡——**结构体（`struct`）**！
:::

## 一、搭积木金字塔：定义结构体与结构体数组

:::thinking-card{model="PYRAMID" title="金字塔原理：把同属一个对象的零散属性打包成 struct"}
```cpp
struct Student {      // 1. 定义一种全新的自定义数据类型叫 Student
    string name;      // 成员变量：姓名
    int math;         // 成员变量：数学成绩
    int code;         // 成员变量：编程成绩
    int total;        // 成员变量：总分
};                    // 2. 警告：结尾这个英文分号 ; 绝不能忘！
```
- **创建单个角色卡**：`Student s;` → 用**点号 `.`** 读写成员：`s.name = "Xingzai"; s.total = s.math + s.code;`。
- **创建结构体数组（一叠角色卡）**：`const int MAXN = 105; Student cls[MAXN];` → 访问第 `i` 个人的姓名：`cls[i].name`！
- **整体打包交换**：`swap(cls[i], cls[j]);` 一句话就能把姓名、数学、编程、总分**整张卡一起搬家**，永不张冠李戴！
:::

## 二、跟着敲一敲：真题思想——双语词典与总分冠军（15 分钟）

先用结构体数组实现 **2023 年 12 月四级真题《小杨的字典》(B3927)** 的核心查词模块：每条词典记录打包成一个 `struct Entry { string src; string dst; };`！

打开小熊猫 C++，新建 `l4_07_dict.cpp`：

:::code-demo{title="结构体数组实战：星际双语字典查词（l4_07_dict.cpp）" ttsSummary="请看屏幕上的代码，定义了包含源单词和译文的 Entry 结构体和定长结构体数组，封装了查词函数并按标点切分整句文章，找不到词典项时自动替换为 UNK。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Entry {
    string wordA;
    string wordB;
};   // 牢记结构体结尾的分号！

const int MAXN = 105;
Entry dict[MAXN];
int dictSize = 0;

string lookup(string w) {
    for (int i = 0; i < dictSize; i++) {
        if (dict[i].wordA == w) return dict[i].wordB;
    }
    return "UNK";
}

int main() {
    cin >> dictSize;
    for (int i = 0; i < dictSize; i++) {
        cin >> dict[i].wordA >> dict[i].wordB;
    }
    string text;
    cin >> text;

    string cur = "";
    for (int i = 0; i < (int)text.size(); i++) {
        char c = text[i];
        if (c >= 'a' && c <= 'z') {
            cur += c;
        } else {
            if (!cur.empty()) {
                cout << lookup(cur);
                cur = "";
            }
            cout << c;
        }
    }
    if (!cur.empty()) cout << lookup(cur);
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：这份仅 40 行的代码就已经完整 AC 了 2023 年 12 月 CCF GESP 四级真题《小杨的字典》（洛谷 `B3927`）！可以陪孩子亲手测样例 `2 / abc a / d def / abc.d.d.abc.abcd.`，输出 `a.def.def.a.UNK.`！
:::

## 三、星图小结与口诀

> **结构体把属性包，类型各异能同巢；定义末尾加分号，成员访问用点号；整卡交换不串行，结构数组威力高！**

点击下方进入 **30 分钟闯关练习**，再上洛谷拿下四级真题 `B3927 小杨的字典` 吧！
