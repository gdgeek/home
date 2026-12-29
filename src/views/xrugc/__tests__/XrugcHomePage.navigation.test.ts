import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises, type VueWrapper } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import XrugcHomePage from '../XrugcHomePage.vue'

vi.mock('@/composables/useBrand', () => ({
  useBrand: () => ({ footer: { navigation: [], copyright: '' } }),
}))
vi.mock('@/composables/useNews', () => ({
  useNews: () => ({ news: [{ id: 1, title: 'News', date: '2026-10-17' }] }),
}))
vi.mock('@/composables/useGeoLocale', () => ({
  useGeoLocale: () => ({ detectAndSetLocale: vi.fn() }),
}))
vi.mock('@/components/common/LoginModal.vue', () => ({
  default: { render: () => null },
}))
vi.mock('@/router', () => ({
  isSupportedLocale: (value: string) =>
    ['zh-CN', 'zh-TW', 'en-US', 'th-TH', 'ja-JP'].includes(value),
}))

let wrapper: VueWrapper | undefined
beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('__BUILD_TIME__', '2026-10-17T00:00:00Z')
})
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.unstubAllGlobals()
})

async function mountHome(query: Record<string, string> = { lang: 'zh-TW', brand: 'xrugc' }) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: ['/', '/devlog'].map((path) => ({
      path,
      component: { render: () => null },
    })),
  })
  await router.push({ path: '/', query })
  await router.isReady()
  wrapper = mount(XrugcHomePage, {
    global: {
      plugins: [router, createI18n({
        legacy: false,
        locale: query.lang || 'en-US',
        missingWarn: false,
        fallbackWarn: false,
        messages: {},
      })],
    },
  })
  await flushPromises()
  return { router, home: wrapper }
}

function clickLink(link: Element, options: MouseEventInit = {}) {
  const event = new MouseEvent('click', {
    bubbles: true, cancelable: true, button: 0, ...options,
  })
  let preventedByLink = false
  link.parentElement!.addEventListener('click', () => {
    preventedByLink = event.defaultPrevented
    event.preventDefault()
  }, { once: true })
  link.dispatchEvent(event)
  return preventedByLink
}

describe('XRUGC homepage navigation', () => {
  it.each(['desktop', 'mobile'])(
    '%s devlog link uses SPA navigation and preserves language, brand and history',
    async (layout) => {
      const { home, router } = await mountHome()
      if (layout === 'mobile') await home.get('.mu-nav__hamburger').trigger('click')
      const selector = layout === 'mobile' ? '.mu-nav__mobile-links' : '.mu-nav__links'
      const link = home.get(`${selector} a[href^="/devlog"]`)
      expect(link.attributes('href')).toBe('/devlog?lang=zh-TW&brand=xrugc')
      expect(clickLink(link.element)).toBe(true)
      await flushPromises()
      expect(router.currentRoute.value.fullPath).toBe('/devlog?lang=zh-TW&brand=xrugc')
      if (layout === 'mobile') expect(home.find('.mu-nav__mobile').exists()).toBe(false)

      router.back()
      await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/'))
      expect(router.currentRoute.value.query).toEqual({ lang: 'zh-TW', brand: 'xrugc' })
      router.forward()
      await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/devlog'))
      expect(router.currentRoute.value.query).toEqual({ lang: 'zh-TW', brand: 'xrugc' })
    },
  )

  it('updates the devlog destination after switching language', async () => {
    const { home } = await mountHome({ lang: 'en-US', brand: 'xrugc' })
    await home.get('.mu-lang__btn:nth-child(2)').trigger('click')
    await flushPromises()
    expect(home.get('.mu-nav__links a[href^="/devlog"]').attributes('href'))
      .toBe('/devlog?lang=zh-CN&brand=xrugc')
  })

  it('leaves section anchors and the external news link native', async () => {
    const { home, router } = await mountHome()
    expect(home.findAll('.mu-nav__links a[href^="#"]').map((link) => link.attributes('href')))
      .toEqual(['#features', '#scenes', '#cases', '#news'])
    expect(clickLink(home.get('.mu-nav__links a[href="#features"]').element)).toBe(false)
    const external = home.get('a[href="https://blog.hxgxonline.com"]')
    expect(external.attributes('target')).toBe('_blank')
    expect(external.attributes('rel')).toBe('noopener')
    expect(router.currentRoute.value.path).toBe('/')
  })

  it.each([
    { ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 },
  ])('preserves native modified-click behavior (%j)', async (options) => {
    const { home, router } = await mountHome()
    expect(clickLink(home.get('.mu-nav__links a[href^="/devlog"]').element, options)).toBe(false)
    await flushPromises()
    expect(router.currentRoute.value.path).toBe('/')
  })
})
