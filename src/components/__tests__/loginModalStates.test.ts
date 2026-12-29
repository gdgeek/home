import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createRequire } from 'node:module'
import i18n from '@/i18n'
import { AuthError, login } from '@/services/authApi'
import { buildWorkbenchSsoUrl } from '@/utils/workbenchRedirect'
import LoginModal from '../common/LoginModal.vue'

// Use the Node entry point so Element Plus resolves async-validator's CommonJS default.
const { ElButton, ElDialog, ElForm, ElFormItem, ElInput } =
  createRequire(import.meta.url)('element-plus') as typeof import('element-plus')

vi.mock('@/services/authApi', async importOriginal => ({
  ...await importOriginal<typeof import('@/services/authApi')>(),
  login: vi.fn(),
}))
vi.mock('@/utils/workbenchRedirect', () => ({
  resolveWorkbenchUrl: () => 'https://workbench.example.test',
  buildWorkbenchSsoUrl: vi.fn(() => '#test-session'),
}))

let wrapper: VueWrapper
const modal = () => new DOMWrapper(document.querySelector<HTMLElement>('.login-modal')!)
async function submitExample() {
  await modal().get('input[name=username]').setValue('example')
  await modal().get('input[name=password]').setValue('test-only')
  await modal().get('form').trigger('submit')
  await flushPromises()
}

beforeEach(async () => {
  vi.clearAllMocks()
  i18n.global.locale.value = 'zh-CN'
  wrapper = mount(LoginModal, {
    props: { modelValue: true },
    attachTo: document.body,
    global: { components: { ElDialog, ElForm, ElFormItem, ElInput, ElButton }, plugins: [i18n] },
  })
  await flushPromises()
})
afterEach(() => {
  wrapper.unmount()
  document.body.replaceChildren()
  vi.useRealTimers()
})

it('does not flag untouched fields on blur and focuses the first invalid field on submit', async () => {
  const username = modal().get('input[name=username]')
  await username.trigger('blur')
  expect(username.attributes('aria-invalid')).toBe('false')
  await modal().get('form').trigger('submit')
  await flushPromises()
  expect(login).not.toHaveBeenCalled()
  expect(username.attributes('aria-invalid')).toBe('true')
  expect(document.activeElement).toBe(username.element)
  await vi.waitFor(() => expect(modal().findAll('[role=alert]')).toHaveLength(2))
  expect(modal().get('#' + username.attributes('aria-describedby')).text()).toBe(i18n.global.t('validation.usernameRequired'))
})

it('displays a localized authentication error and clears it on focus', async () => {
  vi.mocked(login).mockRejectedValueOnce(new AuthError('WRONG_PASSWORD'))
  await submitExample()
  expect(modal().get('.login-error').text()).toBe(i18n.global.t('error.wrongPassword'))
  await modal().get('input[name=password]').trigger('focus')
  expect(modal().find('.login-error').exists()).toBe(false)
  expect(buildWorkbenchSsoUrl).not.toHaveBeenCalled()
})

it('shows the success state and passes the active locale to the workbench handoff', async () => {
  vi.useFakeTimers()
  vi.mocked(login).mockResolvedValueOnce({
    success: true, message: '', token: { accessToken: '', expires: '', refreshToken: 'test-session' },
  })
  await submitExample()
  expect(modal().get('.login-success').text()).toContain(i18n.global.t('login.success'))
  expect(modal().find('form').exists()).toBe(false)
  expect(buildWorkbenchSsoUrl).toHaveBeenCalledWith('https://workbench.example.test', 'test-session', 'zh-CN')
  vi.clearAllTimers()
})
