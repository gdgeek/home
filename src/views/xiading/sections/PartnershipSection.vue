<script setup lang="ts">
import { PhArrowDown } from '@phosphor-icons/vue'
import XiadingBrandLockup from '../components/XiadingBrandLockup.vue'
</script>

<template>
  <section id="partnership" class="tinted block" aria-labelledby="partnership-heading">
    <div class="wrap partnership">
      <div>
        <XiadingBrandLockup />
        <h2 id="partnership-heading">從螢幕上的創作，<br />到眼前的課堂。</h2>
        <p>教師在夏鼎平台搭建場景、設計互動。學生戴上 Rokid AR 眼鏡，在課室裡觀察模型，和同學協作，再把所見投放到大屏幕上分享。</p>
        <a href="#features" class="action-text">探索平台功能 <PhArrowDown /></a>
      </div>
      <img class="glasses" src="/ar2026/assets/rokid-ar-glasses.webp" alt="Rokid AR 眼鏡與控制器" loading="lazy" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.partnership { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: center; }
.glasses { width: min(100%, 440px); justify-self: center; }
h2 { margin-block: 32px 20px; }
p { color: var(--quiet); line-height: 1.9; max-width: 29em; }
.partnership a { margin-top: 24px; color: var(--accent); }
@media (max-width: 760px) {
  .partnership { grid-template-columns: 1fr; }
  .glasses { width: min(84%, 360px); }
}
</style>
