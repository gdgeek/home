<script setup lang="ts">
import { ref } from 'vue'
import { PhArrowLeft, PhArrowRight } from '@phosphor-icons/vue'
import type { BrandLocale } from '@/types/brand'
import { labels, twoDigits } from './controls'

defineProps<{
  tag: string
  heading: string
  scenes: { title: string; desc: string; image: string }[]
  locale: BrandLocale
}>()
const track = ref<HTMLElement>()
function shift(direction: 1 | -1) {
  const el = track.value
  if (!el || el.children.length < 2) return
  const span = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
  const end = el.scrollWidth - el.clientWidth
  let left = el.scrollLeft + span * direction
  if (direction === 1 && el.scrollLeft >= end - 2) left = 0
  if (direction === -1 && el.scrollLeft < 2) left = end
  el.scrollTo({ left })
}
</script>

<template>
  <section id="scenes" class="block tinted" aria-labelledby="scenes-heading">
    <div class="wrap">
      <p class="overline">{{ tag }}</p>
      <div class="gallery-heading">
        <h2 id="scenes-heading">{{ heading }}</h2>
        <div class="gallery-controls">
          <button class="circle-action" :aria-label="labels[locale].prev" @click="shift(-1)"><PhArrowLeft /></button>
          <button class="circle-action" :aria-label="labels[locale].next" @click="shift(1)"><PhArrowRight /></button>
        </div>
      </div>
      <div ref="track" class="gallery" tabindex="0" role="group" :aria-label="tag"
        @keydown.left.prevent="shift(-1)" @keydown.right.prevent="shift(1)">
        <article v-for="(scene, i) in scenes" :key="scene.title">
          <figure><img :src="scene.image" alt="" loading="lazy" /></figure>
          <h3><span>{{ twoDigits(i + 1) }}</span>{{ scene.title }}</h3>
          <p>{{ scene.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.gallery-heading, .gallery-controls { display: flex; align-items: center; gap: 12px; }
.gallery-heading { justify-content: space-between; margin-bottom: clamp(28px, 3.7vw, 64px); }
.gallery {
  --gap: clamp(18px, 2vw, 36px);
  display: grid;
  gap: var(--gap);
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - var(--gap) * 2) / 3);
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .gallery { scroll-behavior: smooth; }
}
article { scroll-snap-align: start; }
figure { overflow: hidden; border-radius: var(--radius); }
img { display: block; width: 100%; aspect-ratio: 4/3; object-fit: cover; transition: transform .6s; }
article:hover img { transform: scale(1.035); }
h3 {
  display: flex; align-items: center; gap: 15px;
  font: 650 clamp(21px, 1.8vw, 32px)/1.35 var(--display);
  margin-block: 24px 12px;
  span { color: var(--accent); font: 650 13px var(--sans); }
}
p { color: var(--quiet); text-wrap: pretty; line-height: 1.75; }
@media (max-width: 960px) {
  .gallery { grid-auto-columns: calc((100% - var(--gap)) / 2); }
}
@media (max-width: 670px) {
  .gallery { grid-auto-columns: 88%; margin-right: calc(-1 * var(--gutter)); padding-right: var(--gutter); scroll-padding-right: var(--gutter); }
  .gallery-heading { align-items: end; }
  .gallery-controls { gap: 7px; }
  h3 { margin-block: 18px 8px; }
  p { font-size: 15px; }
}
</style>
