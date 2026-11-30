---
id: "l4-06-array2d-submatrix"
level: 4
order: 6
type: "lesson"
title: "二维矩阵实战：方向数组与 4×4 黑白方块侦测"
subtitle: "学会 dr/dc 方向数组查邻居，攻克 2024 年 9 月四级真题《黑白方块》(B4040)！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K02-ARR2D"
  - "L4-K04-FUNC-BASIC"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR 模型 · 网格模板匹配防越界）"
  applyScene: "枚举 4×4 子矩阵左上角坐标时，严格锁定终点 i <= n - 4 且 j <= m - 4 彻底防越界"
devcppSkills:
  - "使用 const int dr[4] / dc[4] 方向数组简洁遍历上下左右 4 邻居"
  - "把子矩阵检验封装成独立 bool check(r, c) 函数"
parentGuide:
  summary: "网格题（扫雷统计周围雷数、子矩阵图案匹配）是 GESP 四级以及后面六七级 DFS/BFS 的直接前哨！今天教孩子两个超级好用的工程法宝：‘方向数组’和‘固定尺寸子矩阵左上角枚举’，直接拿下 2024 年 9 月官考真题《黑白方块》(B4040)！"
  commonPitfalls:
    - "检查 4×4 子矩阵时，如果行数 n < 4 或列数 m < 4，直接无解！循环条件写成 i + 3 < n && j + 3 < m 天然保护永不越界！"
    - "《黑白方块》的网格每行是没有空格的 01 字符串（如 01100），不能用 cin >> int 读入，必须用 string 数组或 char 逐字读入！"
  guidingQuestions:
    - "在 n 行 m 列的网格里，想框出一个 4×4 的子方阵，左上角行号 i（从 0 开始）最大只能取到多少？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在 `n × m` 网格中检查每个格子的上下左右 4 个邻居时，为什么用一个 `dr[4] = {-1, 1, 0, 0}` 和 `dc[4] = {0, 0, -1, 1}` 方向数组比手写 4 遍重复 `if` 更好？（结论→原因→举例 8 方向扫雷→再确认）"
externalRefs:
  - title: "洛谷 B4040 [GESP202409 四级] 黑白方块"
    url: "https://www.luogu.com.cn/problem/B4040"
---

:::story
星舰侦察卫星拍回一张 $n \times m$ 的黑白像素地图（`'0'` 是白、`'1'` 是黑），需要立刻检测里面藏没藏着一个标准 **4×4 空心能量方块**（外框全白 `'0'`，中间 2×2 全黑 `'1'`）！如果把 16 个格子全硬塞进 `main()` 会乱成麻花，今天我们用 **模板数组 + 独立检测函数** 优雅秒杀！
:::

## 一、网格探险两件神兵利器

### 利器 1：方向数组（上下左右 / 八方向扫雷）
想访问 `(r, c)` 的上下左右 4 个邻居，写 4 遍代码又长又易写错！只需定两个小常量数组：
```cpp
const int dr[4] = {-1, 1, 0, 0};   // 上、下、左、右的行偏移
const int dc[4] = {0, 0, -1, 1};   // 上、下、左、右的列偏移
for (int d = 0; d < 4; d++) {
    int nr = r + dr[d], nc = c + dc[d];
    if (nr >= 0 && nr < n && nc >= 0 && nc < m) { // 必查不越界！
        // 安全访问 grid[nr][nc]！
    }
}
```

### 利器 2：固定大小子矩阵匹配（真题 `B4040` 通法！）
:::thinking-card{model="STAR" title="破案四步卡 → 正式揭晓真名：STAR 模型（攻克 4×4 黑白方块）"}
- **S（已知与格式）**：$t$ 组数据，每组 $n \times m$ 网格，输入是**无空格的 01 字符串**（存入 `string grid[105]`！）。
- **T（目标）**：判断是否存在满足目标模板的 4×4 子矩形（`Yes` / `No`）。
- **A（算法行动）**：把标准 4×4 目标图案写成常量模板 `const string PAT[4] = {"0000", "0110", "0110", "0000"};`，封装 `bool matchAt(int r, int c)` 逐格比对！外层枚举左上角 `r = 0 .. n - 4`、`c = 0 .. m - 4`！
- **R（边界验算）**：当 $n < 4$ 或 $m < 4$ 时，循环条件 `r <= n - 4` 自动不执行，直接输出 `No`，零越界风险！
:::

## 二、跟着敲一敲：真题《黑白方块侦测器》（`B4040`）（15 分钟）

打开小熊猫 C++，新建 `l4_06_blocks.cpp`，看看常量模板数组 + 模块化函数有多优雅：

:::code-demo{title="GESP 四级真题：4×4 黑白方块侦测（l4_06_blocks.cpp）" ttsSummary="请看屏幕上的代码，将 4 乘 4 目标黑白图案存入常量字符串数组 PAT，封装 matchAt 函数检查从坐标 r、c 出发的 16 个格子是否完全吻合，再枚举全部合法左上角即可完成侦测。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

const int MAXN = 105;
const string PAT[4] = {
    "0000",
    "0110",
    "0110",
    "0000"
};

string grid[MAXN];

bool matchAt(int r, int c) {
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) {
            if (grid[r + i][c + j] != PAT[i][j]) return false;
        }
    }
    return true;
}

int main() {
    int t = 0;
    cin >> t;
    while (t--) {
        int n = 0, m = 0;
        cin >> n >> m;
        for (int i = 0; i < n; i++) cin >> grid[i];

        bool found = false;
        for (int r = 0; r <= n - 4 && !found; r++) {
            for (int c = 0; c <= m - 4; c++) {
                if (matchAt(r, c)) {
                    found = true;
                    break;
                }
            }
        }
        cout << (found ? "Yes" : "No") << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天这招“把 `string grid[105]` 当成二维字符表来用（`grid[r][c]`）”超级实用！既避免了逐个 `char` 读入被回车符干扰，又能直接按行 `cin >> grid[i]` 读入一整行，是四级到八级所有网格题的标准黄金写法！
:::

## 三、星图小结与口诀

> **四向八向用数组，越界检查放最前；网格 01 串 `string` 存，子阵枚举停 `n - k`；图案做成常量板，封装函数一眼清！**

点击进入 **30 分钟闯关练习**，再上洛谷 AC 四级真题 `B4040 黑白方块` 吧！
