import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { RouterView, createMemoryHistory, createRouter } from 'vue-router'
import i18n from '@/i18n'
import type { DevlogEntry } from '@/types/devlog'
import DevlogListPage from '../devlog/DevlogListPage.vue'
import DevlogDetailPage from '../devlog/DevlogDetailPage.vue'

const entries = vi.hoisted(() => [] as DevlogEntry[])
vi.mock('@/services/devlog', () => ({
  devlogEntries: entries,
  getDevlogEntry: (slug: string) => entries.find(entry => entry.slug === slug),
}))
vi.mock('@/config/brandProvider', async () => ({
  ...await import('@/config/brandRegistry'),
  getCurrentBrandId: () => 'xrugc',
}))

let page: VueWrapper
const query = { lang: 'zh-CN', brand: 'xrugc' }
async function visit(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<h1>XR UGC</h1>' } },
      { path: '/devlog', component: DevlogListPage },
      { path: '/devlog/:slug', component: DevlogDetailPage },
    ],
  })
  await router.push({ path, query })
  page = mount(RouterView, { global: { plugins: [router, i18n] } })
  await flushPromises()
  return router
}

beforeEach(() => {
  entries.length = 0
})
afterEach(() => { page.unmount() })

it('renders the published entry with safe HTML, a localized date and return navigation', async () => {
  entries.push({
    slug: 'editor', title: '编辑器更新', date: '2026-10-27', excerpt: '编辑器改进',
    html: '<p>支持多设备预览</p><script>bad()</script>', source: 'editor.md', tags: ['editor'],
  })
  const router = await visit('/devlog')
  expect(page.get('time').text()).toBe('2026年10月27日')
  await page.get('article a').trigger('click')
  await flushPromises()
  expect(router.currentRoute.value).toMatchObject({ path: '/devlog/editor', query })
  expect(page.get('h1').text()).toBe('编辑器更新')
  expect(page.get('.prose').html()).toContain('支持多设备预览')
  expect(page.find('script').exists()).toBe(false)
  expect(document.title).toContain('编辑器更新')
  await page.get('article a').trigger('click')
  await flushPromises()
  expect(router.currentRoute.value).toMatchObject({ path: '/devlog', query })
  expect(document.title).toContain('开发日志')
})

it('offers a way home when there are no published entries', async () => {
  const router = await visit('/devlog')
  expect(page.get('h2').text()).toBe('还没有公开日志')
  expect(page.text()).not.toContain('publish: true')
  await page.get('nav a').trigger('click')
  await flushPromises()
  expect(router.currentRoute.value).toMatchObject({ path: '/', query })
})

it('offers a localized way back for unpublished or missing entries', async () => {
  await visit('/devlog/missing')
  expect(page.get('h1').text()).toBe('没有找到这篇日志')
  expect(page.get('article a').attributes('href')).toBe('/devlog?lang=zh-CN&brand=xrugc')
})
