<script setup lang="ts">
/**
 * NewsModal - 新闻详情弹窗组件
 *
 * 无障碍支持（需求 11.1–11.5）：
 * - role="dialog" + aria-modal="true" + aria-labelledby 关联标题
 * - 打开时焦点移入弹窗（关闭按钮）
 * - ESC 键关闭并返回焦点到触发元素
 * - 焦点陷阱：Tab 键在弹窗内循环
 */
import { ref, watch, nextTick, computed } from 'vue'
import { PhX } from '@phosphor-icons/vue'
import { getCurrentBrandId } from '@/config/brandProvider'
import DOMPurify from 'dompurify'
import type { NewsItem } from '@/types'

const brand = getCurrentBrandId()
const props = defineProps<{
  modelValue: boolean
  news: NewsItem | null
  closeLabel?: string
  formatDate: (dateString: string) => string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

// ---- 净化内容（需求 19.1–19.3）----
const sanitizedContent = computed(() =>
  props.news?.content ? DOMPurify.sanitize(props.news.content) : ''
)

// ---- Refs ----
const modalRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
/** 触发弹窗打开的元素，用于关闭后返回焦点 */
let triggerElement: HTMLElement | null = null

// ---- 焦点陷阱 ----
const focusableSelectors =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

const trapFocus = (e: KeyboardEvent) => {
  const modal = modalRef.value
  if (!modal) return
  const focusable = Array.from(
    modal.querySelectorAll<HTMLElement>(focusableSelectors)
  ).filter((el) => !el.hasAttribute('disabled'))
  if (focusable.length === 0) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault()
      last.focus()
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

// ---- ESC 关闭 ----
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    close()
  } else if (e.key === 'Tab') {
    trapFocus(e)
  }
}

// ---- 打开/关闭 ----
const close = () => {
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      // 记录触发元素
      triggerElement = document.activeElement as HTMLElement
      // 等待 DOM 更新后移入焦点
      await nextTick()
      closeButtonRef.value?.focus()
    } else {
      // 返回焦点到触发元素
      triggerElement?.focus()
      triggerElement = null
    }
  }
)
</script>

<template>
  <Teleport to="body">
    <Transition name="news-modal">
      <div
        v-if="modelValue"
        class="nm-overlay home" :data-brand="brand"
        @click.self="close"
      >
        <!-- 需求 11.1: role="dialog" aria-modal="true" -->
        <!-- 需求 11.2: aria-labelledby 关联标题 -->
        <div
          ref="modalRef"
          class="nm-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          @keydown="handleKeydown"
        >
          <header class="nm-header">
            <div v-if="news" class="nm-meta">
              <span v-if="news.category" class="nm-category">{{ news.category.name }}</span>
              <time :datetime="news.date">{{ formatDate(news.date) }}</time>
            </div>
            <button
              ref="closeButtonRef"
              class="nm-close"
              :aria-label="closeLabel || '关闭'"
              @click="close"
            >
              <PhX :size="20" />
            </button>
          </header>

          <div v-if="news" class="nm-content" tabindex="0" role="region" aria-labelledby="news-modal-title">
            <!-- 需求 11.2: id="news-modal-title" 供 aria-labelledby 引用 -->
            <h2 id="news-modal-title" class="nm-title">{{ news.title }}</h2>
            <div v-if="news.excerpt" class="nm-excerpt">{{ news.excerpt }}</div>
            <div v-if="sanitizedContent" class="nm-body prose" v-html="sanitizedContent"></div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.nm-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background: rgb(4 12 25 / 55%);
  backdrop-filter: blur(12px);
  padding: 16px;
}
.nm-box {
  --inset: clamp(22px, 4vw, 54px);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-columns: minmax(0, 1fr);
  width: min(100%, 800px);
  min-width: 0;
  max-height: min(88dvh, 1080px);
  overflow: hidden;
  background: var(--paper);
  border-radius: var(--radius);
  box-shadow: 0 25px 60px #07142630;
}
.nm-close {
  flex: none;
  display: grid;
  place-items: center;
  margin-left: auto;
  width: 40px;
  height: 40px;
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: 50%;
  &:hover { color: var(--accent); background: var(--tint); }
}
.nm-content {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 var(--inset) var(--inset);
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
}
.nm-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 16px 14px var(--inset);
  border-bottom: 1px solid var(--rule);
}
.nm-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 20px;
  font-size: 14px;
  color: var(--quiet);
}
.nm-category { color: var(--accent); font-weight: 650; }
.nm-content .nm-title {
  margin-block: 24px;
  font: 650 clamp(24px, 2.2vw, 38px)/1.36 var(--display);
  text-wrap: pretty;
}
.nm-excerpt {
  font-size: clamp(16px, 1.3vw, 20px);
  color: var(--quiet);
  line-height: 1.75;
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid var(--rule);
}
@media (prefers-reduced-motion: no-preference) {
  .news-modal-enter-active, .news-modal-leave-active {
    transition: opacity .25s;
    .nm-box { transition: transform .25s; }
  }
  .news-modal-enter-from, .news-modal-leave-to {
    opacity: 0;
    .nm-box { transform: translateY(12px); }
  }
}
</style>
