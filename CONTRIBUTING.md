# 参与共建

感谢家长、教练和开发者改进 GESP-Study。参与即表示同意 [行为准则](./CODE_OF_CONDUCT.md)。

## 可以贡献什么

- 修正讲义、样例、知识点和模拟卷
- 让某一课的手算例子或边界样例更清楚
- 修复页面、语音、诊断或 GitHub Pages 部署
- 补充文档，而不是复制洛谷或教材原文

课程文本请保持原创。外部题目只保留规范链接。

## 本地准备

需要 Node.js 22。

```bash
npm ci
npm run validate:content
npm run dev
```

提交前再跑：

```bash
npm run typecheck
npm run build
```

`npm run validate:content` 会检查 Frontmatter、`kpId` 是否登记在 `content/syllabus/knowledge-points.json`，以及模拟卷是否为 15 道单选、10 道判断、2 道编程。本机有 g++ 时还会做 C++11 语法检查。

## 改一节课

1. 先看 [产品需求](./docs/PRD.md) 里的单课结构，以及对应级别的 `docs/L*_SYLLABUS.md`。
2. 在 `content/level-{n}/{lesson-id}/` 修改 `lesson.md` 和 `exercises.json`。
3. 新课要在 `content/syllabus/levels.json` 登记，并把用到的知识点写入 `knowledge-points.json`。
4. 代码示例使用 C++11。`:::code-demo` 需要带 `ttsSummary`，给语音一个口语摘要。
5. 一节课只突出一个思维工具。低年级用儿童化名称。
6. 星图小结要写成完整的一句话，不要留下空的引用块。

七级、八级若从 `scripts/data/` 生成，请改数据文件后运行 `node scripts/rebuild-high-levels.mjs`，避免下次生成把手工修改盖掉。

## 拉取请求

使用仓库里的拉取请求模板。说明改了哪一课、为什么改，以及本地跑过哪些命令。

代码许可是 MIT，课程许可是 CC BY-NC-SA 4.0。详见 [LICENSE](./LICENSE) 和 [CONTENT-LICENSE.md](./CONTENT-LICENSE.md)。

## 报告问题

- 课程内容：[课程内容反馈](./.github/ISSUE_TEMPLATE/content-feedback.md)
- 页面或部署：[缺陷报告](./.github/ISSUE_TEMPLATE/bug_report.md)
- 安全问题：按 [SECURITY.md](./SECURITY.md) 私下报告
