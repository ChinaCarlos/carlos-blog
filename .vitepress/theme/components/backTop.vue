<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const visible = ref(false);
function update() {
  visible.value = window.scrollY > 320;
}
function toTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
}
onMounted(() => {
  update();
  window.addEventListener("scroll", update);
});
onBeforeUnmount(() => window.removeEventListener("scroll", update));
</script>

<template>
  <button v-show="visible" class="to-top sketch-btn primary" aria-label="返回顶部" @click="toTop">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21V4m-8 8 8-8 8 8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/>
    </svg>
  </button>
</template>

<style scoped>
button.to-top {
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: 15;
  width: 46px;
  height: 46px;
  padding: 0;
}
</style>
