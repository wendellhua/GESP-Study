---
id: "l6-06-special-trees"
level: 6
order: 6
type: "lesson"
title: "特种二叉树三剑客：完全二叉树、BST 与哈夫曼树"
subtitle: "精准辨析 CCF 六级必考三大特种树的结构特征、构造规则与高频性质！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K01-TREE-TYPES"
thinkingTool:
  model: "MECE"
  kidName: "MECE 逻辑树（三大特种二叉树特征速查矩阵）"
  applyScene: "将完全二叉树、二叉排序树（BST）、哈夫曼树的定义与核心性质清清楚楚分类不混记"
devcppSkills:
  - "用贪心构造哈夫曼树计算最小带权路径长度（WPL），实现 BST 插入与有序中序输出"
parentGuide:
  summary: "CCF 六级考纲明确点名考查三种特种树：完全二叉树、二叉排序树（BST）与哈夫曼树！每一种都有一条极好记的核心特征：完全二叉树‘除末层全满、末层靠左连续’；BST‘左小右大，中序必升序’；哈夫曼树‘每次挑最小两权合并，WPL 最小’！"
  commonPitfalls:
    - "完全二叉树不等于满二叉树：满二叉树一定是完全二叉树，但完全二叉树最后一层可以不满（只要全部紧靠最左边排列不留空洞！）。"
    - "计算哈夫曼树的带权路径长度 WPL 时，既可以算 `Σ(叶子权值 × 到根的边数)`，也可以更爽地算 `所有新建的内部合并节点权值之和`——两者完全相等！"
  guidingQuestions:
    - "对任意一棵合法的二叉排序树（BST）执行**中序遍历（左-根-右）**，输出的序列一定满足什么规律？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么对一棵二叉排序树（BST）做**中序遍历**，输出的序列一定是从小到大排好序的？（结论→原因→举个左 3 根 5 右 8 的例子→再确认）"
externalRefs:
  - title: "OI Wiki：二叉搜索树与哈夫曼树"
    url: "https://oi-wiki.org/ds/bst/"
  - title: "洛谷 P11375 [GESP202412 六级] 树上游走"
    url: "https://www.luogu.com.cn/problem/P11375"
---

:::story
森罗决策林里矗立着三棵鼎鼎大名的神树：**整齐排队的完全二叉树**、**擅长闪电查数的二叉排序树（BST）**，还有**最省电报长度的哈夫曼树**！今天 **阿尔法导师** 带你把这三位六级必考特种树一次认清！
:::

## 一、MECE 逻辑树：三大特种二叉树全景图鉴

:::thinking-card{model="MECE" title="MECE 逻辑树：三大特种二叉树核心定义与必考考点"}
1. **完全二叉树（Complete Binary Tree）**：
   - **长相**：除最后一层外每一层都完全塞满；最后一层所有节点必须**从左到右紧密连续排列，绝不能中间留空洞**！
   - **性质**：满二叉树一定是完全二叉树；拥有 $n$ 个节点的完全二叉树高度为 $\lfloor \log_2 n \rfloor + 1$，非常适合用一维数组按 `1..n` 存（父 `i/2`，左 `2i`，右 `2i+1`）！
2. **二叉排序树 / 二叉搜索树（BST）**：
   - **长相**：任意节点 `u` 满足——**左子树所有值 < `u` 的值 < 右子树所有值**！
   - **黄金必考结论**：对 BST 执行 **中序遍历（左→根→右）**，得到的序列**一定严格从小到大有序**！平均查找时间 $O(\log n)$（最坏退化成一条链时为 $O(n)$）。
3. **哈夫曼树（Huffman Tree · 最优二叉树）**：
   - **定义**：给定 $n$ 个带权叶子节点，构造出的**带权路径长度（WPL = $\sum w_i \times \text{深度}_i$）最小**的二叉树！
   - **贪心构造法（与合并果子一模一样！）**：每次挑出当前权值**最小的 2 棵树**合并成新父节点（新权 = 两权之和），重复 $n - 1$ 次合成一棵树！
   - **必考性质**：哈夫曼树中**不存在度为 1 的节点**（全都是度 0 叶子或度 2 内部节点），共有 $n$ 个叶子和 $n - 1$ 个内部节点，总节点数 = **$2n - 1$**！
:::

## 二、跟着敲一敲：计算哈夫曼树最小 WPL（优先队列小根堆版）（15 分钟）

用 `<queue>` 里的小根堆 `priority_queue<long long, vector<long long>, greater<long long>>` 每次 $O(\log n)$ 弹出最小两个权值合并并累加，15 行搞定哈夫曼树 WPL！

:::code-demo{title="哈夫曼树最小带权路径长度 WPL 计算器（l6_06_huffman_wpl.cpp）" ttsSummary="请看屏幕上的代码，使用小根优先队列每次弹出权值最小的两个节点合并，将合并后的新权值累加到 WPL 并重新放回队列，直到只剩一棵树为止。"}
```cpp
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n = 0;
    cin >> n;
    // 小根堆：队顶永远是当前最小权值！
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) {
        long long w = 0;
        cin >> w;
        pq.push(w);
    }

    long long wpl = 0;
    while (pq.size() > 1) {
        long long a = pq.top(); pq.pop();
        long long b = pq.top(); pq.pop();
        long long merged = a + b;
        wpl += merged;      // 技巧：所有合并内部节点权值之和 == 叶子 WPL！
        pq.push(merged);
    }

    cout << "哈夫曼树最小 WPL = " << wpl << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以拿一组真题数字 `{2, 3, 5, 7}` 陪孩子手画一遍哈夫曼树：先合 `2+3=5`，再合 `5+5=10`，最后合 `7+10=17` → WPL = `5 + 10 + 17 = 32`！（验算叶子路径：`2×3 + 3×3 + 5×2 + 7×1 = 6+9+10+7 = 32`，分毫不差！）。
:::

## 三、星图小结与口诀

> **完全二叉末层靠左齐，BST 左小右大中序升；哈夫曼树挑最小两合并，无度一节点总计 `2n - 1`，WPL 等于合权和！**

点击进入 **30 分钟闯关练习**，再挑战 2024 年 12 月六级真题 `P11375 树上游走` 吧！
