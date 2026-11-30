---
id: "l4-14-file-io"
level: 4
order: 14
type: "lesson"
title: "数据档案室：freopen 文件重定向（CSP 必备！）与文件读写"
subtitle: "打通 CSP-J/S 复赛生死线：2 行 freopen 接管文件读写 + fstream 流操作！"
estimatedMinutes: 60
practiceMinutes: 30
kpIds:
  - "L4-K07-FILE"
thinkingTool:
  model: "STAR"
  kidName: "破案四步卡（STAR 模型 · CSP 考场文件读写防爆零检查）"
  applyScene: "参加 CSP 复赛前严格核对文件名拼写、\"r\"/\"w\" 模式与 fclose 收尾，绝不因文件写错爆零"
devcppSkills:
  - "熟练掌握 freopen(\"xxx.in\", \"r\", stdin) 与 freopen(\"xxx.out\", \"w\", stdout)"
  - "掌握 <fstream> 的 ifstream（读）、ofstream（写）与 fstream（读写）"
parentGuide:
  summary: "本课既是 GESP 四级官方必考知识块，更是未来参加 **CSP-J/S 复赛的头号保命技能**（CSP 复赛一律强制文件读写，写错文件名哪怕算法全对也会得 0 分！）。今天把 freopen 重定向和 fstream 文件流一次彻底学透！"
  commonPitfalls:
    - "用 freopen 跑完程序后，黑色控制台里不再显示任何字——别以为程序坏了！输出已经被悄悄写进了同目录下的 xxx.out 文件里！"
    - "只读模式是 \"r\"（read），只写覆盖模式是 \"w\"（write），追加模式是 \"a\"（append）——千万别把 stdin 和 stdout 写反！"
  guidingQuestions:
    - "在 `freopen(\"apple.in\", \"r\", stdin);` 中，如果把 \"r\" 误写成了 \"w\" 会发生什么严重后果？"
  prepPrompt: "请孩子用「小小讲师四句话（PREP 表达法）」讲给爸爸妈妈听：为什么在信息学竞赛里，大多数选手更喜欢用 `freopen` 文件重定向，而不用重新把所有 `cin/cout` 改写成 `fin/fout`？（结论→原因→举个只加 2 行代码就能切换键盘与文件读写的例子→再确认）"
externalRefs:
  - title: "OI Wiki：文件读写与重定向"
    url: "https://oi-wiki.org/lang/basic/"
---

:::story
以前我们的程序都是从黑框键盘读数据、打印到黑框屏幕。可到了真正的 **CSP-J/S 竞赛考场**，评测系统不再用键盘敲，而是把几万行测试数据放在硬盘文件 `data.in` 里，要求你把答案精准写进 `data.out`！今天我们走进函数工坊镇的 **数据档案室**！
:::

## 一、两大文件操作方法（四级考纲全覆盖）

### 方式 1：文件重定向 `freopen`（CSP 竞赛最爱，2 行搞定！）
引入 `#include <cstdio>` 后，只需在 `main()` 开头加上这两行神奇指令，之后所有的 `cin`/`scanf` 自动改从文件读，所有 `cout`/`printf` 自动改写进文件：
```cpp
freopen("score.in", "r", stdin);     // 把标准输入重定向到 score.in（"r" 只读）
freopen("score.out", "w", stdout);   // 把标准输出重定向到 score.out（"w" 覆盖写）
```
- 常见打开模式：`"r"`（只读）、`"w"`（只写，无则新建，有则清空重写）、`"a"`（末尾追加写）、`"r+"` / `"w+"`（读写模式）。
- 程序结束前好习惯：可写 `fclose(stdin); fclose(stdout);` 优雅关门。

### 方式 2：C++ 文件流 `<fstream>`（读 / 写 / 读写分类）
- **`ifstream fin("in.txt");`**：只读文件流（`fin >> x;`），读取完记得 `fin.close();`；
- **`ofstream fout("out.txt");`**：只写文件流（`fout << ans;`），写完记得 `fout.close();`；
- **`fstream fio("data.txt", ios::in | ios::out);`**：同时支持读和写！
- **文本文件 vs 二进制文件**：记事本能直接打开看懂字符的是**文本文件**（如 `.txt`、`.cpp`、`.in`、`.out`）；直接存原始字节流的是**二进制文件**（如 `.exe`、`.png`、`.mp3`）。

:::thinking-card{model="STAR" title="STAR 模型：CSP 考场文件读写防爆零 4 项安检"}
- **S（看清题目英文文件名）**：如题目要求 `apple.in` 和 `apple.out`，一字不差核对拼写！
- **T（核对模式与流向）**：输入一定是 `"r", stdin`，输出一定是 `"w", stdout`！
- **A（本地自建 `.in` 文件实测）**：在 `.cpp` 同一文件夹下新建 `apple.in` 放样例，按 `F11` 运行！
- **R（打开生成的 `.out` 文件核验）**：用记事本打开 `apple.out`，确认里面稳稳躺着正确输出！（注：**GESP 平时提交洛谷线上评测时，记得把 `freopen` 注释掉，否则线上会报错！**）
:::

## 二、跟着敲一敲：本地文件读写实操演练（15 分钟）

先在 `D:\GESP_Code\` 文件夹里新建一个记事本文件改名为 `nums.in`，在里面写 `5` 换行 `10 20 30 40 50`。再在小熊猫 C++ 里把下面代码存到**同一个文件夹**按 `F11` 运行，看看同目录下是不是瞬间冒出了 `nums.out`！

:::code-demo{title="freopen 文件重定向实战（l4_14_freopen.cpp）" ttsSummary="请看屏幕上的代码，在 main 函数开头使用两行 freopen 将标准输入输出重定向到 nums.in 和 nums.out 文件，中间的 cin 和 cout 逻辑完全无需修改就能自动读写本地文本文件。"}
```cpp
#include <iostream>
#include <cstdio>
using namespace std;

int main() {
    // 把键盘和黑框屏幕接管成文件读写（注意：提交洛谷 OJ 时不要加这两行！）
    freopen("nums.in", "r", stdin);
    freopen("nums.out", "w", stdout);

    int n = 0;
    long long sum = 0;
    if (cin >> n) {
        for (int i = 0; i < n; i++) {
            long long x = 0;
            cin >> x;
            sum += x;
        }
        cout << sum << endl;
    }

    fclose(stdin);
    fclose(stdout);
    return 0;
}
```
:::

:::parent-only
**家长陪伴提示**：今天请一定陪孩子在电脑文件夹里亲手建一次 `nums.in`，跑完程序亲眼双击打开自动生成的 `nums.out` 看到 `150`！同时教孩子在 Windows 文件资源管理器里勾选“显示文件扩展名”，避免把文件错建成了 `nums.in.txt`！
:::

## 三、星图小结与口诀

> **文件重定向两行全，`"r"` 读 `stdin`、`"w"` 写 `stdout`；`fstream` 家族分三员：`ifstream` 读、`ofstream` 写、`fstream` 全能干；线上 OJ 别乱留，CSP 考场必核名！**

点击下方进入 **30 分钟闯关练习** 吧！
