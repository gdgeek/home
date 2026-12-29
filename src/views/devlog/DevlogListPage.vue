<script setup lang="ts">
import { computed } from 'vue'
import { PhArrowUpRight } from '@phosphor-icons/vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useBrand } from '@/composables/useBrand'
import { devlogEntries } from '@/services/devlog'
import DevlogLayout from './DevlogLayout.vue'

const route = useRoute()
const { t, locale } = useI18n({ useScope: 'global' })
const { brandId } = useBrand()
const artwork = {
  xrugc: 'xr-tide', mrpp: 'engine-light', xingkou: 'book-nature',
  'xiading-macau': 'macau-city', 'xiading-rokid': 'ocean',
}
const dates = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium' }))
</script>

<template>
  <DevlogLayout>
    <header class="journal-heading">
      <div>
        <span class="overline">{{ t('devlog.kicker') }}</span>
        <h1>{{ t('devlog.title') }}</h1>
        <p>{{ t('devlog.subtitle') }}</p>
      </div>
      <img :src="'/art/' + artwork[brandId] + '.webp'" alt="" />
    </header>

    <section v-if="devlogEntries.length" :aria-label="t('devlog.listLabel')">
      <article v-for="entry in devlogEntries" :key="entry.slug">
        <RouterLink :to="{ path: '/devlog/' + entry.slug, query: route.query }" class="entry">
          <time :datetime="entry.date">{{ dates.format(new Date(entry.date + 'T00:00:00')) }}</time>
          <div>
            <h2>{{ entry.title }}</h2>
            <p>{{ entry.excerpt }}</p>
            <span v-if="entry.tags.length" class="tags">{{ entry.tags.join('　/　') }}</span>
          </div>
          <span class="circle-action"><PhArrowUpRight /></span>
        </RouterLink>
      </article>
    </section>

    <section v-else class="block">
      <h2>{{ t('devlog.emptyTitle') }}</h2>
      <p>{{ t('devlog.emptyBody') }}</p>
    </section>
  </DevlogLayout>
</template>

<style lang="scss" scoped>
.journal-heading {
  display: grid;
  grid-template-columns: 1fr 40%;
  align-items: center;
  gap: 5vw;
  padding-block: clamp(46px, 5vw, 90px);
  img { width: 100%; aspect-ratio: 2.17; object-fit: cover; border-radius: var(--radius); }
}
h1 { font: 650 clamp(44px, 5.75vw, 96px)/1.09 var(--display); letter-spacing: -.05em; text-wrap: balance; }
p { margin-top: 17px; color: var(--quiet); font-size: clamp(16px, 1.25vw, 21px); max-width: 48ch; }
.entry {
  display: grid;
  grid-template-columns: minmax(145px, 19%) minmax(0, 1fr) auto;
  gap: clamp(26px, 4vw, 76px);
  align-items: start;
  border-top: 1px solid var(--rule);
  padding-block: clamp(30px, 3.5vw, 60px);
  time { padding-top: 5px; color: var(--accent); font-weight: 650; font-variant-numeric: tabular-nums; }
  h2 { font-size: clamp(23px, 2.1vw, 35px); line-height: 1.35; letter-spacing: -.025em; text-wrap: pretty; }
  p { max-width: 50em; font-size: 16px; margin-block: 12px 18px; line-height: 1.8; }
  .tags { font-size: 13px; font-weight: 550; color: var(--quiet); }
  &:hover, &:focus-visible {
    h2 { color: var(--accent); }
    .circle-action { color: var(--paper); background: var(--ink); border-color: var(--ink); }
  }
}
@media (max-width: 760px) {
  .journal-heading { grid-template-columns: 1fr; gap: 28px; padding-block: 42px 28px; }
  .journal-heading img { aspect-ratio: 2.65; object-position: 50% 40%; }
  .entry {
    grid-template-columns: 1fr auto;
    gap: 8px;
    align-items: center;
    padding-block: 24px 32px;
    time { font-size: 14px; padding-top: 0; }
    div { grid-row: 2; grid-column: 1/-1; }
    p { font-size: 15px; }
    .circle-action { width: 34px; height: 34px; }
  }
}
</style>
