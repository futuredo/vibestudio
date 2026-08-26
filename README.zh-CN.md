# VibeStudio

[English](README.md) · [在线演示](https://futuredo.github.io/vibestudio/)

VibeStudio 是一个面向 Vibe Coding 场景的交互式前端工作台。它用原生 HTML、CSS 和 JavaScript 组织提示词构建、组件沙盒、架构规划、开发教练与技术趋势雷达，并以赛博终端、粒子网络、CRT 扫描线和 Web Audio 反馈形成统一的视觉体验。

## 在线演示与本地完整模式

- GitHub Pages 在线版提供完整的界面与前端交互，趋势雷达读取仓库中的 `js/news.json` 静态快照。
- 本地完整模式可运行 Python 服务，并通过 `get_news.py` 更新趋势数据；GitHub Pages 不运行 Python 后端，因此在线版的“同步”能力会受到限制。

## 主要功能

- 提示词向导：按目标、上下文和约束组织可复用提示词。
- 组件沙盒：即时预览和调整界面组件。
- 架构规划：辅助拆分模块、技术选型与工程边界。
- Vibe Coach：提供开发流程提示和实践建议。
- Vibe Radar：搜索、筛选并可视化技术趋势快照。
- 中英文界面、Web Audio 反馈、粒子背景与响应式布局。

## 本地运行

```bash
git clone https://github.com/futuredo/vibestudio.git
cd vibestudio
python3 server.py
```

浏览器访问 `http://localhost:8080`。如需刷新趋势快照，可先运行：

```bash
python3 get_news.py
```

## 技术栈

- HTML5 / CSS3 / ES Modules
- Canvas 2D / Web Audio API
- Python 标准库 HTTP 服务与数据聚合脚本
- GitHub Actions / GitHub Pages

## 部署

仓库通过 `.github/workflows/deploy.yml` 自动发布静态站点。推送到 `main` 后，GitHub Actions 会更新公开演示页。
