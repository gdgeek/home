<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { PhArrowRight, PhArrowUp, PhArrowUpRight, PhList, PhX } from '@phosphor-icons/vue'
import { getBrandConfig } from '@/config/brandRegistry'
import LoginModal from '@/components/common/LoginModal.vue'
import type { BrandId, BrandLocale } from '@/types/brand'
import { getRuntimeConfig } from '@/types/runtime'
import { labels } from './controls'
import type { NavigationItem } from './links'
import BrandMark from './BrandMark.vue'
import NavigationLinks from './NavigationLinks.vue'

const props = defineProps<{
  brand: BrandId
  locale: BrandLocale
  links: NavigationItem[]
  login: string
  action: string
  closing: string
  inverse?: boolean
  dark?: boolean
}>()

const config = computed(() => getBrandConfig(props.brand)!)
const footer = computed(() => config.value.footer)
const version = getRuntimeConfig().__APP_VERSION__ ?? 'dev'
const header = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()
const menuOpen = ref(false)
const scrolled = ref(false)
const loginOpen = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 28 }
function onOutside(event: Event) {
  if (!header.value?.contains(event.target as Node)) menuOpen.value = false
}
function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  toggle.value?.focus()
}
function openLogin() {
  closeMenu()
  loginOpen.value = true
}
function resetMenu() {
  if (window.innerWidth > 1040) menuOpen.value = false
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', resetMenu)
  document.addEventListener('pointerdown', onOutside)
  document.addEventListener('focusin', onOutside)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', resetMenu)
  document.removeEventListener('pointerdown', onOutside)
  document.removeEventListener('focusin', onOutside)
})
</script>

<template>
  <div class="home" :data-brand="brand" :lang="locale" :class="{ 'dark-page': dark, 'inverse-hero': inverse }">
    <header ref="header" class="mast xd-nav" :class="{ solid: scrolled || menuOpen }" @keydown.esc="closeMenu">
      <div class="mast-inner wrap">
        <a href="#top" class="brand-home" :aria-label="config.name" @click="menuOpen = false">
          <BrandMark :brand="brand" :inverse="inverse" />
        </a>
        <nav class="mast-nav mu-nav__links" :aria-label="labels[locale].menu">
          <NavigationLinks :items="links" />
        </nav>
        <div class="mast-actions">
          <slot name="tools" :close-menu="closeMenu" />
          <button class="nav-login" @click="openLogin">{{ login }}</button>
          <button ref="toggle" class="menu-switch mu-nav__hamburger xd-nav__hamburger"
            aria-controls="mobile-navigation" :aria-expanded="menuOpen" :aria-label="labels[locale].menu"
            @click="menuOpen = !menuOpen">
            <PhX v-if="menuOpen" :size="24" /><PhList v-else :size="24" />
          </button>
        </div>
      </div>
      <div v-if="menuOpen" id="mobile-navigation" class="mobile-panel mu-nav__mobile xd-nav__mobile">
        <nav class="wrap mu-nav__mobile-links" :aria-label="labels[locale].menu">
          <NavigationLinks :items="links" @navigate="menuOpen = false" />
          <button class="pill" @click="openLogin">{{ action }} <PhArrowRight /></button>
        </nav>
      </div>
    </header>

    <main>
      <slot :open-login="openLogin" />
      <section class="closing xd-cta">
        <div class="wrap closing-row">
          <div>
            <h2>{{ closing }}</h2>
            <slot name="closing" />
          </div>
          <button class="pill" @click="openLogin">{{ action }} <PhArrowRight /></button>
        </div>
      </section>
    </main>

    <footer class="home-footer">
      <div class="wrap">
        <div class="foot-row">
          <a href="#top" :aria-label="config.name"><BrandMark :brand="brand" :inverse="dark" /></a>
          <nav><NavigationLinks :items="links" /></nav>
          <a href="#top" class="circle-action" :aria-label="labels[locale].top"><PhArrowUp /></a>
        </div>
        <slot name="credits" />
        <div class="foot-meta">
          <span>{{ footer.copyright }}</span>
          <a v-if="footer.contactInfo.email" :href="'mailto:' + footer.contactInfo.email">{{ footer.contactInfo.email }}</a>
          <a v-if="brand === 'xiading-rokid'" href="https://www.rokid.com/" target="_blank" rel="noopener noreferrer">
            Rokid 官網 <PhArrowUpRight />
          </a>
          <span class="app-version" aria-label="Application version">v{{ version }}</span>
        </div>
      </div>
    </footer>
    <LoginModal v-model="loginOpen" />
  </div>
