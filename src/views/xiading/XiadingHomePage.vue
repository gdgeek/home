<script setup lang="ts">
import { computed, ref } from 'vue'
import { PhArrowUpRight } from '@phosphor-icons/vue'
import { useBrand } from '@/composables/useBrand'
import HomeShell from '@/components/home/HomeShell.vue'
import BrandHero from '@/components/home/BrandHero.vue'
import ToolExplorer from '@/components/home/ToolExplorer.vue'
import SceneGallery from '@/components/home/SceneGallery.vue'
import PartnershipSection from './sections/PartnershipSection.vue'
import { competitionLink } from './competition'

const { brandId, hero } = useBrand()
const coBranded = computed(() => brandId.value === 'xiading-rokid')
const links = computed(() => [
  ...(coBranded.value ? [{ text: '聯合品牌', url: '#partnership' }] : []),
  { text: '平台功能', url: '#features' },
  { text: '應用場景', url: '#scenes' },
  { text: '教育實踐', url: '#cases' },
  competitionLink,
])

const atlas = [
  { art: 'macau-city', title: '澳門 · 大三巴牌坊' },
  { art: 'macau-sea', title: '澳門 · 海事博物館' },
  { art: 'macau-race', title: '澳門 · 大賽車博物館' },
]
const tools = [
  { title: '可視化場景編輯器', desc: '把模型、音訊和影片放進同一個場景。調整角度和比例，預覽學生在眼鏡裡看到的世界。', image: '/images/ar-platform/UGC场景编辑器界面.webp' },
  { title: '邏輯拼圖', desc: '拼接觸發條件與動作，安排線索出現的時機，讓學生透過選擇推進故事。', image: '/images/ar-platform/拖拽程序生成工具.webp' },
  { title: '第三方視角', desc: '教師可透過平板跟隨學生的 AR 視角，在關鍵步驟提供指導。', image: '/images/ar-platform/三方视角，用户操作AR医疗头骨内容.webp' },
  { title: '多人互動協作', desc: '多台裝置一起進入同一個場景，學生可以分工觀察、互相提示，共同完成任務。', image: '/images/ar-platform/多人AR游戏，三方视角.webp' },
  { title: '大屏幕投屏', desc: '將 AR 畫面投放到課室屏幕，讓同學展示作品並分享創作思路。', image: '/images/ar-platform/用户操作AR医疗头骨内容.webp' },
]
const scenes = [
  { title: '戶外探索', desc: '在校園與公園尋找虛擬線索，讓一次實地考察成為一場互動任務。', image: '/images/ar-platform/澳门AR.webp?v=8869c81d017e' },
  { title: '校園沙盤', desc: '繞着模型觀察建築佈局，把地理、歷史與城市設計放在一起討論。', image: '/art/campus.webp' },
  { title: '科學課堂', desc: '把行星放在課桌上，從不同角度觀察天體的形態與運行。', image: '/art/classroom.webp' },
  { title: '醫療護理', desc: '放大器官模型，觀察人體結構，結合模擬護理情境練習操作。', image: '/art/medicine.webp' },
  { title: '口腔教學', desc: '旋轉牙齒模型，觀察牙面的細微結構，理解窩溝封閉的步驟。', image: '/art/dental.webp' },
  { title: '工業培訓', desc: '拆解虛擬機械，認識零件的連接方式，模擬維護流程。', image: '/art/industry.webp' },
  { title: '互動遊戲', desc: '學生在同一個 AR 場景裡各自扮演角色，合作解謎。', image: '/images/ar-platform/多人AR游戏，三方视角.webp' },
]
const chapters = [
  {
    title: '合作機構',
    entries: [
      ['澳門濠江中學', '實驗室班', '將 AI 與 AR 課程帶入常態班，讓學生在日常課堂體驗沉浸式學習。'],
      ['澳門勞校中學', '課程共創試點', '師生參與課程設計，透過作品創作與課堂試教完善教案。'],
      ['澳門科學館', '課程與師資培訓', '採用夏鼎 AI 與 AR 課程套件，開展教學與教師培訓。'],
    ],
  },
  {
    title: '課程定位',
    intro: '對標《高中教育階段資訊科技基本學力要求》（2024）四個範疇。保留原有課時、教材和評核，在資訊科技實訓室增加協作與動手實踐。',
    entries: [
      ['概念與認知', 'A-2 · A-8', '透過節點邏輯與 AI 建模，觀察演算法如何運作，認識人工智能三大技術基礎。'],
      ['應用與創作', 'B-1 · B-8', '從建模、腳本和互動設計到發佈，學生親手完成一件互動多媒體作品。'],
      ['溝通與合作', 'C-3 · C-4', '用多台裝置在同一場景協作，發佈作品時處理素材授權與知識產權。'],
      ['道德與責任', 'D-2 · D-6', '以澳門文化與國家科技成就為題材，標註 AI 生成內容，討論使用人工智能的倫理界線。'],
    ],
  },
  {
    title: '教研共創',
    entries: [
      ['華南師範大學', '教研共創', '張新華團隊參與課程教研共創。'],
      ['澳門城市大學', '教研共創', '參與 AI 與 AR 教育課程共創。'],
      ['澳門科技大學', '工程教育', '工程創新學院參與共創。'],
      ['澳門旅遊大學', '產學院共創', '與產學院共同設計教學內容。'],
    ],
  },
]
const partners: Record<string, string> = {
  '華南師範大學': 'scnu',
  '澳門城市大學': 'cityu',
  '澳門科技大學': 'must',
  '澳門旅遊大學': 'utm',
}
const chapter = ref(0)
</script>

