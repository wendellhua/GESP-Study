---
id: "l6-14-oop-class-basics"
level: 6
order: 14
type: "lesson"
title: "面向对象初体验：类（class）、对象与构造/析构函数"
subtitle: "用星舰蓝图与实体造舰，一次彻底吃透 C++ `class`、访问权限、构造函数与析构函数！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K05-OOP"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（`public` / `protected` / `private` 权限对照表）"
  applyScene: "类是图纸、对象是实体；把数据藏进 private，用 public 成员函数当安全柜台，构造生、析构灭！"
devcppSkills:
  - "掌握 class 与 struct 默认权限差异、构造函数（含初始化列表与重载）和析构函数调用顺序"
parentGuide:
  summary: "面向对象编程（OOP）是 GESP 六级客观题（选择/判断）的超高频考点！不用背干巴巴的大学教材，记住最形象的比喻：**类（`class`）= 星舰设计蓝图**，**对象（object）= 按蓝图造出来的星舰实体**，**构造函数 = 出生自动上电初始化**，**析构函数 = 销毁离场自动断电清理**！"
  commonPitfalls:
    - "六级考场高频挖坑点：`class` 成员**默认是 `private`（私有）**，而 `struct` 成员**默认是 `public`（公有）**！还有：构造函数和析构函数都**不能写返回值类型**（连 `void` 都不能写！），析构函数 `~ClassName()` 不能带任何参数且不能重载！"
  guidingQuestions:
    - "局部作用域里按顺序创建了两个对象 `StarShip a, b;`，当函数结束离开作用域时，`a` 和 `b` 谁的析构函数会先执行？（提示：就像栈一样先构造的后析构！）"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：C++ 中 `class` 和 `struct` 的最核心区别是什么？构造函数和析构函数在名字、参数、返回值和执行时机上各有什么特点？（结论→原因→举个类 `Hero` 的构造与 `~Hero` 析构代码例子→再确认）"
externalRefs:
  - title: "OI Wiki：C++ 类与面向对象基础"
    url: "https://oi-wiki.org/lang/class/"
---

:::story
星舰工厂要批量造出 100 艘星舰，如果只用散装变量 `hp1, hp2, speed1, speed2...` 很快就会乱成一锅粥！**阿尔法导师** 亮出一张全息工程蓝图：“在 C++ 里，我们可以把**属性（成员变量）**和**动作（成员函数）**打包进同一张图纸——这就是 **类（`class`）** 与 **面向对象编程（OOP）**！”
:::

## 一、MECE 逻辑树：类、访问控制与构造/析构全图鉴

:::thinking-card{model="MECE" title="MECE 逻辑树：C++ class 六级必考核心规则"}
1. **类（`class`）vs 对象（object）**：类是抽象模板（不占运行实例内存），对象是按类造出的具体实例。
2. **三大访问权限（`class` 默认 `private`，`struct` 默认 `public`！）**：
   - `public`：类内、派生类、类外**全部可见**；
   - `protected`：类内和**派生类（子类）**可见，类外不可直接访问；
   - `private`：仅**本类内部**（及友元）可见，外部和子类都不能直接摸！
3. **构造函数（出生礼）**：与类**完全同名**、**无返回值类型（不能写 `void`！）**、可以**带参和重载**，创建对象时**自动调用**！
4. **析构函数（告别礼）**：名字是 **`~类名()`**、无返回值类型、**绝不能带参数（不能重载）**，对象生命周期结束时**自动按“先构造、后析构”的栈序调用**！
:::

## 二、跟着敲一敲：星舰类构造与析构顺序实验（15 分钟）

打开小熊猫 C++，新建 `l6_14_oop_class.cpp`，仔细观察输出里构造与析构的先后顺序：

:::code-demo{title="C++ class 封装、构造与析构顺序实验（l6_14_oop_class.cpp）" ttsSummary="请看屏幕上的代码，定义 StarShip 类，将名字和血量藏在 private 中，通过构造函数和 public 成员函数安全读写；在 main 中依次创建两艘星舰，观察退出作用域时析构函数按后进先出的顺序自动触发。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

class StarShip {
private:
    string name;
    int hp;

public:
    // 带参构造函数（使用成员初始化列表）
    StarShip(string n, int h) : name(n), hp(h) {
        cout << "[构造] 星舰 " << name << " 发射升空，HP=" << hp << endl;
    }

    // 析构函数：无参数、无返回值，前面加 ~
    ~StarShip() {
        cout << "[析构] 星舰 " << name << " 返航退役！" << endl;
    }

    void takeDamage(int dmg) {
        hp = (hp > dmg) ? (hp - dmg) : 0;
        cout << name << " 受损 " << dmg << "，剩余 HP=" << hp << endl;
    }
};

int main() {
    StarShip a("星图一号", 100);
    StarShip b("银河二号", 80);
    a.takeDamage(30);
    return 0;
    // 离开 main 时：先析构 b，再析构 a！（栈序 LIFO）
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺手问孩子一个小问题：“为什么成员函数可以随时改 `private` 里的 `hp`，但 `main()` 函数里如果写 `a.hp = -999;` 编译器会立刻报错拒绝？”——这就自然引出下节课“封装保护数据合法性”的核心思想！
:::

## 三、星图小结与口诀

> **类为蓝图物为舰，class 默认是私有；构造同名无返回，析构波浪不带参；先造后拆如叠盘，封装护数最安全！**

点击下方进入 **30 分钟闯关练习** 吧！
