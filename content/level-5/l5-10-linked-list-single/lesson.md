---
id: "l5-10-linked-list-single"
level: 5
order: 10
type: "lesson"
title: "可拆装的寻宝车厢（上）：单链表的增删查与原地反转"
subtitle: "告别数组插删要整体搬家的烦恼，掌握指针单链表创建、插入、删除与三指针原地反转！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K04-LIST"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（改指针先连后断防断链！）"
  applyScene: "单链表插入节点必须“先连新节点 next，再改前驱 next”，绝不弄丢后面的整串车厢！"
devcppSkills:
  - "掌握 struct Node { int val; Node *next; } 指针单链表操作及三指针反转（prev/cur/nxt）"
parentGuide:
  summary: "链表是五级核心线性数据结构！数组像连成一体的铁皮火车，中间插一节车厢必须把后面 1000 节全往后挪；而链表像用挂钩（指针 next）连起来的寻宝车厢，只要解开 1 个挂钩、挂上新车厢，O(1) 瞬间插删！"
  commonPitfalls:
    - "在节点 `p` 后面插入新节点 `q` 时，顺序绝对不能写反！必须先 `q->next = p->next;`（先牵住后面的手），再 `p->next = q;`！写反会立刻把后面整条链弄丢！"
    - "单链表反转只需三个指针 `prev = nullptr, cur = head, nxt = cur->next`，每次让 `cur->next = prev` 掉头即可！"
  guidingQuestions:
    - "数组和单链表相比：如果要求 1 秒内直接查出第 500 个元素（随机访问），谁快？如果已经在某节点旁边要立刻插删一个元素，谁快？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在单链表节点 `p` 的后面插入新节点 `q` 时，为什么必须先写 `q->next = p->next;` 再写 `p->next = q;`，而不能颠倒顺序？（结论→原因→举个先松手导致后半截火车脱轨失联的例子→再确认）"
externalRefs:
  - title: "OI Wiki：链表"
    url: "https://oi-wiki.org/ds/linked-list/"
---

:::story
如果把一维数组看作焊死的铁轨车厢，想在 10 万节车厢最前面插一节新车厢，后面 10 万节都要往后挪一格！**阿尔法导师** 笑着拿出磁力挂钩：“换成 **单链表（Singly Linked List）**，每节车厢只记住下一节的门牌号 `next`，想插就插、想拆就拆，**$O(1)$ 一秒搞定**！”
:::

## 一、数组 vs 单链表全景对比（五级客观题必考！）

| 对比维度 | 一维数组（顺序表） | 单链表（链式存储） |
| --- | --- | --- |
| **内存排布** | 必须连续一整块内存 | 零散分布，靠 `next` 指针串联 |
| **按序号随机访问 `a[k]`** | **$O(1)$ 极快！** | $O(n)$ 慢（必须从头逐节往后走） |
| **已知位置插入 / 删除** | $O(n)$ 慢（需大量搬移元素） | **$O(1)$ 极快！**（只改 1~2 个指针） |

## 二、STAR 模型：单链表四大核心操作（防断链铁律！）

```cpp
struct Node {
    int val;
    Node *next;
};
```

:::thinking-card{model="STAR" title="STAR 模型：插入、删除与三指针原地反转"}
1. **在节点 `p` 后插入新节点 `q`（先连后断！）**：
   ```cpp
   q->next = p->next;   // 第1步：先让新车厢牵住原后半截的手！
   p->next = q;         // 第2步：再让 p 牵住 q！顺序绝不能反！
   ```
2. **删除节点 `p` 后面的那个节点 `del = p->next`**：
   ```cpp
   Node *del = p->next;
   p->next = del->next; // p 直接绕过 del 牵住下一节！
   delete del;          // 释放内存，养成不内存泄漏好习惯
   ```
3. **三指针原地反转整条单链表（高频压轴考点！）**：
   - 准备 `Node *prev = nullptr, *cur = head;`
   - `while (cur != nullptr)`: ① 先记下后路 `Node *nxt = cur->next;` → ② 指针掉头 `cur->next = prev;` → ③ 齐步前进 `prev = cur; cur = nxt;`！
   - 循环结束时，`prev` 就是反转后的新表头！
:::

## 三、跟着敲一敲：单链表建表、插删与原地反转全演示（15 分钟）

打开小熊猫 C++，新建 `l5_10_slist.cpp`：

:::code-demo{title="单链表尾插建表、遍历与三指针原地反转（l5_10_slist.cpp）" ttsSummary="请看屏幕上的代码，用结构体指针构建单链表并依次读入节点，演示了遍历输出与使用 prev、cur、nxt 三个指针实现单链表原地反转，最后释放全部动态节点内存。"}
```cpp
#include <iostream>
using namespace std;

struct Node {
    int val;
    Node *next;
};

void printList(Node *head) {
    for (Node *p = head; p != nullptr; p = p->next) {
        cout << p->val << (p->next ? " -> " : "\n");
    }
}

Node* reverseList(Node *head) {
    Node *prev = nullptr;
    Node *cur = head;
    while (cur != nullptr) {
        Node *nxt = cur->next;   // 1. 先存后路
        cur->next = prev;        // 2. 挂钩掉头
        prev = cur;              // 3. 齐步往前挪
        cur = nxt;
    }
    return prev;
}

int main() {
    int n = 0;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x = 0;
        cin >> x;
        Node *node = new Node{x, nullptr};
        if (head == nullptr) head = tail = node;
        else { tail->next = node; tail = node; }
    }

    cout << "原链表: ";
    printList(head);
    head = reverseList(head);
    cout << "反转后: ";
    printList(head);

    while (head != nullptr) {
        Node *tmp = head;
        head = head->next;
        delete tmp;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：建议拿 3 支不同颜色的笔排在桌上代表 3 个节点，让孩子亲手演示一遍 `reverseList` 的四句代码（记后路 → 掉头 → prev 往前 → cur 往前），动手演一遍比背十遍都牢！
:::

## 四、星图小结与口诀

> **数组查快插删慢，链表插删 $O(1)$ 飙；插入牢记先连后，写反立刻断链条；反转单链三指针，存后掉头再前移！**

点击下方进入 **30 分钟闯关练习** 吧！
