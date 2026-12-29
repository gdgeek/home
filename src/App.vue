<script setup lang="ts">
import { onMounted, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useBrand } from '@/composables/useBrand'

const { theme, brandName, brandId } = useBrand()
const { locale } = useI18n({ useScope: 'global' })

watchEffect(() => {
  document.documentElement.lang = locale.value
})

onMounted(() => {
  const root = document.documentElement
  root.dataset.brand = brandId.value
  root.style.setProperty('--brand-primary-color', theme.value.primaryColor)
  root.style.setProperty('--brand-secondary-color', theme.value.secondaryColor)
  root.style.setProperty('--brand-cta-color', theme.value.ctaColor)
  root.style.setProperty('--brand-background-color', theme.value.backgroundColor)
  root.style.setProperty('--brand-text-color', theme.value.textColor)
  document.title = brandName.value

  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (favicon) {
    favicon.href = theme.value.faviconPath
    const ext = favicon.href.split('.').pop()
    favicon.type = ext === 'svg' ? 'image/svg+xml' : 'image/' + ext
  }
})
</script>

<template>
  <router-view />
</template>
