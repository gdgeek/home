<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { PhCaretDown, PhCheck, PhGlobe } from '@phosphor-icons/vue'
import HomeShell from '@/components/home/HomeShell.vue'
import BrandHero from '@/components/home/BrandHero.vue'
import ToolExplorer from '@/components/home/ToolExplorer.vue'
import SceneGallery from '@/components/home/SceneGallery.vue'
import CaseStories from '@/components/home/CaseStories.vue'
import HomeNews from '@/components/home/HomeNews.vue'
import { useGeoLocale } from '@/composables/useGeoLocale'
import { useLocaleRoute } from '@/composables/useLocaleRoute'
import type { BrandLocale } from '@/types/brand'

const route = useRoute()
const { t } = useI18n({ useScope: 'global' })
const { detectAndSetLocale } = useGeoLocale()
const { activeLang, switchLocale } = useLocaleRoute('en-US')
const languages = [
  { code: 'en-US', short: 'EN', label: 'English' },
  { code: 'zh-CN', short: '简中', label: '简体中文' },
  { code: 'zh-TW', short: '繁中', label: '繁體中文' },
  { code: 'ja-JP', short: 'JA', label: '日本語' },
  { code: 'th-TH', short: 'TH', label: 'ไทย' },
] as const
const language = computed(() => languages.find(lang => lang.code === activeLang.value) ?? languages[0])
const menu = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const expanded = ref(false)
function dismiss() {
  expanded.value = false
  trigger.value?.focus()
}
function outside(event: Event) {
  if (!menu.value?.contains(event.target as Node)) expanded.value = false
}
function selectLocale(locale: BrandLocale) {
  switchLocale(locale)
  dismiss()
}
onMounted(() => {
  detectAndSetLocale()
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
})

const links = computed(() => {
  const query = new URLSearchParams({ lang: language.value.code })
  if (typeof route.query.brand === 'string') query.set('brand', route.query.brand)
  return [
    { text: t('xrugc.nav.features'), url: '#features' },
    { text: t('xrugc.nav.useCases'), url: '#scenes' },
    { text: t('xrugc.nav.testimonials'), url: '#cases' },
    { text: t('xrugc.nav.news'), url: '#news' },
    { text: t('xrugc.nav.devlog'), url: '/devlog?' + query, router: true },
  ]
})
const hero = computed(() => ({
  title: t('xrugc.hero.title', { br: '\n' }),
  subtitle: t('xrugc.hero.desc'),
  primaryButtonText: t('xrugc.hero.cta'),
  secondaryButtonText: t('xrugc.hero.explore'),
}))
const slides = computed(() => ['tide', 'sand', 'garden'].map(name => ({
  art: 'xr-' + name, title: t('xrugc.hero.' + name),
})))
const tools = computed(() => Object.entries({
  editor: '/images/ar-platform/UGC场景编辑器界面.webp',
  logic: '/images/ar-platform/拖拽程序生成工具.webp',
  multiview: '/images/ar-platform/三方视角，用户操作AR医疗头骨内容.webp',
  collab: '/images/ar-platform/多人AR游戏，三方视角.webp',
}).map(([id, image]) => ({
  title: t('xrugc.features.' + id + '.title'), desc: t('xrugc.features.' + id + '.desc'), image,
})))
const scenes = computed(() => Object.entries({
  education: 'classroom', healthcare: 'medicine', industrial: 'industry', entertainment: 'play',
}).map(([id, image]) => ({
  title: t('xrugc.scenes.' + id + '.title'), desc: t('xrugc.scenes.' + id + '.desc'), image: '/art/' + image + '.webp',
})))
const stories = computed(() => ['c1', 'c2', 'c3'].map(key => {
  const message = (field: string) => t('xrugc.cases.' + key + '.' + field)
  return { org: message('org'), quote: message('quote'), person: message('person'), role: message('role') }
}))
</script>

<template>
  <HomeShell brand="xrugc" :links="links" :locale="language.code" inverse
    :login="t('xrugc.auth.login')" :action="t('xrugc.hero.cta')" :closing="t('xrugc.cta.title')">
    <template #tools="{ closeMenu }">
      <div ref="menu" class="language" @keydown.esc.stop="dismiss">
        <button ref="trigger" aria-controls="languages" :aria-expanded="expanded" :aria-label="language.label"
          @click="closeMenu(); expanded = !expanded">
          <PhGlobe :size="21" />{{ language.short }}<PhCaretDown :size="15" />
        </button>
        <div v-show="expanded" id="languages">
          <button v-for="option in languages" :key="option.code" :lang="option.code" class="mu-lang__btn"
            :aria-pressed="option.code === language.code" @click="selectLocale(option.code)">
            {{ option.label }}<PhCheck v-if="option.code === language.code" />
          </button>
        </div>
      </div>
    </template>
    <template #default="{ openLogin }">
      <BrandHero :locale="language.code" :slides="slides" :eyebrow="t('xrugc.hero.subtitle')"
        :copy="hero" target="#features"
        next-section="#features" @login="openLogin" />
      <ToolExplorer artwork="xr-garden" :locale="language.code" :tag="t('xrugc.features.tag')" :heading="t('xrugc.features.title')" :tools="tools" />
      <SceneGallery :locale="language.code" :tag="t('xrugc.scenes.tag')" :heading="t('xrugc.scenes.title')" :scenes="scenes" />
      <CaseStories :locale="language.code" :tag="t('xrugc.cases.tag')" :heading="t('xrugc.cases.title')" :stories="stories" />
      <HomeNews :locale="language.code" :heading="t('xrugc.news.title')" :more="t('xrugc.news.viewAll')" />
    </template>
  </HomeShell>
</template>

<style scoped lang="scss">
.language {
  position: relative;
  button { display: flex; align-items: center; gap: 8px; min-height: 42px; font-weight: 550; }
  #languages {
    position: absolute;
    inset: calc(100% + 10px) -16px auto auto;
    width: 170px;
    border-radius: 16px;
    background: #fff;
    color: #0b1727;
    padding: 8px;
    box-shadow: 0 18px 42px #04112629;
    button {
      width: 100%; padding: 0 12px; justify-content: space-between;
      border-radius: 10px; font-size: 15px;
      &:hover, &[aria-pressed=true] { background: #edf4fa; }
    }
  }
}
@media (max-width: 575px) {
  .language button { font-size: 13px; gap: 4px; }
  .language button > svg:first-child { display: none; }
}
</style>
