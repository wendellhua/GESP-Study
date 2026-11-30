---
id: "l6-05-tree-and-traversals"
level: 6
order: 5
type: "lesson"
title: "倒立的魔法森林：二叉树构造与前/中/后/层序遍历"
subtitle: "3 分钟记牢前中后层四种遍历，掌握“已知前+中序或后+中序唯一还原二叉树”的必考绝技！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K01-TREE-BASIC"
thinkingTool:
  model: "PYRAMID"
  kidName: "金字塔原理（看“根”的位置一秒区分三大遍历）"
  applyScene: "前序=根左右、中序=左根右、后序=左右根；只需把打印语句挪到 3 个位置之一就切换遍历！"
devcppSkills:
  - "用左/右孩子数组 lson[u], rson[u] 构造二叉树，默写递归前中后序与队列层序遍历"
parentGuide:
  summary: "二叉树遍历是 GESP 六级和 CSP-J 初赛的超级高频送分题！核心记住：前序找根（第一个）、后序找根（最后一个）、中序切左右！因此‘前+中’或‘后+中’能唯一确定一棵二叉树，但‘前+后’不能唯一确定（因为分不清唯一的儿子挂在左还是右）！"
  commonPitfalls:
    - "还原二叉树时，记住口诀：**中序必不可少**！没有中序遍历，光靠前序和后序无法唯一确定一棵二叉树！"
    - "层序遍历（一层一层从左到右打印）直接借用上节课刚学的 `std::queue` 即可！"
  guidingQuestions:
    - "已知一棵二叉树的前序遍历是 `ABDECF`，中序遍历是 `DBEAFC`，请问这棵树的根节点是谁？左子树里有哪些节点？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么已知“前序 + 中序”可以唯一还原一棵二叉树，而只知道“前序 + 后序”却不一定能唯一还原？（结论→原因→举个只有根 A 和儿子 B 挂左或挂右的 2 节点反例→再确认）"
externalRefs:
  - title: "OI Wiki：二叉树遍历"
    url: "https://oi-wiki.org/graph/tree-basic/"
  - title: "洛谷 P10722 [GESP202406 六级] 二叉树"
    url: "https://www.luogu.com.cn/problem/P10722"
---

:::story
走进森罗决策林深处，每一棵神奇的 **二叉树** 上每个节点最多只分出**左孩子**和**右孩子**两条树枝！怎么才能按秩序参观完整棵树、一个节点都不漏？**阿尔法导师** 给出四张游览地图：**前序、中序、后序和层序遍历**！
:::

## 一、金字塔原理：只看“根”在哪，秒记四种遍历！

:::thinking-card{model="PYRAMID" title="金字塔原理：前/中/后/层序四大遍历对照"}
| 遍历方式 | 访问顺序口诀 | 实现方式 | 还原二叉树的核心作用 |
| --- | :---: | :---: | --- |
| **前序遍历（Preorder）** | **根 → 左 → 右** | 递归 DFS | **第一个字符一定是整棵树的根！** |
| **中序遍历（Inorder）** | **左 → 根 → 右** | 递归 DFS | **找到根后，把根左边全划给左子树、右边全划给右子树！** |
| **后序遍历（Postorder）** | **左 → 右 → 根** | 递归 DFS | **最后一个字符一定是整棵树的根！** |
| **层序遍历（Level-order）** | **从上到下、逐层从左到右** | **队列 `queue`** | 最直观的按层扫描 |

**必考结论**：**前序 + 中序** 或 **后序 + 中序** 能**唯一确定**一棵二叉树；**仅有前序 + 后序不能唯一确定**！
:::

## 二、跟着敲一敲：二叉树存储与四种遍历全实现（15 分钟）

在竞赛中存储一棵 $n$ 个节点的二叉树，用两个数组 **`lson[u]`（左儿子）** 和 **`rson[u]`（右儿子，0 表示空）** 既快又零指针风险！

:::code-demo{title="二叉树构造与前/中/后/层序四种遍历（l6_05_tree_trav.cpp）" ttsSummary="请看屏幕上的代码，用 lson 和 rson 数组存储二叉树结构，展示了通过挪动输出位置实现的前序、中序、后序递归遍历，以及借助 std::queue 实现的层序遍历。"}
```cpp
#include <iostream>
#include <queue>
using namespace std;

const int MAXN = 1005;
int lson[MAXN], rson[MAXN];

void preorder(int u) {
    if (u == 0) return;
    cout << u << " ";          // 根在前！
    preorder(lson[u]);
    preorder(rson[u]);
}

void inorder(int u) {
    if (u == 0) return;
    inorder(lson[u]);
    cout << u << " ";          // 根在中！
    inorder(rson[u]);
}

void postorder(int u) {
    if (u == 0) return;
    postorder(lson[u]);
    postorder(rson[u]);
    cout << u << " ";          // 根在后！
}

void levelOrder(int root) {
    queue<int> q;
    q.push(root);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        if (lson[u]) q.push(lson[u]);
        if (rson[u]) q.push(rson[u]);
    }
}

int main() {
    int n = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> lson[i] >> rson[i];
    cout << "前序: "; preorder(1); cout << endl;
    cout << "中序: "; inorder(1); cout << endl;
    cout << "后序: "; postorder(1); cout << endl;
    cout << "层序: "; levelOrder(1); cout << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以考考孩子一个超级经典的还原练习——已知前序 `ABDECF`、中序 `DBEAFC`，手推后序遍历：① 前序第 1 位 `A` 是根 → 中序切出左子树 `DBE`、右子树 `FC`；② 左子树前序 `BDE` 得根 `B`，中序切左 `D` 右 `E` → 左后序 `DEB`；③ 右子树前序 `CF` 得根 `C`，中序切左 `F` → 右后序 `FC`；④ 拼出整树后序 **`DEBFC` + `A` = `DEBFCA`**！
:::

## 三、星图小结与口诀

> **前根左中根右后根尾，三种递归差一行；层序队列一层推，前中后中定唯一，单靠前后分不清！**

点击进入 **30 分钟闯关练习**，再动手写出“已知前序和中序求后序”的经典递归代码吧！
