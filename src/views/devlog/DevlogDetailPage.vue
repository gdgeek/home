<script setup lang="ts">
import { computed } from 'vue'
import DOMPurify from 'dompurify'
import { PhArrowLeft } from '@phosphor-icons/vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getDevlogEntry } from '@/services/devlog'
import DevlogLayout from './DevlogLayout.vue'

const route = useRoute()
const { t, locale } = useI18n({ useScope: 'global' })
const entry = computed(() => getDevlogEntry(String(route.params.slug ?? '')))
const sanitizedHtml = computed(() => entry.value ? DOMPurify.sanitize(entry.value.html) : '')
const date = computed(() => entry.value
  ? new Date(entry.value.date + 'T00:00:00').toLocaleDateString(locale.value, { dateStyle: 'long' })
  : '')
</script>

<template>
  <DevlogLayout :title="entry?.title || t('devlog.notFoundTitle')">
    <article>
      <RouterLink class="back" :to="{ path: '/devlog', query: route.query }">
        <PhArrowLeft :size="18" />{{ t('devlog.backList') }}
      </RouterLink>
      <template v-if="entry">
        <header>
          <time :datetime="entry.date">{{ date }}</time>
          <h1>{{ entry.title }}</h1>
          <p v-if="entry.tags.length">{{ entry.tags.join('　/　') }}</p>
        </header>
        <div class="prose" v-html="sanitizedHtml"></div>
        <footer>{{ t('devlog.sourceLabel') }} {{ entry.source }}</footer>
      </template>
      <template v-else>
        <h1>{{ t('devlog.notFoundTitle') }}</h1>
        <p>{{ t('devlog.notFoundBody') }}</p>
      </template>
    </article>
  </DevlogLayout>
</template>

<style lang="scss" scoped>
article { max-width: 780px; margin: clamp(26px, 4vw, 82px) auto 0; }
.back {
  display: inline-flex;
  gap: 9px;
  align-items: center;
  font-size: 15px;
  font-weight: 650;
  min-height: 44px;
  margin-bottom: clamp(30px, 4vw, 76px);
  &:hover { text-decoration: underline; text-underline-offset: 6px; }
}
header { margin-bottom: 36px; padding-bottom: 30px; border-bottom: 1px solid var(--rule); }
h1 { font: 670 clamp(32px, 3.35vw, 56px)/1.28 var(--display); letter-spacing: -.04em; margin: 14px 0 22px; text-wrap: pretty; }
time { font-weight: 650; color: var(--accent); }
p, footer { color: var(--quiet); font-size: 14px; }
footer { margin-top: 46px; padding-top: 24px; border-top: 1px solid var(--rule); }
</style>
