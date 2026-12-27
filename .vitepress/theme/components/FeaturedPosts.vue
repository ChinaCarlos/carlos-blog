<script setup lang="ts">
import { data as articles } from "../articles.data";
</script>

<template>
  <div class="reading-list note taped">
    <a v-for="article in articles" :key="article.url" :href="article.url">
      <img :src="'/sketch/' + article.icon + '.svg'" alt="">
      <div>{{ article.title }}<small>{{ article.description }}</small></div>
      <span aria-hidden="true">→</span>
    </a>
    <slot />
  </div>
</template>
