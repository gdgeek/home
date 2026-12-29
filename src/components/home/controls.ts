import type { BrandLocale } from '@/types/brand'

// Labels for controls shared by the five standalone brand pages.
export const labels = {
  'zh-CN': { menu: '导航菜单', prev: '上一项', next: '下一项', top: '返回顶部', scroll: '向下探索', close: '关闭', zoom: '放大查看' },
  'zh-TW': { menu: '導覽選單', prev: '上一項', next: '下一項', top: '回到頂部', scroll: '向下探索', close: '關閉', zoom: '放大查看' },
  'en-US': { menu: 'Menu', prev: 'Previous', next: 'Next', top: 'Back to top', scroll: 'Scroll to explore', close: 'Close', zoom: 'Enlarge' },
  'ja-JP': { menu: 'メニュー', prev: '前へ', next: '次へ', top: 'ページ上部へ', scroll: 'スクロールして探索', close: '閉じる', zoom: '拡大表示' },
  'th-TH': { menu: 'เมนู', prev: 'ก่อนหน้า', next: 'ถัดไป', top: 'กลับไปด้านบน', scroll: 'เลื่อนเพื่อสำรวจ', close: 'ปิด', zoom: 'ขยายภาพ' },
} satisfies Record<BrandLocale, Record<string, string>>

export function twoDigits(value: number) {
  return String(value).padStart(2, '0')
}
