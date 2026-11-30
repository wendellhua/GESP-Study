---
id: "l7-13-hash-string"
level: 7
order: 13
type: "lesson"
title: "字母频次签名：判断异位词"
subtitle: "两串字符排序后相同，或 26 个字母计数互相抵消"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L7-K05-HASH-APP"
thinkingTool:
  model: "MECE"
  kidName: "切蛋糕法则（MECE）"
  applyScene: "把长度、字符种类和剩余次数分开检查"
devcppSkills:
  - "用固定数组完成小写字母计数"
parentGuide:
  summary: "本课用频次签名解决异位词，不把字符串哈希讲成无法验证的魔数。"
  commonPitfalls:
    - "只排序其中一个字符串无法比较。"
    - "大写和小写在本题要按题目约定，不能混用同一下标。"
  guidingQuestions:
    - "为什么长度不同可以直接输出 NO？"
    - "计数数组为什么比双重循环逐字符查找更稳？"
  prepPrompt: "请用切蛋糕法则判断 abc、cba 和 ab、a 两组。"
externalRefs:
  - title: "OI Wiki：字符串简介"
    url: "https://oi-wiki.org/string/basic/"
---

:::story
两枚星章上的字母顺序不同。星仔不逐对比较位置，而是数每种字母的个数。
:::

## 一、先把最小例子算在纸上

abc 与 cba 的 a、b、c 都是 1 次，所以是异位词。ab 与 a 的长度不同，直接否决。

## 二、切蛋糕法则（MECE）

:::thinking-card{model="MECE" title="异位词三刀"}
- 长度不同一定不是。
- 长度相同再比较 26 个字母次数。
- 位置不同没有关系，次数不同才是否决。
:::

## 三、跟着敲一敲

:::code-demo{title="26 个字母的异位词判断" ttsSummary="先比较长度，再让第一串的字母加一、第二串减一，最后检查是否全部回到零。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int count[26] = {};
    if (a.size() != b.size()) {
        cout << "NO\n";
        return 0;
    }
    for (char ch : a) count[ch - 'a']++;
    for (char ch : b) count[ch - 'a']--;
    for (int i = 0; i < 26; i++) if (count[i] != 0) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：用字母磁贴打乱顺序，让孩子只数数量不看位置。
:::

## 四、星图小结

> 本课用频次签名解决异位词，不把字符串哈希讲成无法验证的魔数。
