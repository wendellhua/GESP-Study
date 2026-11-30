---
id: "l3-08-string-basics"
level: 3
order: 8
type: "lesson"
title: "文字加工厂：string 入门、getline 与大小写转换"
subtitle: "告别单个字符 char 的局促，用 #include <string> 轻松操作整句文字！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K06-STR-BASIC"
thinkingTool:
  model: "PYRAMID"
  kidName: "搭积木金字塔（string 基础操作四件套）"
  applyScene: "把读入（cin vs getline）、测长、遍历、拼接四件基本功整齐收纳"
devcppSkills:
  - "熟练使用 string、s.size()、s[i]、+ 拼接及 getline(cin, s) 读含空格整行"
  - "攻克 cin >> n 后紧跟 getline() 吃掉换行符的经典大坑"
parentGuide:
  summary: "string 是 C++ 给初学者最贴心的字符串工具！你可以把它理解成‘会自动伸缩长度的超级字符火车’。本课重点掌握 string 遍历、大小写转换，以及 GESP 三级超级爱考的‘cin 与 getline 混用吃换行符’避坑技巧！"
  commonPitfalls:
    - "cin >> s 遇到空格就会立刻停下来！想读入带空格的一整句话（如 Hello GESP World），必须用 getline(cin, s)。"
    - "先写 cin >> n; 紧接着写 getline(cin, s); 时，getline 会瞬间读到数字后面的空回车！必须中间插一句 cin.ignore(); 或多读一次空行！"
  guidingQuestions:
    - "如果输入是一句带空格的英文 \"I love C++\"，用 cin >> s 只能读进去哪个单词？想整句读进去要用什么函数？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在读完一个整数 `cin >> n;` 后马上要读带空格的一整行字符串，为什么不能直接写 `getline(cin, s);`？（结论→原因→举个缓冲区残留回车符例子→再确认）"
externalRefs:
  - title: "OI Wiki：字符串基础（std::string）"
    url: "https://oi-wiki.org/lang/csl/string/"
  - title: "洛谷 B3956 [GESP202403 三级] 字母求和"
    url: "https://www.luogu.com.cn/problem/B3956"
---

:::story
比特密码城的语言翻译中心每天要处理成千上万句星际密文！以前每次只能用 `char` 一次读 1 个字母，今天 **阿尔法导师** 正式发给 **星仔** 一台全自动 **文字加工厂——`#include <string>`**！
:::

## 一、搭积木金字塔：`string` 四大基本功

引入 **`#include <string>`** 后，我们就可以像普通变量一样轻松操作整段文字啦！

:::thinking-card{model="PYRAMID" title="搭积木金字塔：`string` 最常用的 4 项基本技能"}
1. **读入**：
   - 无空格单词：`cin >> s;`（遇到空格或回车就停）
   - **含空格一整行**：**`getline(cin, s);`**（一直读到换行才停！）
2. **测长度**：`s.size()` 或 `s.length()`（完全一样！注意返回无符号整数，做减法前建议强转 `(int)s.size()` 防负数下溢！）。
3. **像数组一样逐字访问**：下标同样从 **`0`** 到 **`s.size() - 1`**，`s[i]` 就是一个 `char` 字符！
4. **直接拼接与比较**：用 **`+`** 拼起来（`"GESP" + "2026"`），用 **`==` / `<`** 直接按字典序比大小！
:::

:::warning
**三级头号读取红灯：`cin >> n;` 后面紧跟 `getline(cin, s);`！**
敲完数字 `3` 按回车后，键盘缓冲区里还残留着一个看不见的换行符 `\n`！紧接着 `getline` 一看有个 `\n` 就立刻结束读入一个**空字符串**！
**秒修口诀**：`cin >> n;` 后面只要准备用 `getline`，立刻在中间加一句 **`cin.ignore();`**（或 `string dummy; getline(cin, dummy);`）把残留回车吃掉！
:::

## 二、跟着敲一敲：真题《字母求和》+ 大小写全能转换器（15 分钟）

先看 2024 年 3 月 GESP 三级真题《字母求和》（`B3956`）规则：
- 小写字母 `'a'~'z'` 计分为 `1 ~ 26`（公式：`s[i] - 'a' + 1`）；
- 大写字母 `'A'~'Z'` 计分为其**ASCII 码的相反数**（公式：`- (int)s[i]`）！

打开小熊猫 C++，新建 `l3_08_str_sum.cpp`，同时顺手体验一下字符串大小写转换：

:::code-demo{title="GESP 三级真题：字母求和（l3_08_str_sum.cpp）" ttsSummary="请看屏幕上的代码，引入 string 头文件读入长度 n 和字符串 s，逐个字符判断是小写字母还是大写字母并按规则累加得分，最后输出总和。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int n = 0;
    string s;
    cin >> n >> s;

    long long total = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            total += (s[i] - 'a' + 1);
        } else if (s[i] >= 'A' && s[i] <= 'Z') {
            total -= (int)s[i];
        }
    }

    cout << total << endl;
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天可以顺便考考孩子如何把一整句英文 `"Hello, gesp!"` 全部转成大写——只需遍历 `i = 0 .. s.size()-1`，凡是 `s[i] >= 'a' && s[i] <= 'z'` 就执行 `s[i] = s[i] - 'a' + 'A';`，非字母标点自动保持原样！
:::

## 三、星图小结与口诀

> **头文件 `<string>` 莫忘带，`size()` 测长从零踩；无空 `cin` 含空 `getline`，混用中间吃回车；加号拼串直接比，大小写转换顺手来！**

点击下方进入 **30 分钟闯关练习**，再上洛谷拿下 `B3956 字母求和` 与 `B4003 移位` 两道真题吧！
