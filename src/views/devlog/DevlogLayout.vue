<script setup lang="ts">
import { onBeforeUnmount, watchEffect } from 'vue'
import { PhArrowLeft } from '@phosphor-icons/vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BrandMark from '@/components/home/BrandMark.vue'
import { useBrand } from '@/composables/useBrand'
import { useLocaleRoute } from '@/composables/useLocaleRoute'

const props = defineProps<{ title?: string }>()
const route = useRoute()
const { t } = useI18n({ useScope: 'global' })
const { brandId, brandName, locale } = useBrand()
useLocaleRoute(locale.value)

watchEffect(() => {
  document.title = [props.title || t('devlog.title'), brandName.value].join(' · ')
})
onBeforeUnmount(() => { document.title = brandName.value })
</script>

<template>
  <div class="home journal" :data-brand="brandId">
    <nav class="wrap" :aria-label="t('devlog.detailNavLabel')">
      <RouterLink :to="{ path: '/', query: route.query }" :aria-label="brandName">
        <BrandMark :brand="brandId" />
      </RouterLink>
      <RouterLink :to="{ path: '/', query: route.query }">
        <PhArrowLeft :size="19" />{{ t('devlog.backHome') }}
      </RouterLink>
    </nav>
    <main class="wrap"><slot /></main>
  </div>
</template>

<style scoped lang="scss">
.journal {
  min-height: 100svh;
  padding-bottom: var(--space);
  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: var(--mast-height);
    border-bottom: 1px solid var(--rule);
    gap: 18px;
  }
  a {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
    font-size: 14px;
    font-weight: 650;
    &:hover { color: var(--accent); }
  }
}
</style>
