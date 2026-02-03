# ARCHITECTURE

## 项目概述
EasyCover 是一个 Web 端封面图快速设计工具，围绕 5 层合成实现高效、可控的封面生产。

## 技术栈（推荐）
- 构建与框架: Vite + React + TypeScript
- 画布与渲染: HTML Canvas（可选 react-konva 提升交互）
- 状态管理: Zustand
- 样式方案: Tailwind CSS
- 图标资源: Remix Icon

## 核心逻辑
- 编辑状态流: 以单一 Store 管理画布比例、5 层参数与风格包配置。
- 渲染管线: 背景 -> 形状图标 -> 线性图标 -> 文本 -> 效果层，顺序合成到 Canvas。
- 导出流程: 选择格式与倍率后，按比例缩放渲染并导出 PNG/JPG。
- 资源管理: 统一管理纹理与图标资源，按需加载并缓存。
