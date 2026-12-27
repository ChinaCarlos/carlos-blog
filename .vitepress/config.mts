import { defineConfig } from "vitepress";
import {
  groupIconMdPlugin,
  groupIconVitePlugin,
} from "vitepress-plugin-group-icons";
import { createDetypePlugin } from "vitepress-plugin-detype";
import { tabsMarkdownPlugin } from "vitepress-plugin-tabs";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { viteDemoPreviewPlugin } from "@vitepress-code-preview/plugin";
import { fileURLToPath, URL } from "node:url";
import { demoPreviewPlugin } from "@vitepress-code-preview/plugin";
import container from "markdown-it-container";
import { renderSandbox } from "vitepress-plugin-sandpack";
import { generateSidebar } from "vitepress-sidebar";
import { diagrams } from "./diagrams";
import { sideBarData } from "./theme/sidebarOptions";

const { detypeMarkdownPlugin, detypeVitePlugin } = createDetypePlugin();

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",
  lang: "zh-CN",
  title: "Carlos's Blog",
  description: "Carlos 的软件开发笔记，收录 Figma Agent Studio、Fund Helper 和 Figma Agent Kit 的使用文档与开发笔记。",
  ignoreDeadLinks: true,
  head: [
    ["link", { rel: "icon", href: "/sketch/sun.svg" }],
    [
      "script",
      {
        defer: "",
        src: "https://cloud.umami.is/script.js",
        "data-website-id": "a389c094-c38f-4892-a805-600abb846e29",
      },
    ],
  ],
  appearance: true,
  themeConfig: {
    sidebarMenuLabel: "导航",
    logo: "/sketch/sun.svg",
    lastUpdated: {
      text: "Updated at",
      formatOptions: {
        dateStyle: "full",
        timeStyle: "medium",
      },
    },

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "首页", link: "/" },
      { text: "技术博客", link: "/blog/", activeMatch: "^/blog/" },
      {
        text: "前端面试",
        activeMatch: "^/interview/",
        items: [
          { text: "HTML", link: "/interview/HTML/index" },
          { text: "CSS", link: "/interview/CSS/prev" },
          { text: "JavaScript", link: "/interview/JavaScript/prev" },
          { text: "TypeScript", link: "/interview/Typescript/index" },
          { text: "浏览器网络篇", link: "/interview/Network/index" },
          { text: "前端工程化", link: "/interview/FrontendEngineering/index" },
          { text: "Vue2/3框架", link: "/interview/Vue/index" },
          { text: "React框架", link: "/interview/React/index" },
          { text: "算法&数据结构", link: "/interview/Algorithm/dataStructure" },
          { text: "PWA应用", link: "/interview/PWA/index" },
          { text: "场景题", link: "/interview/ScenarioQuestion/community" },
        ],
      },
      { text: "插件文档", link: "/plugins/", activeMatch: "^/plugins/" },
      { text: "关于我", link: "/pages/about" },
    ],

    sidebar: {
      ...generateSidebar(sideBarData),
      "/plugins/": [
        {
          text: "插件文档",
          items: [
            { text: "Figma Agent Studio", link: "/plugins/figma-agent-studio" },
            { text: "Fund Helper", link: "/plugins/fund-helper" },
            { text: "Figma Agent Kit", link: "/plugins/figma-agent-kit" },
            { text: "Fast PWA SDK", link: "/plugins/fast-pwa-sdk" },
            { text: "ESLint Carlos Rules", link: "/plugins/eslint" },
          ],
        },
      ],
    },
    // 文章右侧大纲目录
    outline: {
      level: [2, 6],
      label: "目录",
    },
    //自定义上下页名
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    // 社交链接
    socialLinks: [{ icon: "github", link: "https://github.com/ChinaCarlos" }],
    // 主题
    darkModeSwitchTitle: "切换到深色模式",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchLabel: "深浅模式",

    returnToTopLabel: "返回顶部",
    // 搜索
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索", buttonAriaLabel: "搜索站内内容" },
          modal: {
            displayDetails: "显示详情",
            resetButtonTitle: "清空",
            backButtonTitle: "返回",
            noResultsText: "没有找到相关内容",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },
    // 页脚
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2023-present China Carlos",
    },
  },
  markdown: {
    image: {
      lazyLoading: true,
    },
    config(md) {
      const docRoot = fileURLToPath(new URL("../", import.meta.url));

      md.use(groupIconMdPlugin);
      md.use(diagrams);
      md.use(tabsMarkdownPlugin);
      md.use(detypeMarkdownPlugin);
      md.use(demoPreviewPlugin, { docRoot });

      md.use(container, "sandbox", {
        render(tokens, idx) {
          return renderSandbox(tokens, idx, "sandbox");
        },
      });
    },
  },
  vite: {
    plugins: [
      detypeVitePlugin(),
      groupIconVitePlugin(),
      viteDemoPreviewPlugin(),
      vueJsx(),
    ],
  },
});
