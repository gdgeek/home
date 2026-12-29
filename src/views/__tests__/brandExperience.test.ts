import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { nextTick } from 'vue'
import i18n from '@/i18n'
import { getAllBrandIds, getBrandConfig } from '@/config/brandRegistry'
import type { BrandId, BrandLocale } from '@/types/brand'
import Xingkou from '../xingkou/XingkouHomePage.vue'
import Xiading from '../xiading/XiadingHomePage.vue'
import Mrpp from '../mrpp/MrppHomePage.vue'
import Xrugc from '../xrugc/XrugcHomePage.vue'

const selected = vi.hoisted(() => ({ brand: 'xingkou' as BrandId }))
vi.mock('@/config/brandProvider', async () => ({
  ...await import('@/config/brandRegistry'),
  getCurrentBrandId: () => selected.brand,
}))
vi.mock('@/composables/useGeoLocale', () => ({
  useGeoLocale: () => ({ detectAndSetLocale: vi.fn() }),
}))
vi.mock('@/components/common/LoginModal.vue', () => ({
  default: { props: ['modelValue'], template: '<div v-if="modelValue" data-login />' },
}))
vi.mock('@/services/wordpressApi', () => ({
  wordpressApi: { getNews: async () => [{
    id: 4, title: '课堂新作', date: '2026-10-31', excerpt: '学生作品',
    content: '<p>互动模型</p><script>bad()</script>',
  }] },
}))

const pages = { xingkou: Xingkou, 'xiading-macau': Xiading, 'xiading-rokid': Xiading, mrpp: Mrpp, xrugc: Xrugc }
let page: VueWrapper
beforeEach(() => {
  localStorage.clear()
})
afterEach(() => {
  page?.unmount()
  document.body.replaceChildren()
  vi.unstubAllGlobals()
})

async function openHome(brand: BrandId, lang = getBrandConfig(brand)!.locale) {
  selected.brand = brand
  const router = createRouter({
    history: createMemoryHistory(),
    routes: ['/', '/devlog'].map(path => ({ path, component: { render: () => null } })),
  })
  await router.push({ path: '/', query: { brand, lang } })
  i18n.global.locale.value = lang
  page = mount(pages[brand], { attachTo: document.body, global: { plugins: [i18n, router] } })
  await flushPromises()
  return router
}

