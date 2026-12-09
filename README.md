# AgentEval

AI Agent 评测平台前端，设计语言参考 [SaaS Website UI Kit — Framer Website Kit](https://www.figma.com/design/blN34EJJLGjVwc2c7vonOy/SaaS-Website-UI-Kit-%E2%80%94-Framer-Website-Kit--Community-)。

## 功能

- 评测任务列表 / 新建评测任务（单次·批量，预设输入·用户模拟）
- 评测集、评测指标、评测报告、评测对象
- Prompt 工程、评测配置
- 观测看板、线上自动评测联动

当前使用本地示例数据，便于演示交互与信息架构。

## 设计 Tokens

| Token | 值 |
| --- | --- |
| Primary | `#000000` |
| Accent | `#0099FF` |
| Soft Accent | `#E6F5FF` |
| Fonts | Switzer / Satoshi |
| Radius | 10–12px |

## 开发

```bash
npm install
npm run dev
```

```bash
npm run build
```

## 技术栈

Vite · React · TypeScript · React Router · Lucide Icons
