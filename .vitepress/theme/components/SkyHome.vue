<script setup lang="ts">
import FeaturedPosts from "./FeaturedPosts.vue";
import ProjectShelf from "./ProjectShelf.vue";
</script>

<template>
  <main class="sky-home">
    <section class="sky">
      <div class="intro">
        <div class="greeting">
          <h1>嗨，我是 <em>Carlos !</em><svg class="rays" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M6 19 10 3m6 23 16-15m-10 25 14-1"/>
          </svg></h1>
          <blockquote class="motto">没有人能回到过去，但你可以现在开始。</blockquote>
          <p>我是一名软件开发者，喜欢把日常需求做成小工具。<br>这里有我的 Figma 插件、基金助手和开发笔记。</p>
          <div class="buttons">
            <a href="#projects" class="sketch-btn primary">探索项目
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 8 7-8"/></svg>
            </a>
            <a href="/blog/" class="sketch-btn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1Zm10 1v15" /></svg>
              技术博客
            </a>
          </div>
        </div>
        <img class="illustration" src="/sketch/desk.svg" alt="戴着耳机写代码的开发者和趴在桌边睡觉的橘猫" width="620" height="412" fetchpriority="high">
      </div>
      <svg class="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-4 12C337 116 1015 63 1444 11V85H-4Z" fill="var(--paper)" stroke="var(--line-ink)" stroke-width="3" vector-effect="non-scaling-stroke"/>
      </svg>
    </section>
    <section id="projects" class="explore">
      <h2 class="marker">我的开源项目</h2>
      <ProjectShelf />
    </section>
    <section class="explore posts">
      <h2 class="marker">精选文章</h2>
      <FeaturedPosts />
      <a href="/blog/" class="sketch-btn">全部文章 →</a>
    </section>
    <nav class="more" aria-label="更多链接">
      <a href="https://juejin.cn/user/3544481218693597/posts" target="_blank" rel="noopener">我的掘金 ↗</a>
      <a href="/pages/about.html">关于我</a>
      <a href="/pages/support.html">支持一下</a>
      <a href="https://us.umami.is/share/Y2BYxCAm7R0DG2Xi/carlosme.fun" target="_blank" rel="noopener">博客统计 ↗</a>
    </nav>
    <VisitorPanel />
  </main>
</template>

<style scoped>
.sky-home { overflow: clip; }
.sky {
  position: relative;
  background: linear-gradient(var(--sky), var(--sky-base));
  padding-bottom: clamp(68px, 6.3vw, 106px);
}
.sky::before, .sky::after, .intro::before {
  content: "";
  position: absolute;
  width: clamp(132px, 13vw, 256px);
  aspect-ratio: 198/74;
  background: url('/sketch/cloud.svg') center/contain no-repeat;
  opacity: var(--cloud-opacity, .92);
  pointer-events: none;
}
.sky::before { top: 12%; left: -7%; transform: rotate(-4deg); }
.sky::after { bottom: 25%; right: -7%; transform: scaleX(-1); }
.intro::before { width: 9%; left: 37%; top: 4%; }
.intro, .explore { width: var(--site-width); margin: auto; }
.intro {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 51% 49%;
  padding-top: clamp(30px, 3.35vw, 66px);
}
.illustration { width: 100%; position: relative; }
.greeting { position: relative; padding-left: 1%; }
h1 {
  font: 400 1.65rem/1.3 var(--hand);
  width: max-content;
  position: relative;
  font-size: clamp(40px, 4.8vw, 66px);
  line-height: 1.15;
  transform: rotate(-3deg);
  -webkit-text-stroke: .009em;
}
em {
  font: 400 1.36em/1.15 Chewy, sans-serif;
  color: var(--yellow);
  letter-spacing: .025em;
  -webkit-text-stroke: .088em #203651;
  paint-order: stroke fill;
  text-shadow: .04em .07em #203651;
  word-spacing: -.16em;
}
svg:not(.wave) {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
svg.rays { position: absolute; width: .62em; right: -.61em; top: -.2em; stroke-width: 4.4; }
.greeting p {
  font-size: clamp(15px, 1.34vw, 19px);
  line-height: 1.95;
  font-weight: 550;
  letter-spacing: .025em;
  margin: 14px 0 1.1em;
}
.buttons { display: flex; gap: clamp(14px, 1.55vw, 24px); }
.buttons svg { width: 1.2em; }
.wave { position: absolute; width: 100%; height: clamp(52px, 5vw, 86px); bottom: -1px; }
.explore { padding-top: clamp(18px, 2vw, 34px); }
h2 {
  font-size: clamp(30px, 2.7vw, 39px);
  margin: 0 auto clamp(34px, 3.1vw, 48px);
}
h2::before, h2::after {
  content: "";
  position: absolute;
  inset: .2em auto auto -.99em;
  width: .78em;
  height: .78em;
  background: currentColor;
  mask: url('/sketch/ticks.svg') center/contain no-repeat;
}
h2::after { left: auto; right: -.99em; transform: scaleX(-1); }
.posts { margin-top: 38px; }
.posts .sketch-btn { display: flex; width: fit-content; margin: 32px auto 0; }
.more {
  margin: 52px auto 0;
  display: flex;
  gap: 8px clamp(16px, 3vw, 42px);
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  font-weight: 650;
  font-size: 15px;
}
.more a { line-height: 44px; }
.more a:hover { text-decoration: underline wavy; text-underline-offset: 5px; }
@media (min-width: 961px) and (max-height: 860px) {
  .intro { padding-top: 24px; }
  .intro::before { width: 7%; left: 36%; top: 3%; }
  .sky { padding-bottom: 60px; }
  .wave { height: 54px; }
  .explore { padding-top: 14px; }
  h2 { margin-bottom: 33px; font-size: 34px; }
}
@media (max-width: 960px) {
  .intro { padding-top: 46px; }
  .sky::before, .sky::after { width: 12%; }
  .sky::before { top: 6%; }
}
@media (max-width: 760px) {
  .intro { display: flex; flex-direction: column; padding-top: 32px; gap: 32px; }
  .intro::before { display: none; }
  .greeting { padding: 0; text-align: center; }
  h1 { font-size: clamp(31px, 9.4vw, 52px); margin: auto; }
  .greeting p { font-size: clamp(12px, 3.5vw, 17px); margin: 1em 0; letter-spacing: 0; }
  .buttons { justify-content: center; }
  .illustration { width: min(92%, 390px); }
  .sky { padding-bottom: 48px; }
  .sky::before, .sky::after { width: 24%; }
  .sky::before { left: -14%; top: 41%; }
  .sky::after { right: -16%; bottom: 63%; }
  .wave { height: 42px; }
  .more { margin-top: 24px; font-size: 13px; }
}
</style>
