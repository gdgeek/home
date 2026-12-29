<template>
  <el-dialog :model-value="modelValue" :title="loginSuccess ? '' : t('login.title', { brand: brandName })" width="min(440px, calc(100vw - 32px))" align-center
    :close-on-click-modal="!loginSuccess" :close-on-press-escape="!loginSuccess" :append-to-body="true" :destroy-on-close="true" center
    :show-close="!loginSuccess"
    class="login-modal" :class="'login-modal--' + brandId" @update:model-value="(val) => emit('update:modelValue', val)" @closed="handleClosed">

    <template #header="{ titleId }">
      <div v-if="!loginSuccess" class="login-logo">
        <BrandMark :brand="brandId" />
        <h2 :id="titleId">{{ t('login.submit') }}</h2>
      </div>
    </template>

    <!-- 登錄成功載入動畫 -->
    <div v-if="loginSuccess" class="login-success">
      <div class="login-success__spinner">
        <div class="login-success__ring"></div>
        <PhCheck class="login-success__check" :size="24" weight="bold" />
      </div>
      <p class="login-success__text">{{ t('login.success') }}</p>
      <p class="login-success__sub">{{ t('login.redirecting') }}</p>
    </div>

    <!-- 登錄表單 -->
    <template v-else>
      <!-- 錯誤提示 -->
      <Transition name="error-slide">
        <div v-if="errorMessage" class="login-error" role="alert">
          <PhWarningCircle class="login-error__icon" :size="18" />
          <span>{{ errorMessage }}</span>
        </div>
      </Transition>

      <el-form :id="LOGIN_FORM_ID" ref="formRef" :model="loginForm" :rules="rules" label-position="top"
        size="large" autocomplete="on" @submit.prevent="handleLogin">
        <el-form-item :label="t('login.username')" prop="username">
          <el-input v-model="loginForm.username" :placeholder="t('login.usernamePlaceholder')" :prefix-icon="User"
            name="username" autocomplete="username" autocapitalize="none" :spellcheck="false" clearable
            :validate-event="false" :aria-invalid="invalid.username"
            :aria-describedby="invalid.username ? 'login-username-error' : undefined"
            @focus="clearError" @blur="validateField('username')" />
          <template #error="{ error }">
            <span id="login-username-error" role="alert" class="el-form-item__error">{{ error }}</span>
          </template>
        </el-form-item>

        <el-form-item :label="t('login.password')" prop="password">
          <el-input v-model="loginForm.password" type="password" :placeholder="t('login.passwordPlaceholder')"
            :prefix-icon="Lock" name="password" autocomplete="current-password" show-password
            :validate-event="false" :aria-invalid="invalid.password"
            :aria-describedby="invalid.password ? 'login-password-error' : undefined"
            @focus="clearError" @blur="validateField('password')" />
          <template #error="{ error }">
            <span id="login-password-error" role="alert" class="el-form-item__error">{{ error }}</span>
          </template>
        </el-form-item>

        <details class="login-help">
          <summary>{{ t('login.forgotPassword') }}</summary>
          <p>{{ t('login.recovery') }}</p>
        </details>
      </el-form>
    </template>

    <template v-if="!loginSuccess" #footer>
      <div class="login-footer">
        <el-button type="primary" native-type="submit" :form="LOGIN_FORM_ID" size="large" style="width: 100%"
          :loading="loading">
          {{ t('login.submit') }}
        </el-button>
        <p class="login-hint">{{ t('login.hint') }}</p>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
/**
 * 登錄模態窗口組件
 * 
 * @description 提供用戶名/密碼登錄功能的模態窗口
 *              使用 vue-i18n 支持多語言
 */
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BrandMark from '@/components/home/BrandMark.vue'
import { PhCheck, PhWarningCircle } from '@phosphor-icons/vue'
import { User, Lock } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useBrand } from '@/composables/useBrand'
import { login as authLogin, AuthError } from '@/services/authApi'
import { buildWorkbenchSsoUrl, resolveWorkbenchUrl } from '@/utils/workbenchRedirect'

