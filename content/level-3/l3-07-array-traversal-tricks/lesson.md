---
id: "l3-07-array-traversal-tricks"
level: 3
order: 7
type: "lesson"
title: "数组区间扫描：逆序、最值与平衡序列"
subtitle: "掌握双指针反转数组、寻找倍数与‘切一刀左右和相等’的平衡序列真题"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K05-ARR-APP"
  - "L3-K05-ARR-BASIC"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（避免重复求和的聪明扫法）"
  applyScene: "面对平衡序列题，用总和 total 减去左边累加 leftSum 瞬间得到右边和，速度飙升！"
devcppSkills:
  - "用一维数组完成原地倒序、极值下标定位以及单遍扫出的前缀累加判断"
parentGuide:
  summary: "本课带孩子进一步玩熟一维数组的经典扫描技巧，并直接攻克 2024 年 9 月 GESP 三级官考真题《平衡序列》(B4038) 与 6 月真题《寻找倍数》(B4004)！核心亮点是让孩子体会‘先算总和 total，切一刀右边就是 total - leftSum’的前缀累加巧思。"
  commonPitfalls:
    - "原地反转数组时，循环只需跑一半（i < n / 2），如果傻傻跑到 n，会把刚交换好的元素又全部换回原样！"
    - "《平衡序列》要求分成非空左右两段，切分点必须在第 1 个到第 n-1 个元素之后（切完左右都不能空着），且总和可能较大，记得用 long long！"
  guidingQuestions:
    - "如果把一排 6 节车厢倒过来，第 0 节和第 5 节交换、第 1 节和第 4 节交换、第 2 节和第 3 节交换——一共要换几次？如果继续换到第 5 节会发生什么？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：原地反转长度为 `n` 的数组时，为什么循环交换只需要进行到 `i < n / 2` 就必须停下来？（结论→原因→举个 4 个数的例子→再确认）"
externalRefs:
  - title: "洛谷 B4038 [GESP202409 三级] 平衡序列"
    url: "https://www.luogu.com.cn/problem/B4038"
  - title: "洛谷 B4004 [GESP202406 三级] 寻找倍数"
    url: "https://www.luogu.com.cn/problem/B4004"
---

:::story
星舰货舱排成一排 $n$ 节装满矿石的车厢，**星仔** 接到两项任务：第一项是把所有车厢**原地首尾倒转**；第二项是找一处切分点把车厢一刀切成左右两段，让**左边总重量恰好等于右边总重量**（这就是 2024 年 9 月三级真题《平衡序列》）！
:::

## 一、一维数组三大必杀扫描技巧

1. **原地反转（只换前一半！）**：
   - 第 `i` 节和倒数第 `i` 节（下标 **`n - 1 - i`**）交换；
   - 循环只跑到 **`i < n / 2`**（跑完一半就已经全翻过来啦！）。
2. **找最大值及其下标**：
   - 记录冠军下标 `int bestIdx = 0;`，遍历 `i = 1..n-1`，只要 `a[i] > a[bestIdx]` 就更新 `bestIdx = i;`！
3. **平衡切分术（前缀累加巧思！）**：
   - 先算全序列总和 `long long total = ...;`；
   - 再从左往右一边走一边累加左边和 `leftSum += a[i]`（走到 `n - 2` 停，保证右边至少留 1 节非空！）；
   - 右边和根本不用重新开循环加，直接减出来：**`rightSum = total - leftSum`**！只要遇到一次 `leftSum == rightSum`，立刻找到平衡点！

:::thinking-card{model="STAR" title="破案四步卡：秒杀三级真题《平衡序列》"}
- **S（已知）**：$T$ 组测试数据，每组有 $n$ 个正整数（$1 \le n \le 10^4$）。
- **T（目标）**：判断能否一刀切成左右**非空**两段使两段之和相等（输出 `Yes` 或 `No`）。
- **A（行动）**：读入定长数组 `a[MAXN]` 并算 `total`；枚举切点 `i = 0 .. n - 2`，累加 `leftSum += a[i]`，判断 `leftSum * 2 == total`！
- **R（核验）**：测 `3 / 1 2 3`（`1+2 == 3` → `Yes`）；测 `1 / 10`（只有 1 个数切不出两段非空 → `No`！）。
:::

## 二、跟着敲一敲：真题《平衡序列》求解器（15 分钟）

打开小熊猫 C++，新建 `l3_07_balance.cpp`，注意多组测试数据时，每组必须把 `total`、`leftSum`、`found` 全部重新清零！

:::code-demo{title="GESP 三级真题：平衡序列（l3_07_balance.cpp）" ttsSummary="请看屏幕上的代码，针对多组测试数据先读入数组并累加总和 total，再枚举切分位置累算左侧和 leftSum，判断它是否等于总和的一半从而输出 Yes 或 No。"}
```cpp
#include <iostream>
using namespace std;

const int MAXN = 10005;
int a[MAXN];

int main() {
    int T = 0;
    cin >> T;
    while (T--) {
        int n = 0;
        cin >> n;
        long long total = 0;
        for (int i = 0; i < n; i++) {
            cin >> a[i];
            total += a[i];
        }

        long long leftSum = 0;
        bool ok = false;
        // 切点停在 n - 2，确保右边至少剩下 a[n - 1] 不为空！
        for (int i = 0; i < n - 1; i++) {
            leftSum += a[i];
            if (leftSum * 2 == total) {
                ok = true;
                break;
            }
        }
        cout << (ok ? "Yes" : "No") << endl;
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：注意上面为什么写成 `leftSum * 2 == total` 而不是 `leftSum == total / 2`——如果 `total` 是奇数（比如 `5`），整数除法 `5 / 2` 会变成 `2`，导致 `leftSum = 2` 被误判为平衡！写成乘法 `leftSum * 2 == total` 彻底消灭奇数截断 Bug！
:::

## 三、星图小结与口诀

> **原地倒序换一半，下标配对 `n-1-i`；平衡切分算总和，左乘二等总防奇坑；多组数据每轮清，左右非空停 `n-2`！**

点击下方进入 **30 分钟闯关练习**，再挑战洛谷真题 `B4038 平衡序列` 与 `B4004 寻找倍数` 吧！
