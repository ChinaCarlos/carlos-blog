---
title: 一块持仓面板，三个开源项目
icon: notebook
description: 一次界面设计练习，用 Fund Helper 提出问题，用 Studio 画原型，再用 Kit 读取布局。
---

# 一块持仓面板，三个开源项目

把「今天赚了多少」放进浏览器工具栏，听起来只需要一个数字。可点开插件时，数字旁边还有三个问题。它算的是哪个账户？最后更新是什么时候？现在看见的是预估值吗？

我把 [Fund Helper](../plugins/fund-helper.md) 的持仓弹窗当作一道设计练习题。你也可以用虚构的三条数据，跟着试一次从画布到代码的过程。

## 先从最窄的地方下手

Chrome 扩展弹窗的高度上限是 600 像素。大盘指数、资产总额、当日收益、账户切换和持仓明细都想挤进首屏。我会把视线停留的第一行留给当日收益，在金额旁边放「预估」，把更新时间放在刷新按钮旁边。这样即使下面的列表没加载完，读者也知道自己看到的数字有多新。

到了 VS Code，侧边栏可以展开，状态栏却只能放下很短的一行。这里我会保留带正负号的收益，把账户和明细留给展开后的面板。两个入口回答的是同一个问题，能用的空间不同。

## 在 Studio 里故意把列表撑坏

用 [Figma Agent Studio](../plugins/figma-agent-studio.md) 画一个宽 360 像素的弹窗。第一版只放灰色块和文字。接着把下面三行塞进去，看看哪一列先乱掉。

| 基金名称（示例） | 当日预估收益 | 检查什么 |
| --- | ---: | --- |
| 组合 A | +8.20 | 小数位能否对齐 |
| 一只名字特别长的示例指数增强基金 | −1,268.50 | 名称和金额谁先让出空间 |
| 组合 C | 暂无数据 | 缺失值会不会被误读成零 |

遇到第二行，我会先选中那一行，让助手把左边的名称改成可伸缩、单行截断，右边的金额按内容撑开。再去掉整列颜色，看正负号还够不够明显。

## 把 Figma 选区带回编辑器

选中一个调整好的列表项，打开 [Figma Agent Kit](../plugins/figma-agent-kit.md)，让编程助手读取选区。这里我最关心两件事，哪一列可以收缩，以及两列之间至少留多少距离。

假设设计稿给出的间距是 12 像素，我会把它写成下面这样。

```css
.holding {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
}

.holding-name {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.holding-amount {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
```

`minmax(0, 1fr)` 允许左栏缩到内容的自然宽度以下。金额一变长，名称就让出位置。把容器从 360 像素缩到 280 像素，再换回那条长名称，就能看见这行 CSS 的作用。

## 最后切一次账户

列表稳定以后，再试一个更容易忽略的动作。打开账户 A，点刷新，立刻切到账户 B。要是 A 的响应晚到一步，界面可能显示着 B 的标签和 A 的收益。实现时可以给每次请求带上账户标识与请求序号，只接受当前账户最后一次请求的结果。

到这里，最初那个数字才有了清楚的归属。想进一步看各端如何呈现持仓，可以去读 [Fund Helper 浏览器扩展](https://github.com/ChinaCarlos/fund-helper/tree/main/chrome-extension) 和 [VS Code 扩展](https://github.com/ChinaCarlos/fund-helper/tree/main/vscode-extension) 的实现。
