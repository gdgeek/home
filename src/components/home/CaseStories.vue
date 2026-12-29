<script setup lang="ts">
import { ref } from 'vue'
import { PhQuotes } from '@phosphor-icons/vue'
import type { BrandLocale } from '@/types/brand'
import SlideControls from './SlideControls.vue'

defineProps<{
  tag: string
  heading: string
  locale: BrandLocale
  stories: { org: string; quote: string; person: string; role: string }[]
}>()
const active = ref(0)
</script>

<template>
  <section id="cases" class="block wrap" aria-labelledby="cases-heading">
    <div class="story-layout">
      <div class="story-intro">
        <div>
          <p class="overline">{{ tag }}</p>
          <h2 id="cases-heading">{{ heading }}</h2>
        </div>
        <SlideControls v-model="active" :count="stories.length" :locale="locale" />
      </div>
      <figure aria-live="polite">
        <PhQuotes weight="fill" :size="46" aria-hidden="true" />
        <blockquote>{{ stories[active].quote }}</blockquote>
        <figcaption>
          <strong>{{ stories[active].org }}</strong>
          <span>{{ stories[active].person }} · {{ stories[active].role }}</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.story-layout { display: grid; grid-template-columns: 1fr 1.6fr; gap: 8vw; }
.story-intro { display: flex; flex-direction: column; gap: 36px; justify-content: space-between; }
figure { border-left: 1px solid var(--rule); padding-left: 7vw; }
figure svg { color: var(--accent); }
blockquote { font: 500 clamp(24px, 2.3vw, 42px)/1.45 var(--display); margin-block: 22px 48px; text-wrap: pretty; }
blockquote:lang(en) { letter-spacing: -.026em; }
figcaption { display: grid; gap: 5px; font-size: 17px; }
figcaption span { font-size: 14px; color: var(--quiet); }
@media (max-width: 760px) {
  .story-layout { display: flex; flex-direction: column; gap: 25px; }
  .story-intro { display: contents; }
  .pager { order: 3; }
  figure { padding-left: 0; border: 0; }
  blockquote { margin-block: 14px 25px; }
  figure svg { width: 36px; height: 36px; }
}
</style>
