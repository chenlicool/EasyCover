# MEMORY

- 时间: 2026-02-03 22:56
- 目标: 调整分域规则以匹配 easycover 的实际需求与技术栈
- 影响面判断:
  - 影响文件: `.rules/AGENTS_FRONTEND.md`, `.rules/AGENTS_BACKEND.md`
  - 影响类型: 规则约束更新（文档级变更），不影响运行逻辑
  - 风险: 低
  - 回滚: 恢复上述规则文件到修改前版本
- 约束:
  - 仅做最小补丁修改，不重写整篇文档
  - 文档中文优先
- 待确认: 无

- 时间: 2026-02-03 23:05
- 目标: 搭建前端脚手架并接入 design-tokens.css，新增 Token 使用规范文档
- 影响面判断:
  - 影响文件: `package.json`, `vite.config.ts`, `index.html`, `tsconfig.json`, `tsconfig.node.json`, `postcss.config.cjs`, `tailwind.config.cjs`, `src/**`, `tokens/design-tokens.css`, `DESIGN_TOKENS.md`, `README.md`, `CHANGELOG.md`, `PROGRESS.md`
  - 影响类型: 新增前端工程骨架与样式入口
  - 风险: 中（引入新依赖与构建链）
  - 回滚: 删除新增前端文件并恢复 package.json/README/CHANGELOG/PROGRESS 改动
- 约束:
  - Token 必须来自 `tokens/design-tokens.css`
  - 文档中文优先
  - 最小补丁修改已有文档
- 待确认: 无

- 时间: 2026-02-03 23:18
- 目标: 修复浏览器 ERR_UNSAFE_PORT，调整开发端口到安全端口
- 影响面判断:
  - 影响文件: `package.json`, `README.md`, `PROGRESS.md`
  - 影响类型: 开发配置与文档更新
  - 风险: 低（仅影响本地开发端口）
  - 回滚: 恢复端口为 6666
- 约束:
  - 最小补丁修改
- 待确认: 无

- 时间: 2026-02-03 23:24
- 目标: 搭建三栏布局（左侧图层/素材，中间画布，右侧属性面板）
- 影响面判断:
  - 影响文件: `src/components/App.tsx`
  - 影响类型: UI 结构调整（前端展示层）
  - 风险: 低
  - 回滚: 恢复 App.tsx 原内容
- 约束:
  - 使用 design tokens 变量
  - 不引入硬编码间距
- 待确认: 无

- 时间: 2026-02-03 23:12
- 目标: 清理被误提交的 node_modules 并补充 .gitignore
- 影响面判断:
  - 影响文件: `.gitignore`
  - 影响类型: 版本控制清理（不影响运行逻辑）
  - 风险: 低
  - 回滚: 重新跟踪 node_modules（不推荐）
- 约束:
  - 最小补丁修改
- 待确认: 无
