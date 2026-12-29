<script setup lang="ts">
import { ref } from 'vue'
import { PhArrowDown, PhArrowRight, PhArrowUpRight } from '@phosphor-icons/vue'
import type { BrandHeroConfig, BrandLocale } from '@/types/brand'
import { labels } from './controls'
import SlideControls from './SlideControls.vue'

const props = defineProps<{
  locale: BrandLocale
  eyebrow: string
  copy: Pick<BrandHeroConfig, 'title' | 'subtitle' | 'primaryButtonText' | 'secondaryButtonText'>
  target: string
  nextSection: string
  slides: { art: string; title: string }[]
}>()
defineEmits<{ login: [] }>()
const active = ref(0)
let start: Touch | undefined
function swipe(event: TouchEvent) {
  const end = event.changedTouches[0]
  if (!start || !end) return
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.6) {
    active.value = (active.value + (dx > 0 ? -1 : 1) + props.slides.length) % props.slides.length
  }
  start = undefined
}
</script>

<template>
  <section id="top" class="cover" aria-labelledby="cover-title"
    @touchstart.passive="start = $event.touches[0]" @touchend.passive="swipe">
    <div class="cover-media" aria-hidden="true">
      <Transition name="scene">
        <img :key="slides[active].art" :src="'/art/' + slides[active].art + '.webp'"
          alt="" fetchpriority="high" draggable="false" />
      </Transition>
    </div>
    <div class="cover-body wrap">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1 id="cover-title"><span v-for="line in copy.title.split('\n')" :key="line">{{ line }}</span></h1>
      <p class="summary xd-hero__desc">{{ copy.subtitle }}</p>
      <div class="cover-actions">
        <button class="pill" @click="$emit('login')">{{ copy.primaryButtonText }} <PhArrowRight /></button>
        <a class="action-text" :href="target">{{ copy.secondaryButtonText }} <PhArrowUpRight /></a>
      </div>
    </div>
    <div class="cover-foot wrap">
      <a :href="nextSection" class="scroll-cue">
        <span class="circle-action"><PhArrowDown /></span>{{ labels[locale].scroll }}
      </a>
      <SlideControls v-model="active" :count="slides.length" :locale="locale" :caption="slides[active].title" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.cover {
  --foot-height: clamp(88px, 7.4vw, 135px);
  isolation: isolate;
  display: grid;
  position: relative;
  grid-template-rows: 1fr var(--foot-height);
  min-height: max(55vw, min(100svh, 68vw));
  padding-top: var(--mast-height);
  color: var(--hero-ink);
  background: var(--mast-bg);
}
.cover-media {
  z-index: -1;
  position: absolute;
  inset: 0;
  overflow: hidden;
  img { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: 50% 38%; }
}
.scene-enter-active, .scene-leave-active { transition: opacity .55s; }
.scene-enter-from, .scene-leave-to { opacity: 0; }
.cover-body { align-self: center; padding-block: 55px 40px; }
.eyebrow {
  margin-bottom: clamp(22px, 2vw, 42px);
  font-size: clamp(15px, 1.25vw, 22px);
  font-weight: 650;
  letter-spacing: .1em;
  line-height: 1.5;
}
h1 {
  font-family: var(--display);
  font-size: clamp(62px, 6.2vw, 112px);
  font-weight: 680;
  letter-spacing: -.035em;
  line-height: 1.18;
  span { display: block; }
}
.summary {
  margin-top: clamp(22px, 2vw, 34px);
  font-size: clamp(16px, 1.4vw, 23px);
  font-weight: 450;
  width: min(34vw, 27em);
  line-height: 1.78;
  text-wrap: pretty;
  opacity: .91;
}
.cover-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px clamp(26px, 2.85vw, 56px);
  margin-top: clamp(28px, 2.7vw, 46px);
  .pill { background: var(--hero-btn); color: var(--hero-btn-text); }
}
.cover-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: clamp(16px, 2vw, 38px);
}
.scroll-cue { display: flex; align-items: center; gap: 14px; font-weight: 550; font-size: clamp(14px, 1.18vw, 19px); }
.scroll-cue .circle-action { width: 40px; height: 40px; }
.scroll-cue svg { width: 18px; }
.scroll-cue:hover span { transform: translateY(4px); }

