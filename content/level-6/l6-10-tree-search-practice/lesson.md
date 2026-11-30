---
id: "l6-10-tree-search-practice"
level: 6
order: 10
type: "lesson"
title: "树上搜索综合实战：BST 查找插入与共同祖先（P10109）"
subtitle: "掌握二叉排序树（BST）的递归查找与插入，攻克 2023 年 12 月六级真题《工作沟通》！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L6-K01-TREE-TYPES"
  - "L6-K03-DFS"
  - "L6-K03-BFS"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（树上祖先标记与查找套路）"
  applyScene: "面对多员工共同领导真题 P10109，把每位参与者的所有祖先都做标记，编号最大的全覆盖祖先即答案！"
devcppSkills:
  - "手写 BST 插入与查找函数，并用父节点数组 fa[] 轻松解出任意多节点公共祖先问题"
parentGuide:
  summary: "本课将树结构和搜索算法完美结合：前半段亲手实现二叉排序树（BST）的插入与查找；后半段攻克 2023 年 12 月 CCF GESP 六级官方编程真题《工作沟通》(P10109)——在 $N \\le 300$ 的公司树里，用朴素向上爬父亲计数法 20 行代码优雅满分！"
  commonPitfalls:
    - "《工作沟通》里注意规定‘员工本人也可以管理自己’，所以从每个参与者 `u` 出发向上爬父节点时，**`u` 自己也要先计入一次祖先标记**，一直爬到老板 `0` 号为止！"
  guidingQuestions:
    - "如果一场合作有 `m` 位同事参加，我们把每位同事本人和他的全部上级都让计数桶 `cnt[x]++`，那么满足什么条件的 `x` 能管住全部 `m` 位同事？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在二叉排序树（BST）里查找目标数 `key` 时，为什么平均只需要 $O(\\log n)$ 时间，但如果把 `1, 2, 3, ..., n` 顺序插进 BST 会退化成什么时间？（结论→原因→画一条斜斜的长链例子→再确认）"
externalRefs:
  - title: "洛谷 P10109 [GESP202312 六级] 工作沟通"
    url: "https://www.luogu.com.cn/problem/P10109"
---

:::story
森罗公司有 $N$ 名员工（`0` 号是大老板，其余每人都有唯一直接领导 `fa[i]`），构成了一棵整齐的树！每当 $m$ 位同事要开跨部门合作会，需要请出一位**能管住全部 $m$ 位同事、且编号最大**的主持人——这就是 2023 年 12 月 GESP 六级真题《工作沟通》（`P10109`）！
:::

## 一、二叉排序树（BST）的搜索与插入

在 BST 中，比当前节点小往**左子树**走、比当前节点大往**右子树**走：
- **查找 `searchBST(u, key)`**：空节点返回 `false`；相等返回 `true`；`key < val[u]` 搜左子树，否则搜右子树！
- **插入 `insertBST(u, key)`**：一路顺着左小右大找下去，撞到空位置就把新节点稳稳挂上去！

## 二、STAR 模型：20 行秒杀真题《工作沟通》（`P10109`）

:::thinking-card{model="STAR" title="STAR 模型：多节点公共祖先的“爬树计票法”"}
- **S（已知）**：$N \le 300$ 名员工（`0` 为根），给出 `fa[1..N-1]`；$Q \le 100$ 次合作，每次给出 $m$ 位不同员工。
- **T（目标）**：找出能管理全部 $m$ 位员工（含自己管自己！）的**最大编号员工**。
- **A（算法绝招）**：每次询问开一个清零桶 `cnt[0..N-1]`；对每位参会者 `x`，沿着 `fa[]` 一直向上爬到根 `0`（含 `x` 自己和 `0` 自己！），沿路经过的每个人票数 `cnt[cur]++`！
- **R（找最大全票赢家）**：从最大编号 `N - 1` 倒着往 `0` 扫描，**第一个满足 `cnt[i] == m`** 的人就能管住全部 `m` 个人且编号最大！
:::

## 三、跟着敲一敲：真题《工作沟通》满分实现（15 分钟）

打开小熊猫 C++，新建 `l6_10_lca_comm.cpp`：

:::code-demo{title="GESP 六级真题：工作沟通（l6_10_lca_comm.cpp）" ttsSummary="请看屏幕上的代码，用父节点数组 fa 存储公司树结构；每次询问清零计数数组 cnt，把每位参会者及其全部上级都加一票，最后从大到小找出第一个得票数等于参会人数的员工编号。"}
```cpp
#include <iostream>
#include <cstring>
using namespace std;

const int MAXN = 305;
int fa[MAXN];
int cnt[MAXN];

int main() {
    int N = 0;
    cin >> N;
    fa[0] = -1;
    for (int i = 1; i < N; i++) cin >> fa[i];

    int Q = 0;
    cin >> Q;
    while (Q--) {
        memset(cnt, 0, sizeof(cnt));
        int m = 0;
        cin >> m;
        for (int i = 0; i < m; i++) {
            int cur = 0;
            cin >> cur;
            while (cur != -1) {     // 自己也能管自己，一直爬到老板 0！
                cnt[cur]++;
                cur = fa[cur];
            }
        }
        for (int i = N - 1; i >= 0; i--) {
            if (cnt[i] == m) {
                cout << i << endl;
                break;
            }
        }
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天让孩子体会一下“按数据规模选最稳代码”的竞赛智慧——在六级里 $N \le 300, Q \le 100$，这套清晰无比的向上爬树计票法只要 20 行就能 100% 拿满分；等学到八级遇到 $N = 10^5$ 的《大量的工作沟通》时，我们再用**倍增 LCA** 把它提速到 $O(\log N)$！
:::

## 四、星图小结与口诀

> **BST 搜索左小右大，中序必升防链退化；树上查共祖，沿着父亲向上爬，全票最大即是它！**

点击下方进入 **30 分钟闯关练习**，再上洛谷 AC 六级真题 `P10109 工作沟通` 吧！
