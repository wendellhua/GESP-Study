# GESP-Study · 代码星图学院

给小学四年级零基础家庭的 **CCF GESP C++ 1–8 级** 免费学习站。孩子按关卡学 136 节课，家长用同一份材料知道该怎么问，进度留在自己的浏览器里。

**[打开在线体验](https://wendellhua.github.io/GESP-Study/#/)** · 不用注册，手机和电脑都能看

[![体验站](https://img.shields.io/badge/%E4%BD%93%E9%AA%8C%E7%AB%99-GitHub%20Pages-0F766E)](https://wendellhua.github.io/GESP-Study/#/)
[![构建与部署](https://github.com/wendellhua/GESP-Study/actions/workflows/deploy.yml/badge.svg)](https://github.com/wendellhua/GESP-Study/actions/workflows/deploy.yml)
[![代码许可 MIT](https://img.shields.io/badge/code-MIT-blue)](./LICENSE)
[![课程许可 CC BY-NC-SA 4.0](https://img.shields.io/badge/content-CC%20BY--NC--SA%204.0-lightgrey)](./CONTENT-LICENSE.md)

体验地址在仓库 `main` 分支第一次成功部署后生效。站点使用哈希路由，把链接发给别人时请保留 `#`。

## 适合谁

- 准备从四年级开始、用大约三年走完 GESP C++ 1 级到 8 级的家庭
- 自己不写代码、但希望每周能陪孩子上一课的家长
- 需要一套可免费分发、可在课堂投影的学校或共学小组

平时按每周 1 课推进，寒暑假加练。一级到四级可以跟着课表走；五级起先看模拟考和编程题边界是否过关，再进入下一级。CSP-J/S 复赛是过级之后的另一条练习。

## 今晚就能开始

1. 打开 [首页](https://wendellhua.github.io/GESP-Study/#/)，看距离下一次认证还有多久，以及该从哪一课继续。
2. 进入 [课程地图](https://wendellhua.github.io/GESP-Study/#/map)，从「启航基地」安装小熊猫 C++，敲出第一句 Hello World。
3. 一节课大约 60 分钟听讲、跟着敲，再加 30 分钟练习。学完一级后，用 [全真模拟考](https://wendellhua.github.io/GESP-Study/#/exam) 按 120 分钟走一遍。

学习记录保存在本机浏览器。换电脑前，到「档案与设置」导出 JSON。

## 这个项目好在哪里

**按考纲学，答错能回到那一课。** 136 节课、课后练习和模拟卷都挂在同一套知识块编号上。交卷后的雷达图指出薄弱块，并带回对应课堂。

**一份材料，孩子和家长各看各的。** 默认是闯关课堂。家长用口令或口算打开伴学模式，才能看到 3 分钟导学卡、卡壳时的启发问句和参考代码。

**听得下去，也看得见。** 浏览器自带语音即可朗读讲义，代码块改成儿童口语摘要。变量盒子、二进制开关、排序步骤、迷宫搜索和背包填表可以在页面里点开看。

**卷面跟正式考试对齐。** 每级 15 道单选、10 道判断、2 道编程，共 100 分。1–4 级 120 分钟，5–8 级 180 分钟。另有精品套卷和题库智能组卷，方便摸底和考前再练一套。

**把学校还没教的数学补在算法前面。** 五级到八级前有趣味数学加油站：二进制、对数、递推增长、正弦余弦、排列组合、倍增和简单几何，用生活例子先建立直觉。

**思维工具用孩子听得懂的名字。** 低年级把分类、拆解、审题和复述做成四张卡片，嵌进写代码和讲给家长听的动作里：

| 孩子听到的名字 | 用在什么时候 |
| --- | --- |
| 切蛋糕法则 | 分支和分类做到不重叠、不遗漏 |
| 搭积木金字塔 | 先写清要算出什么，再拆成读入、计算、输出 |
| 破案四步卡 | 长题先圈已知、目标、步骤和样例 |
| 小小讲师四句话 | 用结论、原因、例子、再确认讲给家长听 |

**打开就能用，也能自己留一份。** 纯静态网站，没有账号服务器。代码按 MIT 许可可以二次开发；原创讲义和题库按 CC BY-NC-SA 4.0，适合学校和非商业共学，转载需要署名并以相同方式共享。

## 136 节课走到哪里

| 星域 | 课时 | 孩子在这里学会 |
| --- | --- | --- |
| 启航基地 | 2 | 安装小熊猫 C++，认英文标点，读懂常见红字报错 |
| 1 级 · 机械萌芽岛 | 12 | 变量、运算、分支、循环 |
| 2 级 · 齿轮逻辑谷 | 14 | 流程图、ASCII、嵌套循环与字符矩阵 |
| 3 级 · 比特密码城 | 16 | 进制、位运算、数组、字符串、枚举 |
| 4 级 · 函数工坊镇 | 18 | 函数、指针、结构体、排序、文件读写 |
| 5 级 · 数论秘境塔 | 20 | 因数、高精度、链表、二分、递归与贪心 |
| 6 级 · 森罗决策林 | 18 | 树、搜索、背包、栈队列与类 |
| 7 级 · 星际航路网 | 18 | 二维与区间动态规划、图的遍历、哈希 |
| 8 级 · 智慧巅峰殿 | 18 | 计数组合、倍增、几何、最小生成树与最短路 |

每一级结束都有复习和全真模拟考。编程题在本地 IDE 里写，页面提供样例自检和洛谷同主题题目链接。

## 想先看哪一页

| 想先看什么 | 直接打开 |
| --- | --- |
| 成长仪表盘与下次考试倒计时 | [首页](https://wendellhua.github.io/GESP-Study/#/) |
| 1–8 级闯关地图 | [课程地图](https://wendellhua.github.io/GESP-Study/#/map) |
| 15 单选 + 10 判断 + 2 编程 | [全真模拟考](https://wendellhua.github.io/GESP-Study/#/exam) |
| 知识块雷达与错题 | [诊断](https://wendellhua.github.io/GESP-Study/#/diagnostics) |
| 报错对照与 C++ 速查 | [百宝箱](https://wendellhua.github.io/GESP-Study/#/toolkit) |

转发时可以用这段话：

> 代码星图学院是一套免费的 GESP C++ 1–8 级学习站，给四年级零基础家庭用。136 节课、家长导学和全真模拟考都在网页里，不用注册：https://wendellhua.github.io/GESP-Study/#/

## 请这样使用

本项目是社区学习资料，认证报名、考场规则和免试政策以 [CCF GESP 官网](https://gesp.ccf.org.cn/) 为准。讲义对照官方 C++11 知识块编写，题目和讲解为原创，洛谷与 OI Wiki 只保留外链。

60 分视为该级模拟达标，90 分以上可以考虑加快报考节奏，课程内容仍建议逐课走过。七级、八级的分数若达到官网公布的免 CSP 初赛条件，页面会单独注明；这和「跨一级报考」是两件事。

## 本地运行

需要 Node.js 22。

```bash
npm ci
npm run validate:content
npm run dev
```

浏览器打开终端里给出的本地地址，通常是 `http://127.0.0.1:5173/`。

```bash
npm run typecheck
npm run build
npm run preview
```

推送到 `main` 时，Actions 会检查知识点编号和试卷结构，并在有 g++ 的环境做 C++11 语法检查，通过后才发布体验站。

## 目录

| 路径 | 内容 |
| --- | --- |
| `content/` | 讲义 Markdown、习题、模拟卷、知识点字典 |
| `src/` | React 页面、诊断、语音和可视化 |
| `scripts/` | 内容校验与高年级课程生成 |
| `docs/` | 产品需求与分级教案大纲 |
| `.github/` | Pages 部署、议题模板、拉取请求模板 |

更细的单课写法见 [参与共建](./CONTRIBUTING.md) 和 [产品需求](./docs/PRD.md)。

## GitHub Pages

体验站地址：

**https://wendellhua.github.io/GESP-Study/#/**

发布方式写在 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)。推送到 `main` 后，工作流会校验、构建，并把 `dist/` 部署到 GitHub Pages。仓库设置里把 Pages 来源选为 **GitHub Actions**。也可以在 Actions 页手动运行 “Validate & Deploy GESP-Study to GitHub Pages”。

## 参与和报告问题

改课、纠错和加功能请先读 [CONTRIBUTING.md](./CONTRIBUTING.md)。社区协作遵守 [行为准则](./CODE_OF_CONDUCT.md)。

- 讲义、样例或考纲问题：用 [课程内容反馈](https://github.com/wendellhua/GESP-Study/issues/new?template=content-feedback.md)
- 页面打不开、进度丢失、部署失败：用 [缺陷报告](https://github.com/wendellhua/GESP-Study/issues/new?template=bug_report.md)
- 安全问题：按 [SECURITY.md](./SECURITY.md) 私下报告，不要发到公开议题

## 许可证

- 平台源代码（`src/`、`scripts/`、工作流与工程配置）：[MIT](./LICENSE)
- 原创课程、习题、模拟卷和教案（`content/`、`docs/`）：[CC BY-NC-SA 4.0](./CONTENT-LICENSE.md)
