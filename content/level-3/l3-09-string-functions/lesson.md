---
id: "l3-09-string-functions"
level: 3
order: 9
type: "lesson"
title: "字符串魔术工具：find 搜索、substr 截取、replace 替换与分割"
subtitle: "精准掌握 CCF 三级考纲全部字符串核心函数，玩转逗号分割与子串替换！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L3-K06-STR-FUNC"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（字符串切割与解析套路）"
  applyScene: "面对逗号分隔密码或单位转换题，先找分隔符位置，再截取子串或逐段收集处理"
devcppSkills:
  - "熟练使用 s.find()（含 string::npos 判定）、s.substr(pos, len)、s.replace() 及手写按分隔符切割字符串"
parentGuide:
  summary: "CCF 三级考纲明确列出字符串核心操作：大小写转换、搜索、分割、替换！本课把这四大常用函数全部配齐，并教一个竞赛最稳的‘在末尾补一个分隔符’的小绝招，让逗号分割代码缩短一半且永不漏掉最后一段！"
  commonPitfalls:
    - "s.substr(pos, len) 的第二个参数是‘截取的长度 len’，而不是‘结束下标’！这是初学者最高频踩坑点！"
    - "s.find(sub) 找不到子串时不会返回普通 -1，而是返回常量 string::npos（写 if (s.find(sub) != string::npos) 最规范！）。"
  guidingQuestions:
    - "对于 s = \"ABCDEF\"，s.substr(2, 3) 截出来的是 \"CD\" 还是 \"CDE\"？第二个数字 3 代表什么？"
  prepPrompt: "请孩子用「小小讲师四句话」讲给爸爸妈妈听：在用循环按逗号分割字符串 `\"cat,dog,bird\"` 时，为什么我们在字符串末尾悄悄拼上一个逗号 `s += ','` 就能防止漏掉最后一个单词 `\"bird\"`？（结论→原因→演示走完最后一段→再确认）"
externalRefs:
  - title: "OI Wiki：std::string 成员函数"
    url: "https://oi-wiki.org/lang/csl/string/"
  - title: "洛谷 B3926 [GESP202312 三级] 单位转换"
    url: "https://www.luogu.com.cn/problem/B3926"
---

:::story
比特密码城的情报科截获了一长串用逗号粘在一起的星际密令：`"apple,banana,cat"`，还需要把里面的 `"bad"` 全部替换成 `"good"`！**阿尔法导师** 掏出 4 把瑞士军刀：**`find` 搜索器、`substr` 小剪刀、`replace` 贴纸器**，以及超好用的 **逗号分割魔法**！
:::

## 一、`string` 四大魔术工具速查卡

假设 `string s = "HelloGESP2026";`（下标 `0 ~ 12`）：

| 魔法工具 | 标准写法 | 功能说明 | 必记防坑细节 |
| --- | --- | --- | --- |
| **搜索 `find`** | `s.find("GESP")` | 返回第一次出现的起始下标（此处返回 `5`） | 找不到时返回 **`string::npos`**！判断是否找到写 **`s.find(t) != string::npos`** |
| **截取 `substr`** | `s.substr(5, 4)` | 从下标 `5` 开始截 **长度为 `4`** 的子串（得 `"GESP"`） | **第 2 个参数是长度，不是终点下标！**省略第 2 参数则一直截到末尾 |
| **替换 `replace`** | `s.replace(5, 4, "CSP")` | 从下标 `5` 起删掉 `4` 个字符并换成 `"CSP"` | 第 2 参数同样是**要被替换掉的长度** |
| **分割（Split）** | `s += ',';` + 扫描收集 | 把 `"a,b,c"` 切成一个个独立小串 | **神级技巧：先在原串末尾补一个分隔符 `s += ',';`**，统一遇逗号就结算一段，绝不漏掉最后一段！ |

:::thinking-card{model="STAR" title="破案四步卡：用‘末尾补逗号’绝招切割多段字符串"}
- **S（已知）**：一串用逗号 `,` 分隔的多段单词 `s`（如 `"cat,dog,bird"`）。
- **T（目标）**：把每一段独立提出来逐个检查或输出。
- **A（行动）**：先执行 **`s += ',';`**；准备临时空串 `string cur = "";`；遍历每个字符：不是逗号就 `cur += s[i];`，遇到逗号就处理 `cur` 然后 `cur = "";` 清空！
- **R（核验）**：`"cat,dog,bird,"` 末尾多出的逗号保证最后一段 `"bird"` 也能干脆触发结算，零遗漏！
:::

## 二、跟着敲一敲：全能字符串魔术工坊（15 分钟）

打开小熊猫 C++，新建 `l3_09_str_tools.cpp`，一次性亲手玩转搜索、截取、替换和逗号分割：

:::code-demo{title="搜索/截取/替换与逗号分割工坊（l3_09_str_tools.cpp）" ttsSummary="请看屏幕上的代码，依次演示了使用 find 查找子串位置并用 replace 完成替换、用 substr 按起点和长度截取子串，以及在字符串末尾补逗号来实现优雅的逗号分割。"}
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "I love GESP level 3!";
    size_t pos = s.find("GESP");
    if (pos != string::npos) {
        cout << "找到 GESP，位置在下标: " << pos << endl;
        cout << "截取 4 个字符: " << s.substr(pos, 4) << endl;
        s.replace(pos, 4, "CCF-GESP");
        cout << "替换之后: " << s << endl;
    }

    // 演示“末尾补逗号”分割绝招
    string raw = "red,green,blue";
    raw += ',';
    string token = "";
    for (int i = 0; i < (int)raw.size(); i++) {
        if (raw[i] == ',') {
            cout << "切出一块: [" << token << "]" << endl;
            token = "";
        } else {
            token += raw[i];
        }
    }
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：这个“末尾补逗号分割法”直接就是下节课攻克 2023 年 6 月三级压轴真题《密码合规》（洛谷 `B3843`）的钥匙！今天让孩子把 `raw` 改成自己喜欢的 4 个水果英文名跑通，下节课就能秒切密码串！
:::

## 三、星图小结与口诀

> **查找 `find` 判 `npos`，截取 `substr` 起点加长度；替换 `replace` 同样记长度，按符分割末补符，最后一段永不漏！**

点击下方进入 **30 分钟闯关练习**，再挑战 2023 年 12 月三级真题 `B3926 单位转换` 吧！
