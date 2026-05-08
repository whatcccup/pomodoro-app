# 番茄钟 Pomodoro Timer

一款简洁美观的番茄钟桌面应用，采用 Electron + React + TypeScript 构建。

## 功能特点

- 25 分钟专注计时
- 5 分钟休息计时
- 圆形进度条可视化
- 自动切换专注/休息模式
- 开始/暂停/重置控制

## 技术栈

- Electron - 桌面应用框架
- React 18 - UI 框架
- TypeScript - 类型安全
- Vite - 构建工具
- electron-vite - Electron + Vite 集成

## 环境要求

- Node.js >= 18
- pnpm >= 8

## 安装依赖

```bash
pnpm install
```

## 启动应用

```bash
cd pomodoro-app
pnpm run dev
```

应用窗口将自动打开，支持热重载。

## 重启应用

如果应用无响应或需要重新加载：

1. 关闭 Electron 窗口
2. 在终端按 `Ctrl+C` 停止开发服务器
3. 重新运行 `pnpm run dev`

## 构建生产版本

```bash
pnpm run build
```

构建产物将输出到 `out` 目录。

## 项目结构

```
pomodoro-app/
├── src/
│   ├── main/           # Electron 主进程
│   │   └── main.ts
│   ├── preload/        # 预加载脚本
│   │   └── preload.ts
│   └── renderer/      # React 渲染进程
│       ├── App.tsx
│       ├── main.tsx
│       ├── components/
│       │   └── Timer.tsx    # 计时器组件
│       └── styles/
│           └── index.css    # 样式文件
├── package.json
├── electron.vite.config.ts
└── tsconfig.json
```

## 配色方案

| 用途 | 颜色 |
|------|------|
| 背景渐变 | #FF7F50 → #FF4500 |
| 主题色 | #FF6347 (番茄红) |
| 强调色 | #FF8C00 (休息模式) |

## 常见问题

**Q: 终端显示 DevTools 协议错误？**
A: 这是 DevTools 面板的内部警告，不影响应用功能，可忽略。

**Q: 窗口无响应怎么办？**
A: 关闭窗口后运行 `pnpm run dev` 重新启动。
