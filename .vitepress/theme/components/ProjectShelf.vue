<script setup lang="ts">
const projects = [
  {
    name: "Figma Agent Studio",
    repo: "figma-agent-studio",
    icon: "studio",
    summary: "在 Figma 里描述需求，让 AI 画出可编辑的原型，再选中图层逐处修改。",
  },
  {
    name: "Fund Helper",
    repo: "fund-helper",
    icon: "fund",
    summary: "把基金持仓放进浏览器、编辑器和桌面，写代码时也能瞄一眼当日收益。",
  },
  {
    name: "Figma Agent Kit",
    repo: "figma-agent-kit",
    icon: "puzzle",
    summary: "通过本地 MCP 桥连接编程助手与 Figma，读取选区、整理图层、批量导出切图。",
  },
];
</script>

<template>
  <div class="shelf">
    <article v-for="item in projects" :key="item.repo" class="note taped">
      <img :src="'/sketch/' + item.icon + '.svg'" width="80" height="76" alt="">
      <h3><a :href="'/plugins/' + item.repo + '.html'">{{ item.name }}</a></h3>
      <p>{{ item.summary }}</p>
      <div class="links">
        <span>使用文档 <span aria-hidden="true">→</span></span>
        <a :href="'https://github.com/ChinaCarlos/' + item.repo" :aria-label="item.name + ' GitHub'" target="_blank" rel="noopener">
          <span class="vpi-social-github" aria-hidden="true"></span> GitHub ↗
        </a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.shelf {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.1vw, 32px);
}
article {
  display: flex;
  flex-direction: column;
  padding: clamp(20px, 2vw, 30px) clamp(20px, 2.1vw, 32px) 12px;
  transition: transform .2s, box-shadow .2s;
}
article:first-child { --tape: #b39af6c9; }
article:nth-child(2) { --tape: #ffe052dc; --tilt: 4deg; }
article img { width: clamp(64px, 5.5vw, 80px); }
h3 { font: 400 clamp(23px, 2.1vw, 30px)/1.25 Chewy, sans-serif; margin: 12px 0 8px; }
h3 a::after { position: absolute; inset: 0; content: ""; border-radius: inherit; }
p { color: var(--vp-c-text-2); font-size: 15px; line-height: 1.8; flex: 1; }
.links {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 650;
  margin-top: 15px;
}
.links > span span { font-size: 1.3em; vertical-align: -1px; }
.links a { position: relative; display: flex; gap: 6px; align-items: center; color: var(--vp-c-text-1); height: 44px; }
.links a:hover { text-decoration: underline; text-underline-offset: 4px; }
@media (hover: hover) {
  article:hover { transform: translateY(-5px) rotate(-1deg); box-shadow: 4px 7px var(--line-ink); }
  article:nth-child(even):hover { transform: translateY(-5px) rotate(1deg); }
}
@media (min-width: 1100px) {
  article {
    display: grid;
    grid-template-columns: clamp(50px, 4.3vw, 68px) 1fr;
    grid-template-rows: auto 1fr auto;
    align-items: center;
    gap: 12px;
    padding-inline: clamp(20px, 1.6vw, 28px);
  }
  h3 { font-size: clamp(22px, 1.85vw, 28px); margin: 0; }
  p, .links { grid-column: 1/-1; margin: 0; }
  p { align-self: start; }
}
@media (max-width: 810px) {
  .shelf { grid-template-columns: 1fr; gap: 26px; max-width: 520px; margin: auto; }
  article { display: grid; grid-template-columns: 50px 1fr; align-items: center; gap: 10px; }
  h3 { margin: 0; font-size: clamp(22px, 6vw, 27px); }
  p, .links { grid-column: 1/-1; margin: 0; }
}
</style>
