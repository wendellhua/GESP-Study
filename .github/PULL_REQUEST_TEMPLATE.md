参与共建请先阅读仓库根目录的 CONTRIBUTING.md 和 CODE_OF_CONDUCT.md。

## 变更摘要

- [ ] 新增 / 修订课程内容（`content/`）
- [ ] 新增 / 修订模拟试卷（`mock-exam-*.json`）
- [ ] 前端平台功能或可视化组件更新（`src/`）

## 教研与工程自检清单

- [ ] 全部 `kpIds` 均已注册于 `content/syllabus/knowledge-points.json`
- [ ] 所有 C++ 示例代码严格遵循 **C++11 标准**（无变长数组 VLA、无未定义行为 UB、一级无位运算）
- [ ] 课程中的 `:::code-demo` 块均已提供儿童友好口语摘要 `ttsSummary`
- [ ] 单课至多配置 1 个主系统思维工具（`MECE / PYRAMID / STAR / PREP`），低年级使用儿童化名称
- [ ] 已本地运行 `npm run validate:content`、`npm run typecheck` 和 `npm run build` 全部通过
