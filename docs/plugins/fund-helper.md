---
icon: fund
description: Fund Helper 的多端选择、浏览器插件安装方法、持仓筛选与预估收益说明。
---

# Fund Helper

写代码时只想看一眼今天的收益，打开编辑器底部的状态栏就够了。想知道哪只基金影响最大，再展开列表按当日收益排序。Fund Helper 把这两种查看方式放到了日常使用的工具里。

[GitHub 源码](https://github.com/ChinaCarlos/fund-helper) · [完整文档](https://chinacarlos.github.io/fund-helper/) · [各端下载](https://github.com/ChinaCarlos/fund-helper/releases)

## 选一个入口

| 使用场景 | 推荐客户端 |
| --- | --- |
| 浏览网页时随手查看 | **Chrome 扩展**，点工具栏图标打开持仓弹窗 |
| 写代码时看汇总 | **VS Code / Cursor**，从状态栏、侧边栏或底部面板查看 |
| 在 JetBrains 系列 IDE 工作 | **JetBrains 插件**，点击右下角收益打开详细面板 |
| 需要收益曲线和通知 | **桌面版**，本地 SQLite 存储，支持系统托盘与消息推送 |
| 需要多用户管理和市场热力图 | **Web 版**，支持 Docker 部署，需要配套后端和数据库 |

## 在 Chrome 里使用

1. 在 Releases 找到以 `chrome-v` 开头的版本，下载浏览器扩展压缩包并解压。
2. 打开 `chrome://extensions`，开启「开发者模式」，点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的目录。
3. 在工具栏固定 Fund Helper，打开弹窗，用微信扫描养基宝登录二维码。浏览器插件可以独立使用，无需部署 Web 后端。
4. 先在「全部」里查看汇总，再切到单个账户检查明细。点击「当日收益」排序，再点一次切换升降序。

::: tip 在编辑器里看
从 [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=fund-helper-org.fund-helper-vscode) 安装扩展后，打开 Fund Helper 侧边栏扫码登录。浏览器和编辑器各自保存登录状态，在公共设备上记得分别退出。
:::

## 读懂面板上的数字

**当日涨幅**反映百分比变化，**当日收益**还受持仓金额影响。举个简化的例子，同一天 A 持有 100 元、涨了 2%，B 持有 1,000 元、涨了 0.5%。忽略费用和申赎，A 增加 2 元，B 增加 5 元。点不同的排序项，排在第一行的基金也会改变。

交易时段看到「预估」时，请同时看更新时间。对比两个客户端前，先确认选中了同一个账户，再手动刷新。最终结果以实际净值和账户结算为准。

## 从源码构建扩展

```bash
git clone https://github.com/ChinaCarlos/fund-helper.git
cd fund-helper/chrome-extension
pnpm install
pnpm build
```

构建后在 Chrome 加载 `chrome-extension/dist/`。更新构建产物后，在扩展管理页重新加载，再打开弹窗。

::: warning 使用范围
这是个人技术研究项目，与养基宝没有官方合作或授权关系。请遵守平台协议，仅用于个人学习与技术交流。展示数据不构成投资建议。
:::

[读一读这块面板的设计思路](../blog/portfolio-panel.md) · [浏览器扩展源码](https://github.com/ChinaCarlos/fund-helper/tree/main/chrome-extension)

[阅读项目开发手记](../blog/fund-helper.md)
