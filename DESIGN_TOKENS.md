# DESIGN_TOKENS

## 目的
统一管理 EasyCover 的颜色、排版、间距、圆角、阴影等设计变量，确保 UI 一致性与可维护性。

## 单一真源
- 权威文件：`tokens/design-tokens.css`
- 同步文件：`tokens/design-tokens.json`（供程序化消费）
- **所有新 Token 必须先写入 `tokens/design-tokens.css`，再在 JSON 中保持一致**。

## 使用规范
- 禁止硬编码颜色值与间距值。
- 必须通过 CSS 变量引用 Token。
- 若使用 Tailwind，必须用“任意值”语法引用 Token。

## 使用示例
### 原生 CSS
```css
.button {
  background: var(--color-primary);
  color: var(--color-background);
  padding: var(--spacing-m) var(--spacing-l);
  border-radius: var(--radius-main);
  box-shadow: var(--shadow-sm);
}
```

### Tailwind 任意值
```tsx
<button className="bg-[var(--color-primary)] text-[var(--color-background)] px-[var(--spacing-l)] py-[var(--spacing-s)] rounded-[var(--radius-main)] shadow-[var(--shadow-sm)]">
  开始设计
</button>
```

## 排版 Token 使用
```tsx
<h1 className="text-[length:var(--font-size-h1)] leading-[var(--line-height-h1)] tracking-[var(--letter-spacing-h1)]">
  EasyCover
</h1>
```

## 新增 Token 流程
1. 在 `tokens/design-tokens.css` 中新增变量。
2. 在 `tokens/design-tokens.json` 中新增对应条目。
3. 在使用处通过 `var(--token-name)` 引用。

## 例外说明
- `1px` / `0.5px` 边框、第三方组件固定尺寸、固定尺寸 Icon 可使用 `px`。
- 需标注 `// token-exception: reason`。
