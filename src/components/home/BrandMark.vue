<script setup lang="ts">
import type { BrandId } from '@/types/brand'
import XiadingBrandLockup from '@/views/xiading/components/XiadingBrandLockup.vue'

defineProps<{ brand: BrandId; inverse?: boolean }>()
</script>

<template>
  <XiadingBrandLockup v-if="brand === 'xiading-rokid'" :inverse="inverse" />
  <span v-else-if="brand === 'mrpp'" class="rokid-mark" :class="{ inverse }">
    <img src="/images/rokid/rokid-logo-white.webp" alt="Rokid" width="400" height="122" />
    <span>AR 创作平台</span>
  </span>
  <img v-else-if="brand === 'xingkou'" class="star-mark" src="/logo/xingkou/LOGO.webp" width="643" height="259" alt="星扣智能" />
  <img v-else-if="brand === 'xiading-macau'" class="macau-mark" src="/logo/xiading/bar.webp" width="1024" height="274" alt="夏鼎科技" />
  <img v-else class="xr-mark" src="/logo/XRUGC/xrugc_logo.webp" width="480" height="166" alt="XR UGC" />
</template>

<style scoped>
img { display: block; height: auto; }
.xr-mark { width: clamp(89px, 8.7vw, 133px); }
.star-mark { width: clamp(91px, 10vw, 160px); }
.macau-mark { width: clamp(120px, 13.2vw, 206px); }
.rokid-mark { display: inline-flex; align-items: center; gap: 14px; font-size: 15px; font-weight: 600; white-space: nowrap; }
.rokid-mark img { width: 90px; filter: brightness(0); }
.rokid-mark.inverse img { filter: none; }
.rokid-mark span { border-left: 1px solid currentColor; padding-left: 14px; line-height: 1.2; }
@media (max-width: 550px) {
  .rokid-mark { gap: 9px; font-size: 12px; }
  .rokid-mark img { width: 69px; }
  .rokid-mark span { padding-left: 9px; }
}
@media (max-width: 360px) {
  .rokid-mark span { font-size: 11px; padding-left: 6px; }
  .rokid-mark img { width: 56px; }
}
</style>
