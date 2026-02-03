# AGENTS_FRONTEND.md (前端法典)

版本号: v1.0
生效时间: 2026-02-03
适用对象: `easycover` 及其前端项目的代码修改、UI 设计

## 1. 适用范围 (Scope)
所有 `.tsx`, `.ts`, `.css`, `DESIGN_TOKENS.md` 及 UI 交互逻辑的修改。

## 2. 强制规则 (MUST)
- **原子化设计**：必须遵循 Atoms -> Molecules -> Organisms -> Templates 的引用顺序。禁止越级引用。
- **Token 语义化**：必须使用 `tokens/design-tokens.css` 中的 CSS 变量。若需要新增 Token，必须先新增到该文件中再使用。
- **国际化优先**：若启用 i18n，所有文案必须使用 `t('keys.value')`；未启用 i18n 时允许中文字符串。
- **React 组件**：所有组件必须是功能组件（Functional Component）。
- **数据层隔离**：组件内部严禁直接调用 `fetch` / `axios`。数据交互必须封装在 `hooks` 或 `services` 中。
- **防御性编程**：必须校验后端数据结构，默认使用 Zod（或待确认的统一方案）进行返回校验；禁止直接解构可能为 `null` 的对象。
- **技术栈一致性**：前端技术栈固定为 Vite + React + TypeScript + Tailwind CSS + Zustand，变更需同步 `ARCHITECTURE.md`。

## 3. 禁止行为 (MUST NOT)
- **禁止硬编码颜色值**（如 `#FFF`, `rgb(255,255,255)`）。
- **禁止直接使用 `px` 作为布局间距单位**（必须使用 Token，Token 内部可以是 `px`）。
- **禁止在 `src/components` 以外随意堆砌 Styled Components 或 ClassName**。
- **禁止为了 UI 而修改后端接口契约**。

## 4. 允许例外 (EXCEPTION)
- **px 单位**：允许用于 `1px` / `0.5px` 边框、第三方组件强制要求、固定尺寸 Icon。需标注 `// token-exception: reason`，且能用 Token 时优先 Token。
- **临时调试**：允许在 `console.log` 中使用硬编码，但必须在提交前删除。

## 5. 违规处理 (ENFORCEMENT)
- **Review 拦截**：代码中若发现未通过 `t()` 包裹的中文、未标注的 `px`、硬编码颜色，AI 必须拒绝修改并报错。
- **强制回滚**：若发现破坏了原子化引用顺序（如 Atom 引用 Organism），必须立即回滚代码并重构。
