---
icon: rocket
---

# Fast PWA SDK

这个 SDK 帮网页接入浏览器的安装提示。页面加载时，它会添加应用清单、注册 Service Worker，并保存浏览器发出的 `beforeinstallprompt` 事件。用户点击安装按钮时，SDK 才尝试调起提示。

[GitHub 源码](https://github.com/ChinaCarlos/lerna-workspace-template/tree/dev/packages/fast-pwa-sdk) · [PWA 基础与离线缓存](../interview/PWA/index.md)

## 从源码构建

下面以仓库 `dev` 分支的浏览器示例为准。准备好 Node.js 和 pnpm，在工作区根目录安装依赖。

```bash
git clone -b dev https://github.com/ChinaCarlos/lerna-workspace-template.git
cd lerna-workspace-template
pnpm install
pnpm --filter fast-pwa-sdk build
```

将 `packages/fast-pwa-sdk/iife/index.js` 放到网站的 `/sdk/index.js`。在站点根目录准备自己的 `manifest.json`、对应的图标和 `sw.js`。注册路径固定为 `/sw.js`，作用域覆盖全站。已有 Service Worker 的网站应先核对缓存策略。

## 接入安装按钮

在 HTTPS 或 localhost 下测试。把代码放在页面末尾，让 SDK 能找到 `document.body`。每个页面只初始化一次。

```html
<button id="install">安装应用</button>
<script src="/sdk/index.js"></script>
<script>
  const app = new FAST_PWA_SDK({
    manifestUrl: '/manifest.json',
    PWAId: 'notes',
    startUrl: '/',
    enableInitPwaLoading: true,
    closePwaInstallProgress: false,
  })
  document.querySelector('#install').onclick = () => app.installPWA()
</script>
```

`PWAId` 用来区分本地安装记录。当前源码会直接访问加载层，因此示例显式设置了 `enableInitPwaLoading: true`。如果未收到可用的安装事件、浏览器不符合条件，或本地已记录安装，按钮会打开 `startUrl`。

## 核对安装状态

- 用 `checkDontSupPwa()` 查看 SDK 的兼容性判断。当前版本主要面向 Chrome。
- `onInstallProgress` 按定时器更新。`onInstalled` 在用户接受提示且模拟进度结束后调用。核实安装结果时，请检查浏览器的实际应用状态。
- `onInstallFailed` 可用于捕获 Service Worker 注册失败。用户主动取消提示时，当前版本只记录日志。