[data-brand="xingkou"] {
  .eyebrow, .action-text, h1 span + span { color: var(--hero-btn); }
  .eyebrow { font-size: clamp(17px, 1.6vw, 27px); letter-spacing: .055em; }
  @media (min-width: 1041px) {
    .cover-body { padding-block: clamp(78px, 7vw, 130px) 30px; }
    .eyebrow {
      width: fit-content;
      padding-bottom: clamp(18px, 1.9vw, 34px);
      position: relative;
      &::after { content: ''; position: absolute; left: 0; bottom: 0; border-bottom: .19em solid; width: 2.75em; }
    }
    h1 { -webkit-text-stroke: .016em; }
  }
  h1 { font-size: clamp(70px, 7.48vw, 135px); font-weight: 800; line-height: 1.15; }
  .summary { width: min(32vw, 22em); font-size: clamp(16px, 1.3vw, 22px); }
}
[data-brand="xiading-macau"] {
  .eyebrow, .action-text { color: var(--accent); font-family: var(--display); font-weight: 700; }
  .eyebrow { letter-spacing: .085em; font-size: clamp(16px, 1.42vw, 26px); }
  h1 { font-size: clamp(52px, 5.92vw, 110px); font-weight: 750; line-height: 1.25; }
  .summary { width: min(36vw, 23em); }
  @media (min-width: 1041px) {
    .eyebrow { display: flex; align-items: center; gap: 18px; }
    .eyebrow::after { content: ''; width: 5.2em; border-top: 1px solid; }
    .cover-body { padding-block: 48px 60px; }
    .cover-media {
      mask-image: linear-gradient(black calc(100% - 1.6 * var(--foot-height)), #0004 calc(100% - .68 * var(--foot-height)), transparent);
    }
    h1 { -webkit-text-stroke: .008em; }
    .action-text {
      background: #fcf8f0df;
      box-shadow: 0 0 1em .5em #fcf8f0eb;
      padding-inline: .35em;
    }
  }
  .cover-foot :deep(.pager) {
    text-shadow: 0 0 10px #fff;
    .pager-state { flex-direction: row-reverse; }
    .circle-action { background: #fffaf38a; }
  }
  .cover-foot :deep(.slide-name) { font: bold clamp(16px, 1.2vw, 20px) var(--display); }
}
[data-brand="xrugc"] {
  .eyebrow { font-size: clamp(12px, 1.1vw, 18px); letter-spacing: .32em; text-transform: uppercase; }
  .summary { width: min(40vw, 26em); font-size: clamp(17px, 1.58vw, 26px); line-height: 1.5; white-space: pre-line; }
  h1:lang(en) {
    font-size: clamp(80px, 7.32vw, 140px);
    font-weight: 550; letter-spacing: -.052em; word-spacing: .035em; line-height: 1;
    span + span { font: italic 400 1.2em/.88 var(--italic); letter-spacing: .004em; }
  }
  @media (min-width: 1041px) {
    .cover-body { padding-block: 40px 58px; }
    .summary { margin-top: 1.8vw; line-height: 1.4; }
    .cover-actions { margin-top: 2.5vw; }
    .cover-media { mask-image: linear-gradient(black 72%, #000a); }
  }
  h1:lang(th) { font-size: 5.3vw; line-height: 1.21; letter-spacing: 0; }
  .cover-foot :deep(.slide-name:lang(en)) { font: italic 400 clamp(22px, 1.87vw, 32px) var(--italic); letter-spacing: .025em; }
  .cover-foot :deep(.pager) { text-shadow: 0 1px 6px #03101f; }
}
[data-brand="xiading-rokid"] {
  .eyebrow { color: var(--hero-btn); }
  h1 { font-size: clamp(56px, 5.45vw, 108px); }
  .cover-media img { object-position: 52% 12%; }
  @media (min-width: 761px) {
    .cover-media { top: 5%; mask-image: linear-gradient(transparent, black 16%); }
  }
}
[data-brand="mrpp"] {
  .eyebrow { color: var(--hero-btn); }
  h1 { font-size: clamp(58px, 5.75vw, 108px); }
  .summary { color: #dddde1; }
}
@media (min-width: 1041px) and (min-aspect-ratio: 5/3) {
  [data-brand="xingkou"] .cover-body { padding-block: 3.8vw 14px; }
}
@media (min-width: 1041px) and (max-width: 1199px) {
  [data-brand="xingkou"] {
    .cover-body { padding-block: 32px 12px; }
    .summary { width: 34vw; }
    .cover-actions { margin-top: 23px; }
    .eyebrow { margin-bottom: 18px; padding-bottom: 16px; }
  }
  [data-brand="xiading-macau"] .cover-body { padding-block: 32px 36px; }
}
@media (min-width: 1850px) {
  .cover { min-height: min(62vw, max(100svh, 1010px)); }
  .cover-media { width: min(100%, 2080px); margin-inline: auto; }
  .cover-media img { mask-image: linear-gradient(to right, transparent, black 9%, black 92%, transparent); }
}
@media (min-width: 761px) and (max-width: 1040px) {
  .cover { --foot-height: 84px; }
  .cover-body { padding-block: 38px 22px; }
  [data-brand="xingkou"] .cover-media,
  [data-brand="xiading-macau"] .cover-media,
  [data-brand="mrpp"] .cover-media {
    top: 6%;
    bottom: 7%;
    mask-image: linear-gradient(transparent, black 10%, black 92%, transparent);
    img { object-position: 22% center; }
  }
  [data-brand="xiading-macau"] .cover-media img { object-position: 4% center; }
  [data-brand="xiading-macau"] .cover .summary { width: 32vw; }
  [data-brand="xiading-macau"] .cover .action-text { background: #fcf8f0df; padding-inline: 9px; }
  [data-brand="xiading-macau"] .cover-foot :deep(.pager-state) { gap: 18px; }
  .cover h1 { font-size: 5.8vw; }
  [data-brand="xingkou"] .cover .summary { font-size: 15px; }
  [data-brand="xingkou"] h1 { font-size: 7vw; }
  [data-brand="xrugc"] h1:lang(en) { font-size: 7.8vw; }
  .cover .summary { font-size: 15px; max-width: 39vw; }
  .cover-actions { gap: 16px; }
  .cover-actions .pill, .cover-actions .action-text { font-size: 14px; min-height: 46px; }
  .cover-actions .pill { padding-inline: 18px; }
}
// Landscape tablets and desktop split views need room for both actions above the fold.
@media (min-width: 761px) and (min-aspect-ratio: 2/1) and (max-height: 1000px) {
  .cover {
    --foot-height: clamp(58px, 12svh, 104px);
    min-height: 100svh;
  }
  [data-brand] .cover .cover-media {
    width: min(100%, 187svh);
    inset: 0 max(0px, (100% - 1990px) / 2) 0 auto;
    mask-image: linear-gradient(to right, transparent, black 34%),
                linear-gradient(transparent, black 22%, black 80%, #0009);
    mask-composite: intersect;
    img { object-position: right center; }
  }
  [data-brand="xrugc"] .cover .cover-media img { object-position: right top; }
  [data-brand="xiading-rokid"] .cover .cover-media {
    top: 8%;
    img { object-position: right top; }
  }
  [data-brand="xingkou"] .cover .cover-media,
  [data-brand="mrpp"] .cover .cover-media {
    width: min(100%, 172svh);
    right: clamp(0px, calc(20vw - 40svh), 12vw);
    mask-image: linear-gradient(to right, transparent, black 29%, black 97%, transparent),
                linear-gradient(transparent, black 18%, black 91%, transparent);
  }
  [data-brand="xiading-macau"] .cover .cover-media {
    mask-image: linear-gradient(to right, transparent, black 34%),
                linear-gradient(transparent, black 18%, black 74%, transparent);
    img { object-position: right 14%; }
  }
  [data-brand] .cover .cover-body { padding-block: 1.6svh; }
  [data-brand] .cover .eyebrow {
    font-size: clamp(12px, 2.65svh, 21px);
    margin-bottom: 2.5svh;
    padding-bottom: 0;
    &::after { display: none; }
  }
  [data-brand] .cover h1 { font-size: clamp(41px, 11.4svh, 104px); }
  [data-brand="xrugc"] .cover h1:lang(en) { font-size: clamp(48px, 13.6svh, 125px); }
  [data-brand="xingkou"] .cover h1 { font-size: clamp(44px, 12.4svh, 120px); }
  [data-brand] .cover .summary {
    width: min(41vw, 26em);
    font-size: clamp(15px, 2.8svh, 22px);
    margin-top: 2.5svh;
    line-height: 1.55;
  }
  [data-brand] .cover .cover-actions { margin-top: 3.4svh; }
  .cover .cover-foot { padding-bottom: 1.2svh; }
  .cover-actions :is(.pill,.action-text) {
    font-size: clamp(14px, 2.8svh, 20px);
    min-height: clamp(44px, 8svh, 62px);
  }
}
@media (max-width: 760px) {
  .cover {
    grid-template-rows: auto 1fr 74px;
    min-height: min(100svh, 960px, calc(494px + 92vw));
    padding-top: var(--mast-height);
  }
  .cover .cover-media {
    position: relative;
    grid-row: 2;
    min-height: min(82vw, 510px);
    mask-image: linear-gradient(transparent, #000 11%, #000 88%, transparent);
    img { object-position: 100% 50%; }
  }
  .cover-body { grid-row: 1; padding-block: clamp(38px, 5.8vh, 66px) 0; }
  [data-brand="xiading-rokid"] .cover .cover-media img { object-position: 90% center; }
  [data-brand="xiading-macau"] .cover .cover-foot :deep(.pager-state) { flex-direction: row; }
  [data-brand="xiading-macau"] .cover-foot :deep(.slide-name) { font-size: 14px; }
  .cover .eyebrow { font-size: 14px; margin-bottom: 14px; }
  .cover h1 { font-size: clamp(43px, 10.9vw, 73px); line-height: 1.17; }
  .cover .summary { margin-top: 18px; width: min(100%, 30em); font-size: 15px; line-height: 1.65; }
  .cover-actions { gap: 10px 22px; margin-top: 22px; }
  .cover-foot { grid-row: 3; padding-bottom: 10px; }
  .cover-foot:has(.pager) .scroll-cue { display: none; }
  [data-brand="xingkou"] .cover h1 { font-size: clamp(55px, 13vw, 78px); }
  [data-brand="xiading-macau"] .cover h1 { font-size: clamp(38px, 10.95vw, 67px); }
  [data-brand="xrugc"] {
    .cover .eyebrow { font-size: 11px; letter-spacing: .23em; }
    .cover h1:lang(en) { font-size: clamp(54px, 14.5vw, 84px); line-height: 1; }
    .cover h1:lang(th) { font-size: 11.8vw; }
    .cover-media img { object-position: 95% 45%; }
    .cover .summary { white-space: normal; }
  }
}
@media (max-width: 380px) {
  .cover-actions { gap: 8px 14px; }
  .cover-actions .pill, .cover-actions .action-text { font-size: 14px; }
  [data-brand="xrugc"] .cover-actions .pill { padding-inline: 14px; gap: 6px; }
  [data-brand="xrugc"] .cover-actions .action-text { gap: 3px; }
  [data-brand="xrugc"] .cover-actions { gap: 7px 10px; }
}
@media (max-width: 365px) {
  [data-brand="xrugc"] .cover .cover-foot :deep(.slide-name:lang(en)) { font-size: 19px; letter-spacing: 0; }
  [data-brand="xiading-macau"] .cover .cover-foot :deep(.slide-name) { font-size: 13px; }
}
</style>
