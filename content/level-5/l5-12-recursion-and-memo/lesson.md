---
id: "l5-12-recursion-and-memo"
level: 5
order: 12
type: "lesson"
title: "俄罗斯套娃的艺术：递归、调用栈复杂度与记忆化优化"
subtitle: "彻底看懂‘自己调用自己’的两大要素，并用记忆化数组把 O(2^n) 一秒提速成 O(n)！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K06-RECURSION"
  - "L5-K02-COMPLEXITY"
thinkingTool:
  model: "PREP"
  kidName: "PREP 表达法（解释朴素递归斐波那契为何慢到爆炸）"
  applyScene: "画调用树发现大量重复计算，讲透记忆化数组 memo[] 如何把指数级救回线性 O(n)"
devcppSkills:
  - "熟练编写带明确终止条件的递归函数（阶乘/汉诺塔/记忆化斐波那契），警惕栈溢出（Stack Overflow）"
parentGuide:
  summary: "递归（函数自己调用自己）是初学者的一道大关，但它也是后面分治、归并、快排、DFS 和树遍历的共同基石！让孩子把递归想象成‘拆俄罗斯套娃’：必须有最小的实心娃娃当**终止出口**，而且每次调用都要把问题**缩小一步**！"
  commonPitfalls:
    - "没有终止条件或规模没有缩小的递归会无限嵌套，几万层后把系统调用栈撑爆（Stack Overflow / RE）！"
    - "朴素递归 `fib(n) = fib(n-1) + fib(n-2)` 时间复杂度是指数级 $O(2^n)$（算 fib(45) 都要跑好几秒！），加一个 `memo[]` 记事本数组后瞬间提速到 $O(n)$！"
  guidingQuestions:
    - "递归求阶乘 `fact(n) = n * fact(n - 1)` 时，它的时间复杂度和调用栈空间复杂度分别是多少？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么直接写递归 `fib(n) = fib(n-1) + fib(n-2)` 算到第 45 项就卡死，而加上一个 `memo[]` 记忆化数组之后瞬间秒算出来？（结论→原因→举出 fib(5) 里 fib(3) 被重复算了 2 次的例子→再确认）"
externalRefs:
  - title: "OI Wiki：递归与分治"
    url: "https://oi-wiki.org/basic/divide-and-conquer/"
---

:::story
星仔打开一只精致的俄罗斯套娃，大娃娃里套着中娃娃，中娃娃里套着小娃娃，直到最里面那个打不开的实心迷你娃娃！**阿尔法导师** 笑着说：“在 C++ 里，如果一个函数在内部**自己调用规模更小的自己**，直到碰上最小实心出口停下来，就叫 **递归（Recursion）**！”
:::

## 一、写出安全递归的两条生死线

任何递归函数必须同时具备：
1. **递归边界（终止出口）**：最小子问题直接 `return` 答案（否则无限递归导致**栈溢出 Stack Overflow**！）。
2. **缩小规模的递推调用**：每一次自己调自己，参数必须严格朝着终止出口靠近！

### 递归的时间与空间复杂度分析（五级必考！）
- **单分支线性递归**（如 `fact(n) = n * fact(n - 1)`）：调用链深 $n$ 层 → 时间 $O(n)$，**调用栈空间复杂度 $O(n)$**（递归每一层都要在内存栈里压一帧现场！）。
- **经典汉诺塔 `hanoi(n)`**：把 $n$ 个圆盘从 A 移到 C，需要移 $n-1$ 个去 B + 移最底盘 + 再移 $n-1$ 个去 C → 步数 $f(n) = 2f(n-1) + 1 = 2^n - 1$，时间复杂度 **$O(2^n)$**！

## 二、递归的超级优化术：记忆化搜索（Memoization）

:::thinking-card{model="PREP" title="PREP 表达法：用一个备忘录数组把 $O(2^n)$ 变 $O(n)$！"}
- **P（观点）**：给重叠子问题的递归加上记忆化数组 `memo[]`，能把指数爆炸 $O(2^n)$ 瞬间降为线性 $O(n)$！
- **R（理由）**：朴素递归 `fib(n-1) + fib(n-2)` 会把相同的 `fib(3)`、`fib(4)` 重复算成千上万遍；记忆化把每个算过的结果立刻贴在备忘录墙上，下次遇到直接 $O(1)$ 查表返回！
- **E（例子）**：算 `fib(45)`：朴素递归要调用 **20 多亿次**卡死；加 `memo[]` 后每个状态只算 1 次，总共不到 **90 次**调用瞬间出结果！
- **P（重申）**：除了记忆化，把递归改写成自底向上的循环递推，还能把栈空间从 $O(n)$ 进一步省到 $O(1)$！
:::

## 三、跟着敲一敲：记忆化斐波那契 + 汉诺塔演示（15 分钟）

打开小熊猫 C++，新建 `l5_12_recursion.cpp`：

:::code-demo{title="记忆化递归优化与汉诺塔演示（l5_12_recursion.cpp）" ttsSummary="请看屏幕上的代码，先演示了带 memo 备忘录数组的记忆化递归求斐波那契第 60 项，随后演示了经典三柱汉诺塔递归打印移动步骤。"}
```cpp
#include <iostream>
using namespace std;

long long memo[100];   // 全局自动清零，0 表示“还没算过”

long long fibMemo(int n) {
    if (n <= 2) return 1;
    if (memo[n] != 0) return memo[n];             // 算过？直接 O(1) 查备忘录返回！
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);    // 没算过才算，并顺手记进备忘录！
    return memo[n];
}

void hanoi(int n, char from, char aux, char to) {
    if (n == 1) {
        cout << from << " -> " << to << endl;
        return;
    }
    hanoi(n - 1, from, to, aux);   // 把上面 n-1 个借 to 搬去 aux
    cout << from << " -> " << to << endl;
    hanoi(n - 1, aux, from, to);   // 把那 n-1 个借 from 搬去 to
}

int main() {
    cout << "记忆化秒算 fib(50) = " << fibMemo(50) << endl;
    cout << "3 层汉诺塔搬运步骤:" << endl;
    hanoi(3, 'A', 'B', 'C');
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以和孩子把 `hanoi(3, ...)` 打印出的 7 步拿 3 枚大小不同的硬币亲手在桌上摆一遍——当孩子亲手走通“把上两枚挪到中间柱 → 挪大硬币 → 把上两枚挪回来”，递归那种“相信子问题已经被自动解决”的魔力就一下子打通啦！
:::

## 四、星图小结与口诀

> **递归两根保命绳：出口边界 + 规模缩；不设出口必爆栈，重叠子题备忘记；汉诺塔步 $2^n-1$，记化一加变线性！**

点击下方进入 **30 分钟闯关练习** 吧！
