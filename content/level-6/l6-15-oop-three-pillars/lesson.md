---
id: "l6-15-oop-three-pillars"
level: 6
order: 15
type: "lesson"
title: "面向对象三大特征：封装、继承与多态（含 virtual 虚函数）"
subtitle: "星舰舰队家族大升级！看懂公有继承、派生类构造顺序与虚函数多态的终极魔力！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K05-OOP"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（OOP 三大支柱与多态成立三要素）"
  applyScene: "封装护数据、继承复用代码、多态统一接口——运行期多态必须满足：继承 + virtual 虚函数重写 + 基类指针/引用调用！"
devcppSkills:
  - "读懂并编写公有继承派生类与 virtual 虚函数代码，准确追踪父子类构造/析构顺序"
parentGuide:
  summary: "面向对象最著名的三大特征——**封装（Encapsulation）、继承（Inheritance）、多态（Polymorphism）**是 GESP 六级选择与阅读程序题的必考常客！特别提醒两个超级易错点：① 创建子类对象时**先构造父类、再构造子类**，销毁时**先析构子类、再析构父类**；② 只有基类函数加了 `virtual`，通过基类指针 `Base* p = &child;` 调用时才会触发**动态多态（调用子类版本）**！"
  commonPitfalls:
    - "如果基类的函数**没有写 `virtual`**，即使基类指针 `Animal* p = &dog;` 指向一只狗，调用 `p->speak()` 依然只会傻傻调用基类 `Animal::speak()`！加上 `virtual` 后才能根据真实对象类型调用 `Dog::speak()`！"
  guidingQuestions:
    - "新建一个子类对象 `Derived d;` 再销毁它时，父类和子类的构造函数、析构函数一共 4 句话会按怎样的顺序打印？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 C++ 中，如果想通过基类指针 `Animal* p` 让猫和狗在调用 `p->speak()` 时分别发出“喵”和“汪”（运行期多态），必须满足哪三个缺一不可的条件？（结论→原因→举个加 `virtual` 和不加 `virtual` 输出截然不同的代码例子→再确认）"
externalRefs:
  - title: "OI Wiki：C++ 面向对象（继承与多态）"
    url: "https://oi-wiki.org/lang/class/"
---

:::story
星舰学院要建造**侦察舰**、**护卫舰**和**医疗舰**——它们全都有血量、名字和飞行引擎，但按下「启动技能」键时，侦察舰隐身、护卫舰开盾、医疗舰回血！怎么做到**不把公共代码复制三遍，还能一条指令统一指挥全舰队**？答案就是 OOP 三大支柱：**封装、继承与多态**！
:::

## 一、金字塔原理：OOP 三大特征与考场核心规则

:::thinking-card{model="PYRAMID" title="金字塔原理：封装 · 继承 · 多态一次通透！"}
1. **封装（Encapsulation）**：把数据藏进 `private`，只暴露安全的 `public` 接口（如银行账户防透支）。
2. **继承（Inheritance）**：`class Child : public Parent { ... };`
   - 子类自动拥有父类的 `public` 和 `protected` 成员（但无法直接访问父类的 `private` 成员！）。
   - **构造/析构铁律**：创建子类时 **先构造父类 → 再构造子类**；销毁时 **先析构子类 → 再析构父类**！（像先盖一楼再盖二楼，拆楼时必须先拆二楼再拆一楼！）
3. **多态（Polymorphism）**：同一个接口、不同对象表现出不同行为！
   - **静态多态（编译期）**：函数重载、运算符重载；
   - **动态多态（运行期，六级高频考点！）**：必须同时满足三大条件：
     1. 存在**公有继承**关系；
     2. 基类成员函数声明为 **`virtual` 虚函数**，且派生类对其进行了重写（`override`）；
     3. 通过**基类指针（`Base*`）或基类引用（`Base&`）**指向派生类对象并调用该虚函数！
:::

## 二、跟着敲一敲：`virtual` 虚函数动态多态实验（15 分钟）

打开小熊猫 C++，新建 `l6_15_oop_poly.cpp`，把代码里的 `virtual` 先保留跑一遍，再试着删掉 `virtual` 对比输出差异：

:::code-demo{title="继承构造顺序与 virtual 虚函数多态演示（l6_15_oop_poly.cpp）" ttsSummary="请看屏幕上的代码，基类 Ship 声明了 virtual 虚函数 skill，派生类 ScoutShip 和 MedicShip 分别重写了 skill；通过基类指针数组统一调用 skill 时，程序会根据每个对象真实身份触发不同技能。"}
```cpp
#include <iostream>
using namespace std;

class Ship {
public:
    Ship() { cout << "1. [基类构造] Ship\n"; }
    virtual ~Ship() { cout << "4. [基类析构] Ship\n"; }
    virtual void skill() const {
        cout << "普通星舰：加速巡航\n";
    }
};

class ScoutShip : public Ship {
public:
    ScoutShip() { cout << "2. [派生构造] ScoutShip\n"; }
    ~ScoutShip() override { cout << "3. [派生析构] ScoutShip\n"; }
    void skill() const override {
        cout << "侦察舰：开启光学隐身！\n";
    }
};

class MedicShip : public Ship {
public:
    void skill() const override {
        cout << "医疗舰：释放全队护盾修复！\n";
    }
};

void castSkill(const Ship& s) {
    s.skill();      // 基类引用触发动态多态！
}

int main() {
    ScoutShip scout;
    MedicShip medic;
    castSkill(scout);
    castSkill(medic);
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子重点记住一个考场加分细节——当基类有虚函数并且可能通过基类指针 `delete p;` 销毁子类对象时，基类的析构函数最好也加上 **`virtual ~Ship()`（虚析构函数）**，这样就能确保子类的析构函数也被完整调用而不漏清理！
:::

## 三、星图小结与口诀

> **封装藏数护安全，继承复用父传子；建楼先父后子类，拆楼先子后父类；多态三件套牢记：继承、虚函、基指调！**

点击下方进入 **30 分钟闯关练习** 吧！
