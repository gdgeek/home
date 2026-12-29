<script setup lang="ts">
import { ref } from 'vue'
import { PhArrowRight, PhArrowUpRight } from '@phosphor-icons/vue'
import { useNews } from '@/composables/useNews'
import { getRuntimeConfig } from '@/types/runtime'
import type { BrandLocale } from '@/types/brand'
import type { NewsItem } from '@/types'
import NewsModal from '@/components/common/NewsModal.vue'
import { labels } from './controls'

const props = defineProps<{ heading: string; more: string; locale: BrandLocale }>()
const blog = (getRuntimeConfig().__WORDPRESS_API_URL__ || import.meta.env.VITE_WORDPRESS_API_URL || 'https://blog.hxgxonline.com').split('/wp-json/')[0]
const { news, loading } = useNews()
const current = ref<NewsItem | null>(null)
const open = ref(false)
function show(item: NewsItem) {
  current.value = item
  open.value = true
}
function date(value: string) {
  return new Date(value).toLocaleDateString(props.locale, { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <section id="news" class="tinted" aria-labelledby="news-heading" :aria-busy="loading">
    <div class="wrap">
      <div class="news-header">
        <h2 id="news-heading">{{ heading }}</h2>
        <a class="action-text" :href="blog" target="_blank" rel="noopener">{{ more }} <PhArrowUpRight /></a>
      </div>
      <button v-for="item in news?.slice(0, 4)" :key="item.id" class="news-item" @click="show(item)">
        <time :datetime="item.date">{{ date(item.date) }}</time>
        <span>{{ item.title }}</span>
        <PhArrowRight :size="24" />
      </button>
    </div>
    <NewsModal v-model="open" :news="current" :format-date="date" :close-label="labels[locale].close" />
  </section>
</template>

<style scoped lang="scss">
section { padding-block: clamp(42px, 5vw, 90px); }
.news-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
.news-header:has(+ button) { padding-bottom: 30px; }
.news-item {
  display: grid;
  grid-template-columns: 20% 1fr auto;
  align-items: center;
  gap: 20px;
  border-top: 1px solid var(--rule);
  width: 100%;
  text-align: left;
  padding-block: 26px;
  time { font-size: 14px; color: var(--quiet); }
  span { font: 600 clamp(18px, 1.6vw, 28px)/1.45 var(--display); }
  &:hover { color: var(--accent); }
}
@media (max-width: 620px) {
  .news-item { grid-template-columns: 1fr auto; gap: 6px 16px; }
  time { grid-column: 1/-1; }
}
</style>
