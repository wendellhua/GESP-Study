---
id: "l3-10-string-practice"
level: 3
order: 10
type: "lesson"
title: "字符串综合实战：回文拼接与密码合规安检"
subtitle: "综合运用 substr、逗号分割与字符分类，攻克三级经典字符串真题！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K06-STR-FUNC"
  - "L3-K06-STR-BASIC"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（密码合规多条件安检清单）"
  applyScene: "面对长长的网站密码合规规则，不重不漏列出 4 个布尔标志位逐项安检"
devcppSkills:
  - "用双指针首尾比对判断回文字符串，并用布尔标志位完成复杂规则校验"
parentGuide:
  summary: "本课直接带领孩子实战两道超高含金量的 GESP 三级真题：2023 年 6 月《密码合规》(B3843) 和 2024 年 9 月《回文拼接》(B4039)！重点示范如何把复杂的文字要求翻译成清晰的布尔标志位和双指针判断。"
  commonPitfalls:
    - "做《密码合规》时，孩子容易忘记排查‘出现了非法特殊字符（比如 & 或 ^）’这一条，只检查了有没有 !@#$！"
    - "判断子串 s[L..R] 是否为回文串时，双指针从两头往中间扫：只要遇到 s[L] != s[R] 就立刻判定不是回文。"
  guidingQuestions:
    - "为什么密码规则要求‘大写、小写、数字至少包含其中两种’，我们可以分别用 3 个 0/1 标记 hasUpper + hasLower + hasDigit >= 2 来一句话判断？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在判断一个字符串是不是回文串（如 `level` 或 `abccba`）时，为什么双指针只需比较到中间位置就够了？（结论→原因→举个 `abccba` 三对配对的例子→再确认）"
externalRefs:
  - title: "洛谷 B3843 [GESP202306 三级] 密码合规"
    url: "https://www.luogu.com.cn/problem/B3843"
  - title: "洛谷 B4039 [GESP202409 三级] 回文拼接"
    url: "https://www.luogu.com.cn/problem/B4039"
---

:::story
比特密码城的安全中心发来两项高能任务：第一项是用我们刚学的“末尾补逗号分割法”，从一串用户密码里精准挑出符合全部 4 条安全规则的**合规密码**；第二项是判断一个暗号串能不能一刀切成**两个长度 $\ge 2$ 的回文串拼接而成**！
:::

## 一、切蛋糕法则：拆解真题《密码合规》（`B3843`）

:::thinking-card{model="MECE" title="切蛋糕法则：4 条密码规则逐项翻译成布尔标志位"}
拿到一串由逗号分隔的候选密码 `p` 后，绝不混成一团乱写，按 4 条安检门清清楚楚过关：
1. **长度门**：`6 <= p.size() && p.size() <= 12`；
2. **字符门**：遍历每个字符 `c`，统计 4 类标志（`hasUpper`、`hasLower`、`hasDigit`、`hasSpecial` 仅限 `!@#$`）；只要遇到**任何其他字符**（如 `&`、`^`），立刻标记 `hasIllegal = true` 一票否决！
3. **种类门**：大写、小写、数字至少占 2 种 → 巧妙写成 **`hasUpper + hasLower + hasDigit >= 2`**！
4. **特符门**：必须至少有 1 个 `!@#$` → **`hasSpecial == 1`**！
:::

## 二、回文串判定万能模板（首尾双指针）

什么是回文串？正着读和倒着读完全一样（如 `"aba"`、`"abba"`）。判断任意字符串 `t` 是否为回文：
```cpp
bool isPal = true;
int len = (int)t.size();
for (int i = 0; i < len / 2; i++) {
    if (t[i] != t[len - 1 - i]) {
        isPal = false;
        break;
    }
}
```

## 三、跟着敲一敲：真题《密码合规安检机》（15 分钟）

打开小熊猫 C++，新建 `l3_10_password.cpp`，感受“末尾补逗号 + 布尔安检门”的清晰优雅：

:::code-demo{title="GESP 三级真题：密码合规安检机（l3_10_password.cpp）" ttsSummary="请看屏幕上的代码，它在输入串末尾补上逗号，按逗号切出每一段候选密码，依次检查长度、是否有非法字符、大小写与数字是否至少含两种以及是否含指定特殊字符，并输出全部合规密码。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string raw;
    cin >> raw;
    raw += ',';   // 末尾补逗号，绝不漏掉最后一段！

    string p = "";
    for (int i = 0; i < (int)raw.size(); i++) {
        if (raw[i] != ',') {
            p += raw[i];
            continue;
        }
        // 遇到逗号，对当前切出的密码 p 执行四道安检
        int len = (int)p.size();
        int hasUp = 0, hasLow = 0, hasDig = 0, hasSpec = 0;
        bool illegal = false;
        for (int j = 0; j < len; j++) {
            char c = p[j];
            if (c >= 'A' && c <= 'Z') hasUp = 1;
            else if (c >= 'a' && c <= 'z') hasLow = 1;
            else if (c >= '0' && c <= '9') hasDig = 1;
            else if (c == '!' || c == '@' || c == '#' || c == '$') hasSpec = 1;
            else illegal = true;
        }
        if (len >= 6 && len <= 12 && !illegal && (hasUp + hasLow + hasDig >= 2) && hasSpec == 1) {
            cout << p << endl;
        }
        p = "";
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：请赞美一下上面代码中 **`hasUp + hasLow + hasDig >= 2`** 这一神来之笔！原本需要写 3 组 `&& ||` 绕口令条件（大写且小写、或大写且数字、或小写且数字），把 3 个标志做成 `0/1` 整数相加判断 `>= 2`，瞬间清晰十倍！
:::

## 四、星图小结与口诀

> **复杂规则别硬怼，拆成 0/1 标志位；至少满足哪几项，相加比数最干脆；回文双指两头扫，首尾配对 `len-1-i`！**

点击进入 **30 分钟闯关练习**，再挑战 2024 年 9 月三级真题 `B4039 回文拼接` 吧！
