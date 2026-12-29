<script setup lang="ts">
import { PhArrowLeft, PhArrowRight } from '@phosphor-icons/vue'
import type { BrandLocale } from '@/types/brand'
import { labels, twoDigits } from './controls'

const index = defineModel<number>({ required: true })
const props = defineProps<{ count: number; locale: BrandLocale; caption?: string }>()
function move(step: number) {
  index.value = (index.value + step + props.count) % props.count
}
</script>

<template>
  <div v-if="count > 1" class="pager" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
    <div class="pager-state" aria-live="polite" aria-atomic="true">
      <span v-if="caption" class="slide-name">{{ caption }}</span>
      <span class="page-number">{{ twoDigits(index + 1) }}<span>/</span>{{ twoDigits(count) }}</span>
    </div>
    <button class="circle-action" :aria-label="labels[locale].prev" @click="move(-1)"><PhArrowLeft /></button>
    <button class="circle-action" :aria-label="labels[locale].next" @click="move(1)"><PhArrowRight /></button>
  </div>
</template>

<style scoped>
.pager, .pager-state, .page-number { display: flex; align-items: center; }
.pager { gap: 12px; }
.pager-state { margin-right: 14px; gap: 28px; }
.slide-name { font-size: clamp(15px, 1.22vw, 20px); font-weight: 600; letter-spacing: .055em; }
.page-number { flex: none; white-space: nowrap; font-size: clamp(14px, 1.1vw, 18px); font-weight: 600; gap: 10px; font-variant-numeric: tabular-nums; }
.page-number span { opacity: .6; }
@media (max-width: 760px) {
  .pager { gap: 10px; flex: 1; }
  .pager-state { flex: 1; gap: 15px; margin: 0 6px 0 0; }
  .page-number { font-size: 13px; gap: 6px; margin-left: auto; }
  .slide-name { font-size: 14px; letter-spacing: .01em; }
}
@media (max-width: 365px) {
  .pager, .pager-state { gap: 7px; }
  .pager-state { margin-right: 2px; }
  .page-number { font-size: 12px; gap: 4px; }
}
</style>