/** 将 AuthErrorCode 映射到 i18n key */
const AUTH_ERROR_I18N: Record<string, string> = {
  NO_USER: 'error.noUser',
  WRONG_PASSWORD: 'error.wrongPassword',
  INVALID_PASSWORD: 'error.invalidPassword',
  ACCOUNT_DISABLED: 'error.accountDisabled',
  TOO_MANY_ATTEMPTS: 'error.tooManyAttempts',
  SERVER_UNAVAILABLE: 'error.serverUnavailable',
  LOGIN_FAILED: 'error.loginFailed',
  NETWORK_ERROR: 'error.serverUnavailable',
}

const LOGIN_FORM_ID = 'platform-login-form'

defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'login', data: { username: string; password: string }): void
}>()

const { t, locale } = useI18n()
const { brandName, brandId } = useBrand()

const loading = ref(false)
const loginSuccess = ref(false)
const errorMessage = ref('')
const formRef = ref<FormInstance>()

const loginForm = reactive({
  username: '',
  password: ''
})

const invalid = reactive({ username: false, password: false })

// Only show a blank-field error after submission, not when leaving the initially focused field.
function validateField(field: keyof typeof loginForm) {
  if (!loginForm[field] && !invalid[field]) return
  formRef.value?.validateField(field, valid => { invalid[field] = !valid })
}

const rules = computed<FormRules>(() => ({
  username: [
    { required: true, message: t('validation.usernameRequired'), trigger: 'blur' }
  ],
  password: [
    { required: true, message: t('validation.passwordRequired'), trigger: 'blur' },
    { min: 6, message: t('validation.passwordMinLength'), trigger: 'blur' }
  ]
}))

const clearError = () => {
  errorMessage.value = ''
}

const handleClosed = () => {
  formRef.value?.resetFields()
  loginForm.password = ''
  invalid.username = invalid.password = false
  errorMessage.value = ''
  loginSuccess.value = false
}

