<template>
  <div class="visits">
    <span>本站总访问量 <span class="count"><b id="busuanzi_value_site_pv">--</b> 次</span></span>
    <a
      href="https://us.umami.is/share/Y2BYxCAm7R0DG2Xi/carlosme.fun"
      target="_blank"
      rel="noopener"
      aria-label="查看博客统计"
    >
      <img src="/heart.gif" alt="熊猫人心跳" width="50" height="50">
    </a>
    <span>本站访客数 <span class="count"><b id="busuanzi_value_site_uv">--</b> 人次</span></span>
  </div>
</template>

<style scoped>
.visits {
  margin: 12px auto 28px;
  display: grid;
  grid-template-columns: 1fr 50px 1fr;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.visits > span:first-child { text-align: right; }
.visits img { border-radius: 6px; }
.count { white-space: nowrap; }
@media (max-width: 440px) {
  .visits { gap: 12px; }
  .count { display: block; }
}
</style>
