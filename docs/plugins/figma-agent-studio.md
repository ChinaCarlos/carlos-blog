---
icon: studio
description: 安装 Figma Agent Studio，用自然语言搭建可编辑的持仓面板，选中图层调整细节，再验证交互。
---

# Figma Agent Studio

打开一张空白画布，想做一个浏览器插件，先画什么？拿 [Fund Helper](./fund-helper.md) 的持仓面板举例，我会先让 Studio 排出信息的先后顺序。哪怕还没定颜色，也能看出基金名称和收益数字会不会挤在一起。

[GitHub 源码](https://github.com/ChinaCarlos/figma-agent-studio) · [完整文档](https://chinacarlos.github.io/figma-agent-studio/) · [版本下载](https://github.com/ChinaCarlos/figma-agent-studio/releases)

## 启动本地服务

准备好 Figma Desktop、Git、Node.js 22.12+ 和 pnpm 10。Studio 通过本地 Runtime 管理对话、设计技能和模型配置。第一次用建议直接从源码启动，这样插件和服务的版本能对上。

```bash
git clone https://github.com/ChinaCarlos/figma-agent-studio.git
cd figma-agent-studio
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

保持终端窗口打开。服务默认运行在 `http://127.0.0.1:21998`。如果你下载了插件 ZIP，仍需要运行本地服务。

## 连上画布和助手

1. 在 Figma 桌面端打开设计文件，依次选择 **Plugins → Development → Import plugin from manifest**，导入 `dist/plugin/manifest.json`。
2. 运行 **Figma Agent Studio**，确认顶部的 Figma Bridge 已连接。
3. 在「设置 → AI 助手」里选用已登录的 Codex、Claude Code 或 Cursor，也可以填写自己的兼容 API。检查模型可用后，回到对话框。

::: tip 插件里直接用
从插件对话框发起任务，Studio 会自动接入画布工具。只有从外部编程助手调用 Studio 时才需要另外配置 MCP。发给模型的上下文可能包含设计内容，练习时可以用虚构的数据。
:::

## 画第一版持仓面板

新建一个空白页，把尺寸、内容和预期的图层结构一起告诉助手。下面的数字只用来检查排版。

> 在当前页新建 360 × 560 的灰度原型，命名为「持仓概览」。顶部是当日预估收益和更新时间，中间放「全部」「账户 A」「账户 B」三个标签，下面放三行基金数据。收益分别用 +12.30、−8.20 和 0.00。把数值右对齐，每一行都用 Auto Layout，文字可以单独编辑。

先双击金额确认能改文字，再把基金名换成长一点的名称。观察金额是否被挤出画板。如果需要调整，选中列表那一层，引用到当前对话里继续提要求。

> 只改选中的列表。把名称区域设为可伸缩，超长时单行截断。金额保持完整，正负号也要保留。顶部汇总和标签栏保持原样。

## 试一下交互

静态箭头适合标出页面去向。要亲手试用筛选和刷新，可以在同一个会话里要求生成**本地 HTML 交互预览**，让助手用同一组样例数据演示账户切换、空列表以及刷新失败后的重试。

[继续读持仓面板的设计笔记](../blog/portfolio-panel.md) · [从编辑器读取选区](./figma-agent-kit.md)