const handleLogin = async () => {
  if (!formRef.value || loading.value) return
  errorMessage.value = ''

  await formRef.value.validate(async (valid, fields) => {
    invalid.username = Boolean(fields?.username)
    invalid.password = Boolean(fields?.password)
    if (!valid) {
      const target = invalid.username ? 'username' : 'password'
      document.querySelector<HTMLInputElement>(`#${LOGIN_FORM_ID} input[name="${target}"]`)?.focus()
    }
    if (valid) {
      loading.value = true
      try {
        const result = await authLogin(loginForm.username, loginForm.password)
        if (result.success) {
          // 顯示成功動畫
          loginSuccess.value = true

          emit('login', {
            username: loginForm.username,
            password: loginForm.password
          })

          // 登录成功后跳转到工作台 SSO
          const workbenchUrl = resolveWorkbenchUrl(window.location.hostname)

          if (workbenchUrl) {
            const redirectUrl = buildWorkbenchSsoUrl(
              workbenchUrl,
              result.token.refreshToken,
              locale.value
            )
            // 延遲跳轉，讓用戶看到成功動畫
            setTimeout(() => {
              window.location.href = redirectUrl
            }, 1500)
          } else {
            console.warn('Workbench URL not configured, skipping SSO redirect')
            setTimeout(() => {
              loginSuccess.value = false
              emit('update:modelValue', false)
            }, 1500)
          }
        } else {
          errorMessage.value = result.message || t('login.failed')
        }
      } catch (err: unknown) {
        if (err instanceof AuthError) {
          const i18nKey = AUTH_ERROR_I18N[err.code] ?? 'error.loginFailed'
          errorMessage.value = t(i18nKey)
        } else {
          errorMessage.value = t('error.serverUnavailable')
        }
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style lang="scss">
.el-dialog.login-modal {
  --el-color-primary: #143a64;
  --el-dialog-border-radius: 26px;
  --el-dialog-padding-primary: clamp(23px, 6vw, 38px);
  --el-text-color-primary: #12223a;
  --el-input-text-color: #12223a;
  --el-font-size-base: 15px;
  font-family: var(--sans);
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
  &--xingkou { --el-color-primary: #103dc0; }
  &--xiading-macau, &--xiading-rokid { --el-color-primary: #005c68; }
  &--mrpp { --el-color-primary: #222226; }
  .el-dialog__header { padding: 0; }
  .el-dialog__headerbtn { top: 12px; right: 12px; }
  .el-form-item__label { font-size: 14px; color: #2b394b; font-weight: 600; }
  .el-form-item { margin-bottom: 25px; }
  .el-form-item__error { color: #b42318; position: static; width: 100%; line-height: 1.35; }
  :is(button, summary):focus-visible { outline: 2px solid var(--el-color-primary); outline-offset: 3px; }
  .el-input__wrapper { border-radius: 11px; min-height: 48px; padding-inline: 14px; }
  .el-input__inner { font-size: 16px; }
  .el-input__inner::placeholder { color: #737f8d; }
  .el-dialog__footer { padding-top: 18px; }
  .el-button--primary {
    --el-button-bg-color: var(--el-color-primary);
    --el-button-border-color: var(--el-color-primary);
    --el-button-hover-bg-color: color-mix(in srgb, var(--el-color-primary) 86%, #fff);
    --el-button-hover-border-color: var(--el-button-hover-bg-color);
    border-radius: 100px;
    height: 49px;
    font-weight: 650;
  }
}
.el-overlay:has(.login-modal) { background: rgb(4 12 25 / 55%); backdrop-filter: blur(12px); }
</style>

<style lang="scss" scoped>
.login-logo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  color: #121f32;
  gap: 24px;
  margin-bottom: 26px;
  h2 { font-size: 30px; line-height: 1.2; letter-spacing: -.03em; color: inherit; }
}
.login-help {
  text-align: left;
  summary { min-height: 32px; line-height: 32px; width: fit-content; list-style: none; font-weight: 600; color: var(--el-color-primary); cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  summary:hover { text-decoration: underline; }
  p { margin-top: 8px; font-size: 14px; line-height: 1.7; }
}
.login-hint { margin-top: 16px; font-size: 13px; color: #5b6776; }
// 錯誤提示
.login-error {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  margin-bottom: 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: #dc2626;
  font-size: 14px;
  line-height: 1.5;

  &__icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    stroke: #dc2626;
  }
}

.error-slide-enter-active {
  transition: all 0.3s ease-out;
}
.error-slide-leave-active {
  transition: all 0.2s ease-in;
}
.error-slide-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}
.error-slide-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

// 登錄成功動畫
.login-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;

  &__spinner {
    position: relative;
    width: 72px;
    height: 72px;
    margin-bottom: 24px;
  }

  &__ring {
    position: absolute;
    inset: 0;
    border: 3px solid #e5e7eb;
    border-top-color: var(--el-color-primary, #409eff);
    border-radius: 50%;
    animation: login-spin 1s linear infinite;
  }

  &__check {
    position: absolute;
    inset: 16px;
    width: 40px;
    height: 40px;
    color: #247348;
    opacity: 0;
    animation: login-check-in 0.4s ease-out 0.6s forwards;
    @media (prefers-reduced-motion: reduce) { opacity: 1; }
  }

  &__text {
    font-size: 18px;
    font-weight: 600;
    color: var(--el-text-color-primary);
    margin: 0 0 8px;
  }

  &__sub {
    font-size: 14px;
    color: #909399;
    margin: 0;
  }
}

@keyframes login-spin {
  to { transform: rotate(360deg); }
}

@keyframes login-check-in {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
