---
icon: puzzle
description: 用 Figma Agent Kit 把 Figma Desktop 接入 Codex 或 Cursor，读取当前选区并导出切图。
---

# Figma Agent Kit

在编辑器里实现一个按钮，最容易漏掉的是尺寸和状态。用 Kit 把编程助手接到正在打开的 Figma 文件，就能直接问它「当前选中的按钮有多高，左右各留了多少间距？」

[GitHub 源码](https://github.com/ChinaCarlos/figma-agent-kit) · [完整文档](https://chinacarlos.github.io/figma-agent-kit/) · [插件下载](https://github.com/ChinaCarlos/figma-agent-kit/releases)

## 安装桌面插件

准备 Node.js 20+ 和 Figma Desktop。从 Releases 下载 `figma-agent-plugin-v*.zip` 并解压。打开设计文件，在 **Plugins → Development → Import plugin from manifest** 中选取解压目录下的 `manifest.json`，然后运行 **Figma Agent Kit**。

插件负责接触图层，编辑器通过 `figma-agent-mcp` 发送请求。请让插件和 MCP 包保持相同版本。下方命令适合配合最新版插件使用。

## 连接编程助手

::: code-group

```bash [Codex]
codex mcp add figma-agent-mcp -- npx -y figma-agent-mcp
codex mcp list
```

```json [Cursor]
{
  "mcpServers": {
    "figma-agent-mcp": {
      "command": "npx",
      "args": ["-y", "figma-agent-mcp"]
    }
  }
}
```

:::

Codex 用户执行命令后重新打开会话。Cursor 用户将服务项合并到 `~/.cursor/mcp.json` 的 `mcpServers` 中，重启 MCP。插件面板显示绿色的 **MCP Bridge 已连接** 后就可以读取选区了。

## 从一个选区开始

在 Figma 里选中要实现的组件。比如在[持仓面板](../blog/portfolio-panel.md)里，只选「当日收益」这一行。把下面的请求发给助手，第一轮只读。

> 用 list_files 列出已连接的文件，确认当前文件后调用 get_selection。读出选区的图层名、尺寸、间距和文字样式。给我一份 CSS 对照表，先不要改动画布。

| 想确认的内容 | 对应工具 |
| --- | --- |
| 同时开了几个文件 | `list_files` 返回已连接文件，可用 `fileKey` 指定目标 |
| 当前选中哪一层 | `get_selection` 读取选区，`get_metadata` 查看尺寸和类型 |
| 怎样还原布局 | `get_design_context` 读取设计上下文，`get_screenshot` 对照画面 |
| 需要交付图标 | `save_screenshots` 导出到本机，设 `scale=3` 可匹配插件的 3 倍切图 |

## 连接了却读不到图层

- **文件列表为空**时，确认目标设计文件里运行着 Kit，并检查本地桥默认端口 `1998`。Studio 使用独立的运行服务，两套配置各自生效。
- **返回了其他画板**时，先核对 `fileKey`，再重新选中节点。导出前可以让助手复述一次节点名称和范围。
- **只有空白画布**时，可以先用 [Figma Agent Studio](./figma-agent-studio.md) 从需求画出第一版。

连接走本地 WebSocket，助手随后如何处理上下文取决于所用的模型服务。涉及客户稿件时，先确认允许发送的内容范围。

[查阅 MCP 工具列表](https://github.com/ChinaCarlos/figma-agent-kit/blob/main/docs/zh/tools.md)

[阅读项目开发手记](../blog/figma-agent-kit.md)
