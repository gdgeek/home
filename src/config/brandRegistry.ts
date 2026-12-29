/**
 * 品牌注册表
 * 多品牌/多域名架构系统
 * 
 * @description 存储所有品牌配置，提供品牌配置查询和验证功能
 * @requirements 2.1, 2.2, 2.3
 */

import type { BrandConfig, BrandId, BrandRegistry } from '@/types/brand'

// ============================================
// 品牌注册表 - 存储所有品牌配置
// ============================================

/**
 * 品牌注册表
 * 
 * @description 存储所有支持品牌的完整配置信息
 *              新增品牌时需要在此处添加对应的配置
 * 
 */
const brandRegistry: BrandRegistry = {
  // 星扣AR教育版配置
  xingkou: {
    id: 'xingkou',
    name: '星扣AR创作平台·教育版',
    locale: 'zh-CN',
    loginUrl: 'https://edu.xingkou.com/login',
    theme: {
      primaryColor: '#1046CF',
      secondaryColor: '#2563EB',
      ctaColor: '#0B3AC3',
      backgroundColor: '#E3F3FE',
      textColor: '#091D40',
      logoPath: '/logo/xingkou/LOGO.webp',
      logoAlt: '星扣AR教育版',
      faviconPath: '/logo/xingkou/LOGO.webp'
    },
    hero: {
      title: '让知识\n跃然眼前',
      subtitle: '无需编程，把课本里的知识变成立体的 AR 场景，让学生在互动中探索，亲手验证自己的想法。',
      primaryButtonText: '开始创作',
      secondaryButtonText: '查看教学案例',
      highlights: ['课本变立体', '实验零风险', '创意可落地', '知识可互动']
    },
    footer: {
      copyright: '© 2024 星扣科技 版权所有',
      contactInfo: {
        phone: '400-xxx-xxxx',
        email: 'edu@xingkou.com',
        wechat: 'xingkou_edu'
      },
      navigation: [
        {
          title: '平台服务',
          links: [
            { text: 'AR创作工具', url: '#' },
            { text: '素材资源库', url: '#' },
            { text: '作品管理', url: '#' },
            { text: '帮助中心', url: '#' }
          ]
        },
        {
          title: '关于我们',
          links: [
            { text: '公司介绍', url: '#' },
            { text: '联系我们', url: '#' },
            { text: '加入我们', url: '#' },
            { text: '合作伙伴', url: '#' }
          ]
        }
      ]
    }
  },

  // 夏鼎科技（澳门）
  'xiading-macau': {
    id: 'xiading-macau',
    name: '夏鼎科技AI/AR創作平台',
    locale: 'zh-TW',
    loginUrl: 'https://xiading.com/login',
    theme: {
      primaryColor: '#006371',
      secondaryColor: '#064750',
      ctaColor: '#005E69',
      backgroundColor: '#FCF8F0',
      textColor: '#0A2D31',
      logoPath: '/logo/xiading/bar.webp',
      logoAlt: '夏鼎',
      faviconPath: '/logo/xiading/logo.webp'
    },
    hero: {
      title: '把澳門\n變成一間教室。',
      subtitle: '澳門本土研發的 AI 與 AR 創作平台，讓師生親手設計互動課程，在城市裡探索歷史與科學。',
      primaryButtonText: '開始創作',
      secondaryButtonText: '查看案例',
      highlights: ['澳門本土研發', '互動課程', '沉浸式學習', '教育實踐']
    },
    footer: {
      copyright: '© 2026 夏鼎科技（澳門）',
      contactInfo: { email: 'contact@xiading.mo' },
      navigation: [
        {
          title: '澳門城市課堂',
          links: [
            { text: '平台功能', url: '#features' },
            { text: '應用場景', url: '#scenes' },
            { text: '教育實踐', url: '#cases' },
            { text: 'AR 創作大賽', url: '/ar2026/index.html' }
          ]
        }
      ]
    }
  },

  // 夏鼎 × Rokid - 澳門 AI/AR 教育聯合品牌
  'xiading-rokid': {
    id: 'xiading-rokid',
    name: '夏鼎 × Rokid AI/AR教育平台',
    locale: 'zh-TW',
    loginUrl: 'https://xiading.com/login',
    theme: {
      primaryColor: '#006478',
      secondaryColor: '#073044',
      ctaColor: '#ADF6FA',
      backgroundColor: '#030D1C',
      textColor: '#081E31',
      logoPath: '/logo/xiading/bar.webp',
      logoAlt: '夏鼎 × Rokid AI/AR教育平台',
      faviconPath: '/logo/xiading/logo.webp'
    },
    hero: {
      title: '讓知識\n走進現實。',
      subtitle: '夏鼎攜手 Rokid，讓師生親手設計互動教材，戴上 AR 眼鏡，在真實空間一起探索。',
      primaryButtonText: '開始創作',
      secondaryButtonText: '了解聯合方案',
      highlights: ['夏鼎 × Rokid', 'AI/AR 內容創作', '沉浸式互動學習', '澳門教育場景']
    },
    footer: {
      copyright: '© 2026 夏鼎科技（澳門）',
      contactInfo: {
        email: 'contact@xiading.mo'
      },
      navigation: [
        {
          title: '創作與教學',
          links: [
            { text: '平台功能', url: '#features' },
            { text: '應用場景', url: '#scenes' },
            { text: '教育實踐', url: '#cases' }
          ]
        },
        {
          title: '聯合品牌',
          links: [
            { text: '夏鼎 × Rokid', url: '#partnership' },
            { text: 'Rokid 官網', url: 'https://www.rokid.com/' }
          ]
        }
      ]
    }
  },

  // Rokid AR 创作平台 - 腾讯云活动页风格深色主题
  mrpp: {
    id: 'mrpp',
    name: 'Rokid AR 创作平台',
    locale: 'zh-CN',
    loginUrl: 'https://mrpp.com/login',
    theme: {
      primaryColor: '#AF4100',
      secondaryColor: '#A53E00',
      ctaColor: '#FF9E5B',
      backgroundColor: '#101012',
      textColor: '#141416',
      logoPath: '/logo/mrpp/logo.svg',
      logoAlt: 'Rokid AR 创作平台',
      faviconPath: '/logo/mrpp/logo.svg'
    },
    hero: {
      title: '拆开设备，\n看懂原理。',
      subtitle: '把设备、工序和操作反馈做成可交互的 AR 实训课程。无需编程，学员戴上眼镜就能动手练习。',
      primaryButtonText: '开始创作',
      secondaryButtonText: '查看实训场景',
      highlights: ['虚实融合', '安全实训', '数据驱动', '产教融合']
    },
    footer: {
      copyright: '© 2025 Rokid AR 创作平台 版权所有',
      contactInfo: {
        phone: '400-xxx-xxxx',
        email: 'contact@mrpp.com',
        wechat: 'mrpp_official'
      },
      navigation: [
        {
          title: '产品方案',
          links: [
            { text: '实训平台', url: '#' },
            { text: '课程资源', url: '#' },
            { text: '硬件适配', url: '#' },
            { text: '技术文档', url: '#' }
          ]
        },
        {
          title: '关于我们',
          links: [
            { text: '公司介绍', url: '#' },
            { text: '合作案例', url: '#' },
            { text: '联系我们', url: '#' },
            { text: '加入我们', url: '#' }
          ]
        }
      ]
    }
  },

  // XR UGC 国际版
  xrugc: {
    id: 'xrugc',
    name: 'XR UGC · Extended Reality Creation',
    locale: 'en-US',
    loginUrl: 'https://xrugc.com/login',
    theme: {
      primaryColor: '#144AB3',
      secondaryColor: '#0C213A',
      ctaColor: '#FFFFFF',
      backgroundColor: '#071524',
      textColor: '#0B1727',
      logoPath: '/logo/XRUGC/xrugc_logo.webp',
      logoAlt: 'XR UGC',
      faviconPath: '/logo/XRUGC/xrugc_logo.webp'
    },
    hero: {
      title: 'Create new\nrealities.',
      subtitle: 'Build, share, and explore interactive XR worlds.\nNo code required.',
      primaryButtonText: 'Start creating',
      secondaryButtonText: 'Explore tools',
      highlights: ['No-Code', 'Multi-Device', 'AI-Powered', 'Real-Time Collab']
    },
    footer: {
      copyright: '© 2025 XR UGC. All rights reserved.',
      contactInfo: {
        email: 'hello@xrugc.com'
      },
      navigation: [
        {
          title: 'Product',
          links: [
            { text: 'Features', url: '#features' },
            { text: 'Use Cases', url: '#scenes' },
            { text: 'Pricing', url: '#' },
            { text: 'Documentation', url: '#' }
          ]
        },
        {
          title: 'Company',
          links: [
            { text: 'About', url: '#' },
            { text: 'Blog', url: '#news' },
            { text: 'Careers', url: '#' },
            { text: 'Contact', url: '#' }
          ]
        }
      ]
    }
  }
}

