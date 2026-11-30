---
id: "l5-18-greedy-practice"
level: 5
order: 18
type: "lesson"
title: "只看眼前的智慧（下）：巧夺大奖与五级贪心综合实战"
subtitle: "掌握“高奖励优先 + 尽量拖到截止前最晚空档做”的逆向贪心神技，拿下真题《巧夺大奖》(B3872)！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L5-K08-GREEDY"
thinkingTool:
  model: "STAR"
  kidName: "STAR 模型（带截止期限的任务调度贪心）"
  applyScene: "按奖励降序挑任务，并为它寻找截止期限前‘最靠后的空闲时段’，把早时段留给更紧急的任务！"
devcppSkills:
  - "结合结构体降序排序 + 布尔时段占用数组 used[t] 优雅实现带期限最大奖励调度"
parentGuide:
  summary: "本课直接带领孩子攻克 2023 年 9 月 GESP 五级经典贪心真题《巧夺大奖》(B3872)！这道题蕴含着一句极富生活智慧的贪心策略：‘奖励最高的任务一定要尽量抢到，但要把它尽量往截止前最晚的空档排，把靠前的宝贵时间让给期限更紧的其他高额任务！’"
  commonPitfalls:
    - "孩子直觉上常把高额任务塞进第 1 个时间段，结果反而挤掉了截止期限就是第 1 时段的另一个高额任务！一定要从 `deadline` 往 `1` 倒着找第一个空位！"
  guidingQuestions:
    - "任务 A 截止时间第 2 天、奖金 100 元；任务 B 截止时间第 1 天、奖金 80 元。如果先把 A 排在第 1 天会怎样？如果把 A 尽量晚排在第 2 天呢？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：在《巧夺大奖》问题中，挑中一个奖金最高的任务后，为什么要把它安排在“不超过截止期限的最晚空闲时段”？（结论→原因→举出 A(截止2,奖100) 和 B(截止1,奖80) 的例子→再确认）"
externalRefs:
  - title: "洛谷 B3872 [GESP202309 五级] 巧夺大奖"
    url: "https://www.luogu.com.cn/problem/B3872"
  - title: "洛谷 B4071 [GESP202412 五级] 武器强化"
    url: "https://www.luogu.com.cn/problem/B4071"
---

:::story
数论秘境塔举办“巧夺大奖”嘉年华！一共有 $n$ 个小游戏，每个游戏只需玩 **1 个时间段**，但都有各自的**截止期限 $T_i$**（必须在第 $T_i$ 时段结束前玩完才能拿到奖金 $R_i$）。怎么排日程才能拿走**最高总奖金**？今天我们用一句极具智慧的策略秒杀 2023 年 9 月五级真题！
:::

## 一、STAR 模型：破解“带期限最大收益调度”

:::thinking-card{model="STAR" title="STAR 模型：高奖金优先 + 尽量拖到最晚空档做！"}
- **S（已知）**：$n$ 个游戏（$n \le 500$），每个耗时 1 格，有截止期限 `deadline`（$1 \sim n$）和奖金 `reward`。
- **T（目标）**：选出若干游戏安排进不冲突的时间格 `1, 2, ..., n`，使总奖金最大。
- **A（两大核心动作）**：
  1. **按奖金 `reward` 从大到小排序**（大钱绝不轻易放弃！）；
  2. 为当前游戏安排时间时，**从 `t = deadline` 倒着往 `1` 找第一个还没被占用的空档 `used[t] == false`**！
     - *绝妙之处*：只要在 `deadline` 前做完奖金都一样，把它拖到最晚做，就能把前面珍贵的 `1, 2, ...` 时段完整留给截止时间更急的游戏！
- **R（核验）**：如果从 `deadline` 倒找回 `1` 全被占满了，说明没空位，直接放弃跳过该游戏！时间复杂度 $O(n^2)$，对于 $n \le 500$ 仅需 10 万次操作瞬间满分！
:::

## 二、跟着敲一敲：真题《巧夺大奖》（`B3872`）（15 分钟）

打开小熊猫 C++，新建 `l5_18_awards.cpp`：

:::code-demo{title="GESP 五级真题：巧夺大奖（l5_18_awards.cpp）" ttsSummary="请看屏幕上的代码，将游戏按奖金降序排列，再用全局布尔数组 used 标记时间段占用情况，对每个游戏从截止期限倒序寻找第一个空闲时段并累加奖金。"}
```cpp
#include <iostream>
#include <algorithm>
using namespace std;

struct Game {
    int deadline, reward;
};

const int MAXN = 505;
Game g[MAXN];
bool used[MAXN];   // used[t] = true 表示第 t 个时间段已被占用

bool cmpGame(const Game &a, const Game &b) {
    return a.reward > b.reward;   // 按奖金从高到低排！
}

int main() {
    int n = 0;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> g[i].deadline;
    for (int i = 0; i < n; i++) cin >> g[i].reward;

    sort(g, g + n, cmpGame);

    int totalReward = 0;
    for (int i = 0; i < n; i++) {
        // 从截止期限往第 1 时段倒找最晚空档！
        for (int t = min(n, g[i].deadline); t >= 1; t--) {
            if (!used[t]) {
                used[t] = true;
                totalReward += g[i].reward;
                break;
            }
        }
    }

    cout << totalReward << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：这道题的思考方式特别像孩子平时安排周末作业——同样 1 小时能写完的两科，把周日晚截止的语文放到周日写，把周六中午截止的数学放到周六写，两份奖励就都能稳稳收入囊中！编程思维和生活管理完美相通！
:::

## 三、星图小结与口诀

> **带期限抢最高奖，奖金降序排头档；安排时间莫抢早，截止倒找最晚槽；留出前期救急用，全局总奖必然高！**

恭喜学完 GESP 五级全部核心新知！点击下方进入 **30 分钟闯关练习**，再去洛谷 AC `B3872 巧夺大奖` 吧！
