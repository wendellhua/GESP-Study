---
id: "l6-04-queue-and-circular"
level: 6
order: 4
type: "lesson"
title: "排队的规矩：队列（FIFO）与防假溢出的循环队列"
subtitle: "掌握先进先出队列、STL std::queue，以及六级客观题必考的循环队列取模公式！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K06-STACK-QUEUE"
thinkingTool:
  model: "PREP"
  kidName: "PREP 表达法（讲透循环队列为什么特意空留 1 格！）"
  applyScene: "解释循环队列用 (rear + 1) % CAP == front 判满以区分 front == rear 判空"
devcppSkills:
  - "熟练使用 std::queue（push/pop/front/back/empty）及手写取模循环队列"
parentGuide:
  summary: "队列（Queue）就像超市结账排队——先排的人先结账离开，叫**先进先出（FIFO）**！它是后面 BFS 广度优先搜索的心脏！特别提醒：GESP 六级选择题几乎必考**循环队列（数组大小 M）的判空、判满和长度计算公式**！"
  commonPitfalls:
    - "普通数组队列不断出队后，队头前面空出一大堆格子却不能重复利用（叫“假溢出”）；把数组首尾用 `% M` 弯成一个圆环就是**循环队列**！"
    - "容量为 `M` 的循环队列如果空留 1 格区分空满：最多存 **`M - 1`** 个元素；判空 `front == rear`；判满 **`(rear + 1) % M == front`**；当前元素个数 **`(rear - front + M) % M`**！"
  guidingQuestions:
    - "在一个数组长度为 6 的循环队列中，如果 `front = 4, rear = 1`，目前队列里一共排着几个元素？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么长度为 `M` 的循环队列通常只存放 `M - 1` 个元素，故意浪费 1 个空位？（结论→原因→举出不空 1 格时队空和队满都是 front==rear 撞车的例子→再确认）"
externalRefs:
  - title: "OI Wiki：队列"
    url: "https://oi-wiki.org/ds/queue/"
---

:::story
如果说栈是食堂叠盘子，那 **队列（Queue）** 就是森罗游乐园的过山车排队通道——**先来的先上车（先进先出 FIFO）**，从队尾 `rear` 进队、从队头 `front` 出队！可如果通道是直的，人走完前面空出一大截，队尾却撞墙了——把通道首尾弯成圆环，就是酷炫的 **循环队列**！
:::

## 一、STL 队列 `std::queue` 与手写循环队列核心公式

### 1. 日常做题神器：`#include <queue>`
`queue<int> q;` → 队尾入队 `q.push(x)`、查队头 `q.front()`、查队尾 `q.back()`、队头出队 `q.pop()`、判空 `q.empty()`、人数 `q.size()`。

### 2. 六级客观题头号必背：循环队列 4 大取模公式（数组大小 `M`）
:::thinking-card{model="PREP" title="PREP 表达法：为什么循环队列要空留 1 格（最多存 M - 1 个）？"}
假设循环队列底层数组为 `q[0 .. M-1]`，`front` 指队头，`rear` 指下一个入队空位：
- **队空条件**：**`front == rear`**
- **队满条件**（特意留 1 个空位区分空/满！）：**`(rear + 1) % M == front`**
- **入队推进**：`q[rear] = x; rear = (rear + 1) % M;`
- **出队推进**：`front = (front + 1) % M;`
- **当前元素个数万能公式**（防止 `rear < front` 出负数！）：**`(rear - front + M) % M`**！
  - *验算*：`M = 6, front = 4, rear = 1` → `(1 - 4 + 6) % 6 = 3` 个（分别在下标 4, 5, 0）！
:::

## 二、跟着敲一敲：手写循环队列 + 约瑟夫报数队列版（15 分钟）

打开小熊猫 C++，新建 `l6_04_queue.cpp`，同时体验循环队列防假溢出与 `std::queue` 简洁模拟报数游戏：

:::code-demo{title="手写循环队列演示（l6_04_queue.cpp）" ttsSummary="请看屏幕上的代码，用定长数组配合取模运算手写了循环队列的判空、判满、长度查询、入队和出队操作，验证了指针绕回下标 0 消除假溢出的过程。"}
```cpp
#include <iostream>
using namespace std;

const int CAP = 5;   // 数组长 5，空留 1 格最多存 4 个元素
int cq[CAP];
int head = 0, tail = 0;

bool isEmpty() { return head == tail; }
bool isFull()  { return (tail + 1) % CAP == head; }
int  getSize() { return (tail - head + CAP) % CAP; }

void enqueue(int x) {
    if (isFull()) { cout << "队列已满！" << endl; return; }
    cq[tail] = x;
    tail = (tail + 1) % CAP;
}

int dequeue() {
    if (isEmpty()) return -1;
    int val = cq[head];
    head = (head + 1) % CAP;
    return val;
}

int main() {
    enqueue(10); enqueue(20); enqueue(30); enqueue(40);
    cout << "出队: " << dequeue() << ", 出队: " << dequeue() << endl;
    enqueue(50); enqueue(60);   // 绕回数组前面复用空位，无假溢出！
    cout << "当前元素个数 = " << getSize() << ", 依次出队: ";
    while (!isEmpty()) cout << dequeue() << " ";
    cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以拿一道典型六级选择题考考孩子：“数组大小 `M = 10` 的循环队列，`front = 7, rear = 2`，队里现在有几个元素？”让孩子直接套 `(2 - 7 + 10) % 10 = 5` 一秒算出来，信心满满！
:::

## 三、星图小结与口诀

> **队列排队先进先，队尾入来队头出；直线队列假溢出，取模弯环变循环；空留一格判队满，长度 `(rear - front + M) % M`！**

点击进入 **30 分钟闯关练习** 吧！
