---
layout: page
sidebar: false
title: 技术博客
description: Carlos 的开发笔记，记录 Figma 插件、多端开发、前端工程与浏览器实践。
---

<script setup>
import FeaturedPosts from '../../.vitepress/theme/components/FeaturedPosts.vue'
</script>

<main class="collection">
  <h1 class="marker">技术博客</h1>
  <FeaturedPosts>
    <a href="/blog/portfolio-panel.html"><img src="/sketch/fund.svg" alt=""><div>一块持仓面板，三个开源项目<small>从 Fund Helper 的弹窗出发，用 Figma Agent Studio 画原型，再用 Kit 读取选区。</small></div><span>→</span></a>
    <a href="/blog/transformerjs.html"><img src="/sketch/puzzle.svg" alt=""><div>在前端使用 Transformers.js<small>在浏览器里运行模型，看看 WebAssembly 和 ONNX 能做什么。</small></div><span>→</span></a>
    <a href="/blog/eslint.html"><img src="/sketch/bulb.svg" alt=""><div>如何编写自定义 ESLint 规则<small>从 AST 节点和访问器开始，写下第一条团队代码规范。</small></div><span>→</span></a>
    <a href="/blog/vitepress.html"><img src="/sketch/notebook.svg" alt=""><div>VitePress 搭建博客系统指南<small>搭建个人博客，接入搜索和评论，通过 GitHub Pages 发布。</small></div><span>→</span></a>
    <a href="/interview/PWA/"><img src="/sketch/rocket.svg" alt=""><div>什么是 PWA？<small>从 Service Worker 到应用清单，了解离线访问和桌面安装。</small></div><span>→</span></a>
  </FeaturedPosts>
</main>