</template>

<style lang="scss" scoped>
.mast {
  position: fixed;
  inset: 0 0 auto;
  z-index: 40;
  color: var(--hero-ink);
  transition: background .25s;
  &.solid {
    background: color-mix(in srgb, var(--mast-bg) 94%, transparent);
    backdrop-filter: blur(20px);
  }
}
.mast-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  min-height: var(--mast-height);
  border-bottom: 1px solid color-mix(in srgb, currentColor 24%, transparent);
}
.brand-home { justify-self: start; display: flex; align-items: center; }
.mast-nav, .mast-actions, .foot-row nav {
  display: flex;
  align-items: center;
  gap: clamp(22px, 2.9vw, 58px);
  font-size: clamp(14px, 1.29vw, 21px);
  font-weight: 600;
}
.mast-nav :deep(a), .foot-row :deep(nav a) {
  white-space: nowrap;
  &:hover { text-decoration: underline; text-underline-offset: 7px; }
}
.mast-inner { column-gap: 20px; }
[data-brand="xiading-macau"] .mast-nav { font-family: var(--display); }
.mast-actions { justify-self: end; gap: clamp(18px, 2.2vw, 36px); }
.nav-login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  padding-inline: clamp(22px, 1.9vw, 32px);
  min-height: clamp(40px, 2.8vw, 48px);
  font-size: clamp(14px, 1.19vw, 19px);
  border-radius: 99px;
  background: var(--nav-button, var(--hero-ink));
  color: var(--mast-bg);
  transition: transform .25s;
  &:hover { transform: translateY(-2px); }
}
.menu-switch, .mobile-panel { display: none; }
.closing {
  background: var(--closing-bg);
  color: var(--closing-ink, #fff);
  padding-block: clamp(64px, 8vw, 136px);
  .pill { background: var(--closing-ink, #fff); color: var(--closing-bg); }
  h2 { max-width: 21ch; font-family: var(--display); font-size: clamp(36px, 4.6vw, 84px); }
}
.closing-row, .foot-row, .foot-meta { display: flex; justify-content: space-between; align-items: center; gap: 28px; }
.home-footer { padding-top: 25px; background: var(--paper); }
.foot-row {
  padding-block: 34px 55px;
  nav { gap: 28px; font-size: 14px; }
}
.foot-meta {
  justify-content: start;
  border-top: 1px solid var(--rule);
  padding-block: 25px;
  font-size: 13px;
  color: var(--quiet);
  a:hover { text-decoration: underline; }
  svg { vertical-align: middle; }
}
.app-version { margin-left: auto; font-size: 11px; font-variant-numeric: tabular-nums; }
@media (max-width: 1040px) {
  .mast-inner { display: flex; justify-content: space-between; column-gap: 6px; }
  .mast-nav { display: none; }
  .menu-switch { display: grid; place-items: center; width: 40px; height: 44px; margin-right: -8px; }
  .mast-actions { gap: 14px; }
  .mobile-panel {
    display: block;
    max-height: calc(100dvh - var(--mast-height));
    overflow-y: auto;
    background: var(--mast-bg);
    box-shadow: 0 18px 30px #091a3014;
    nav { display: grid; padding-block: 10px 30px; }
    :deep(a) { padding-block: 15px; border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent); }
    .pill { margin-top: 25px; color: var(--hero-btn-text); background: var(--hero-btn); }
  }
  .foot-row { flex-wrap: wrap; padding-bottom: 28px; }
  .foot-row nav { order: 3; width: 100%; flex-wrap: wrap; gap: 18px 25px; }
}
@media (max-width: 720px) {
  .mast-actions { gap: 10px; }
  .nav-login { min-height: 34px; padding-inline: 17px; font-size: 13px; }
  .closing-row, .foot-meta { flex-direction: column; align-items: flex-start; }
  .foot-meta { gap: 12px; }
  .app-version { margin: 0; }
  .home-footer { padding-top: 0; }
}
@media (max-width: 365px) {
  .mast-actions { gap: 6px; }
  .nav-login { padding-inline: 12px; }
}
</style>