<template>
  <HomeShell :brand="brandId" locale="zh-TW" :links="links" login="登入" :action="hero.primaryButtonText" :inverse="coBranded"
    :closing="coBranded ? '與夏鼎 × Rokid 一起設計下一堂課。' : '用 AR 講述你的澳門故事。'">
    <template #default="{ openLogin }">
      <template v-if="coBranded">
        <BrandHero locale="zh-TW" :slides="[{ art: 'ocean', title: '海洋探索' }]" eyebrow="澳門 AI / AR 教育聯合品牌"
          :copy="hero" target="#partnership" next-section="#partnership" @login="openLogin" />
        <PartnershipSection />
      </template>
      <BrandHero v-else locale="zh-TW" :slides="atlas" eyebrow="夏鼎科技　/　AI + AR 教育平台"
        :copy="hero" target="#cases" next-section="#features" @login="openLogin" />
      <ToolExplorer :artwork="coBranded ? 'macau-race' : 'macau-sea'" locale="zh-TW" tag="平台功能" heading="讓學生走進你設計的課堂" :tools="tools" />
      <SceneGallery locale="zh-TW" tag="應用場景" heading="從課室到城市" :scenes="scenes" />
      <section id="cases" class="block wrap">
        <p class="overline">教育實踐</p>
        <h2>在澳門，一起把課上好。</h2>
        <div class="chapters">
          <button v-for="(item, i) in chapters" :key="item.title" :aria-pressed="i === chapter"
            aria-controls="practice" @click="chapter = i">{{ item.title }}</button>
        </div>
        <div id="practice" aria-live="polite">
          <p v-if="chapters[chapter].intro" class="curriculum-intro">{{ chapters[chapter].intro }}</p>
          <article v-for="[name, topic, body] in chapters[chapter].entries" :key="name">
            <h3>
              <img v-if="partners[name]" :src="'/images/ar-platform/trust-' + partners[name] + '.webp'"
                :alt="partners[name] === 'utm' ? '澳門旅遊大學氹仔校區展望樓' : ''" loading="lazy" />
              {{ name }}
            </h3>
            <span>{{ topic }}</span><p>{{ body }}</p>
          </article>
        </div>
      </section>
    </template>
    <template #credits>
      <section class="credits" aria-labelledby="xiading-image-credits">
        <h2 id="xiading-image-credits">圖片來源與授權</h2>
        <p>澳門旅遊大學氹仔校區展望樓 ·
          <a href="https://commons.wikimedia.org/wiki/File:20250812_Campus_da_Taipa,_Universidade_de_Turismo_de_Macau.jpg">攝影：Yumeto</a>
          · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>（縮圖）
        </p>
      </section>
    </template>
    <template #closing>
      <a :href="competitionLink.url" class="competition">2026 首屆青少年 AR 創作大賽 · 澳門 <PhArrowUpRight /></a>
    </template>
  </HomeShell>
</template>

<style scoped lang="scss">
.chapters {
  display: flex;
  gap: clamp(16px, 3vw, 70px);
  margin-top: 38px;
  button {
    font-weight: 600; padding-block: 14px; color: var(--quiet);
    border-bottom: 3px solid transparent;
    &[aria-pressed=true], &:hover { color: var(--accent); border-bottom-color: currentColor; }
  }
}
.curriculum-intro { padding-block: 24px; max-width: 46em; line-height: 1.85; color: var(--quiet); }
.credits {
  color: var(--quiet); padding-bottom: 22px; font-size: 13px; line-height: 1.8;
  h2 { margin-bottom: 5px; font: 650 14px var(--sans); letter-spacing: normal; }
  a { text-decoration: underline; text-underline-offset: 3px; }
}
article {
  border-top: 1px solid var(--rule);
  padding-block: 34px;
  display: grid;
  grid-template-columns: 1.2fr .9fr 2fr;
  align-items: center;
  gap: 22px;
  h3 { display: flex; align-items: center; gap: 16px; font: 650 clamp(22px, 1.9vw, 36px) var(--display); }
  img { width: clamp(52px, 5vw, 92px); aspect-ratio: 1; object-fit: cover; border-radius: var(--radius); flex: none; }
  span { font-size: 15px; font-weight: 600; color: var(--accent); }
  p { color: var(--quiet); line-height: 1.75; text-wrap: pretty; }
}
.competition { display: inline-flex; align-items: center; gap: 14px; margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid; }
@media (max-width: 760px) {
  article { grid-template-columns: 1fr auto; gap: 12px; padding-block: 24px; }
  article p { grid-column: 1/-1; }
  article:has(img) { grid-template-columns: 1fr; }
  .chapters { font-size: 15px; margin-top: 22px; }
  .competition { font-size: 14px; }
}
</style>