describe('white-label homepages', () => {
  it.each(getAllBrandIds())('%s uses real assets, working section links and a shared login', async brand => {
    await openHome(brand)
    expect(page.get('.home').attributes('data-brand')).toBe(brand)
    expect(page.findAll('h1')).toHaveLength(1)
    for (const link of page.findAll('a[href^="#"]')) {
      const id = link.attributes('href')!.slice(1)
      expect(document.getElementById(id), id).not.toBeNull()
    }
    const { logoPath, faviconPath } = getBrandConfig(brand)!.theme
    for (const path of [logoPath, faviconPath, ...page.findAll('img').map(img => img.attributes('src')!)]) {
      expect(existsSync(join(process.cwd(), 'public', path.split('?')[0])), path).toBe(true)
    }
    await page.get('#top .pill').trigger('click')
    expect(page.find('[data-login]').exists()).toBe(true)
  })

  it('wraps cover slides using arrow keys and swipes without intercepting vertical gestures', async () => {
    await openHome('xingkou')
    const cover = page.get('#top')
    const artwork = () => cover.get('img').attributes('src')
    expect(artwork()).toBe('/art/book-nature.webp')
    await cover.get('.pager button').trigger('keydown', { key: 'ArrowLeft' })
    expect(artwork()).toBe('/art/book-history.webp')
    async function swipe(x: number, y: number) {
      await cover.trigger('touchstart', { touches: [{ clientX: 200, clientY: 100 }] })
      await cover.trigger('touchend', { changedTouches: [{ clientX: x, clientY: y }] })
    }
    await swipe(100, 290)
    expect(artwork()).toBe('/art/book-history.webp')
    await swipe(72, 106)
    expect(artwork()).toBe('/art/book-nature.webp')
    await cover.get('button[aria-label="下一项"]').trigger('click')
    expect(artwork()).toBe('/art/book-space.webp')
    expect(cover.get('[aria-live]').text()).toContain('天文探索')
  })

  it('updates the real preview, its accessible name and accordion state together', async () => {
    await openHome('xingkou')
    const choices = page.findAll('#features h3 button')
    await choices[1].trigger('click')
    expect(choices[0].attributes('aria-expanded')).toBe('false')
    expect(choices[1].attributes('aria-expanded')).toBe('true')
    const preview = page.get('#features button[aria-haspopup="dialog"]')
    expect(preview.attributes('aria-label')).toContain('可视化编辑器')
    expect(preview.get('img').attributes('src')).toContain('拖拽程序生成工具.webp')
    await choices[1].trigger('click')
    expect(choices[1].attributes('aria-expanded')).toBe('false')
  })

  it('dismisses the mobile menu with Escape and restores focus', async () => {
    await openHome('mrpp')
    const toggle = page.get('[aria-controls="mobile-navigation"]')
    await toggle.trigger('click')
    await page.get('#mobile-navigation a').trigger('keydown', { key: 'Escape' })
    expect(page.find('#mobile-navigation').exists()).toBe(false)
    expect(document.activeElement).toBe(toggle.element)
  })

  it('keeps the selected Rokid theme and changes the device illustration with the copy', async () => {
    localStorage.setItem('mrpp-theme', 'light')
    await openHome('mrpp')
    expect(page.get('#top img').attributes('src')).toBe('/art/engine-light.webp')
    await page.get('button[aria-label="切换到深色模式"]').trigger('click')
    expect(localStorage.getItem('mrpp-theme')).toBe('dark')
    expect(page.get('#top img').attributes('src')).toBe('/art/engine.webp')
    await page.get('#device button[aria-label="下一项"]').trigger('click')
    expect(page.get('#device img').attributes('alt')).toBe('空间办公')
    expect(page.get('#device h3').text()).toBe('空间办公')
  })

  it('changes Macau partner categories and retains the local competition destination', async () => {
    await openHome('xiading-rokid')
    const chapters = page.findAll('#cases button')
    await chapters[1].trigger('click')
    expect(page.get('#practice').text()).toContain('高中教育階段資訊科技基本學力要求')
    for (const code of ['A-2 · A-8', 'B-1 · B-8', 'C-3 · C-4', 'D-2 · D-6']) {
      expect(page.get('#practice').text()).toContain(code)
    }
    await chapters[2].trigger('click')
    expect(page.get('#practice').text()).toContain('澳門城市大學')
    expect(page.get('#practice').text()).toContain('澳門旅遊大學')
    expect(page.get('#practice img[alt*=旅遊大學]').attributes('src')).toBe('/images/ar-platform/trust-utm.webp')
    expect(page.get('footer a[href*=commons]').text()).toContain('Yumeto')
    expect(page.get('footer a[href*=creativecommons]').text()).toContain('CC BY-SA 4.0')
    expect(page.get('#scenes img').attributes('src')).toBe('/images/ar-platform/澳门AR.webp?v=8869c81d017e')
    expect(page.get('header a[href*="ar2026"]').attributes('href')).toBe('/ar2026/index.html')
  })

  it('keeps Macau city art and its login separate from the default joint brand', async () => {
    await openHome('xiading-macau')
    expect(page.get('#top img').attributes('src')).toBe('/art/macau-city.webp')
    expect(page.get('h1').text()).toContain('把澳門')
    expect(page.find('#partnership').exists()).toBe(false)
    expect(page.find('header .xd-brand').exists()).toBe(false)
    expect(page.find('footer a[href="https://www.rokid.com/"]').exists()).toBe(false)
    await page.get('[aria-controls="mobile-navigation"]').trigger('click')
    await page.get('#mobile-navigation button').trigger('click')
    expect(page.find('#mobile-navigation').exists()).toBe(false)
    expect(page.find('[data-login]').exists()).toBe(true)
  })

  it('opens sanitised news and returns focus to the article after Escape', async () => {
    await openHome('xingkou')
    const news = page.get<HTMLButtonElement>('#news button')
    news.element.focus()
    await news.trigger('click')
    await nextTick()
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!
    expect(dialog.textContent).toContain('互动模型')
    expect(dialog.querySelector('script')).toBeNull()
    expect(document.activeElement).toBe(dialog.querySelector('button'))
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(news.element)
  })

  const languages: BrandLocale[] = ['en-US', 'zh-TW', 'zh-CN', 'ja-JP', 'th-TH']
  it.each(languages)('renders two translated headline lines in %s and keeps the current hash', async lang => {
    const router = await openHome('xrugc', lang)
    expect(page.get('.home').attributes('lang')).toBe(lang)
    expect(page.findAll('h1 span')).toHaveLength(2)
    expect(page.get('main').text()).not.toContain('xrugc.')
    await router.push({ query: { lang, brand: 'xrugc' }, hash: '#features' })
    await page.get('[aria-controls="languages"]').trigger('click')
    await page.get('#languages [lang="zh-CN"]').trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.hash).toBe('#features')
    expect(router.currentRoute.value.query).toMatchObject({ lang: 'zh-CN', brand: 'xrugc' })
  })
})