// ============================================
// 品牌配置查询函数
// ============================================

/**
 * 获取品牌配置
 * 
 * @description 根据品牌ID查询对应的品牌配置
 * @param brandId - 品牌标识字符串
 * @returns 品牌配置对象，如果品牌ID无效则返回 null
 * 
 * @example
 * const config = getBrandConfig('xingkou')
 * if (config) {
 *   console.log(config.name) // '星扣AR创作平台·教育版'
 * }
 * 
 * @requirements 2.2, 2.3
 */
export function getBrandConfig(brandId: string): BrandConfig | null {
  if (Object.prototype.hasOwnProperty.call(brandRegistry, brandId)) {
    return brandRegistry[brandId as BrandId]
  }
  return null
}

// ============================================
// 品牌ID验证函数
// ============================================

/**
 * 检查品牌ID是否有效
 * 
 * @description 验证给定的字符串是否为有效的品牌ID
 *              使用类型守卫确保类型安全
 * @param brandId - 待验证的品牌标识字符串
 * @returns 如果是有效品牌ID返回 true，否则返回 false
 * 
 * @example
 * if (isValidBrandId(userInput)) {
 *   // userInput 在此作用域内被推断为 BrandId 类型
 *   const config = brandRegistry[userInput]
 * }
 * 
 * @requirements 2.2
 */
export function isValidBrandId(brandId: string): brandId is BrandId {
  return Object.prototype.hasOwnProperty.call(brandRegistry, brandId)
}

// ============================================
// 品牌ID列表函数
// ============================================

/**
 * 获取所有品牌ID
 * 
 * @description 返回品牌注册表中所有已注册的品牌ID列表
 * @returns 品牌ID数组
 * 
 * @example
 * const brandIds = getAllBrandIds()
 * console.log(brandIds) // ['xingkou', 'xiading-macau', 'xiading-rokid', 'mrpp', 'xrugc']
 * 
 * @requirements 2.1
 */
export function getAllBrandIds(): BrandId[] {
  return Object.keys(brandRegistry) as BrandId[]
}

// ============================================
// 导出
// ============================================

export { brandRegistry }
