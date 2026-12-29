<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { PhArrowUpRight, PhMoon, PhSun } from '@phosphor-icons/vue'
import { getBrandConfig } from '@/config/brandRegistry'
import HomeShell from '@/components/home/HomeShell.vue'
import BrandHero from '@/components/home/BrandHero.vue'
import ToolExplorer from '@/components/home/ToolExplorer.vue'
import SceneGallery from '@/components/home/SceneGallery.vue'
import SlideControls from '@/components/home/SlideControls.vue'

const system = window.matchMedia?.('(prefers-color-scheme: dark)')
const storedTheme = localStorage.getItem('mrpp-theme')
const dark = ref(storedTheme ? storedTheme === 'dark' : system?.matches ?? true)
function followSystem(event: MediaQueryListEvent) {
  if (!localStorage.getItem('mrpp-theme')) dark.value = event.matches
}
function toggleTheme() {
  dark.value = !dark.value
  localStorage.setItem('mrpp-theme', dark.value ? 'dark' : 'light')
}
system?.addEventListener('change', followSystem)
onUnmounted(() => system?.removeEventListener('change', followSystem))

const { hero } = getBrandConfig('mrpp')!
const links = [
  { text: '核心能力', url: '#features' },
  { text: '实训场景', url: '#scenes' },
  { text: '合作案例', url: '#cases' },
  { text: '硬件设备', url: '#device' },
  { text: '技术合作', url: '#partners' },
]
const tools = [
  { title: '可视化场景编辑', desc: '拖入设备模型，摆放零件和工具，设置学员进入场景时看到的第一步操作。', image: '/images/ar-platform/UGC场景编辑器界面.webp' },
  { title: 'AI 生成三维素材', desc: '输入文字描述或参考图片，生成模型素材，再放入你的课程。', image: '/art/engine.webp' },
  { title: '手势与语音交互', desc: '用手势选取、移动虚拟物体，双手忙于实操时也可以通过语音控制。', image: '/images/ar-platform/女士操作Rokid AR Studio.webp' },
  { title: '逻辑编排', desc: '用积木连接触发条件和操作反馈，学员完成一个步骤后可以继续下一个任务。', image: '/images/ar-platform/拖拽程序生成工具.webp' },
  { title: '多设备协作与投屏', desc: '同步不同设备的视角，把学员的操作投放到大屏幕上，便于教师讲评。', image: '/images/ar-platform/三方视角，用户操作AR医疗头骨内容.webp' },
  { title: '应用打包与发布', desc: '在线构建并打包实训应用，部署到设备进行测试和教学。', image: '/images/ar-platform/本课程操作AR内容.webp' },
]
const scenes = [
  { title: '工业设备实训', desc: '沿着机械臂逐个检查关节，模拟设备拆装与维护流程。', image: '/art/industry.webp' },
  { title: '医学教学', desc: '在真实空间里放大人体模型，从不同方向观察组织结构。', image: '/art/medicine.webp' },
  { title: '校园沙盘与展厅', desc: '用立体沙盘展现校园和建筑，在模型上叠加历史信息。', image: '/art/campus.webp' },
  { title: '护理技能实训', desc: '在虚拟情境中分步演练护理流程，反复练习关键操作。', image: '/images/ar-platform/婴幼儿护理 外伤处理.webp' },
  { title: '多人协作体验', desc: '在同一个空间里同步任务进度，通过团队配合完成目标。', image: '/art/play.webp' },
]
const projects = [
  ['高校 AR 教育合作', '把 MR 课件开发引入专业教学和科研项目，培养空间计算应用开发能力。'],
  ['中学创客工作坊', '学生分组设计校园导览、文化展示等作品，在制作中学习空间交互。'],
  ['科技馆互动展项', '围绕展品设计交互体验，让观众在观察和操作中理解科学原理。'],
]
const devices = [
  { title: '教育实训', desc: 'Rokid Max Pro AR 眼镜搭配 Station Pro 空间计算主机，支持 6DoF 空间定位、手势和语音交互。', img: '/images/rokid/rokid-person-using.webp' },
  { title: '空间办公', desc: '在多个虚拟屏幕之间切换课件、视频和文档，边看示范边练习。', img: '/images/rokid/rokid-scene-work.webp' },
  { title: '沉浸影音', desc: '用虚拟大屏和空间声场观看操作示范，回顾训练中的细节。', img: '/images/rokid/rokid-bigscreen.webp' },
  { title: '互动娱乐', desc: '连接游戏设备，体验高刷新率画面与空间互动。', img: '/images/rokid/rokid-scene-game.webp' },
]
const device = ref(0)
</script>

<template>
  <HomeShell brand="mrpp" locale="zh-CN" :links="links" :inverse="dark" :dark="dark"
    login="登录" :action="hero.primaryButtonText" closing="搭建你的第一个实训场景。">
    <template #tools>
      <button class="theme-switch" :aria-label="dark ? '切换到浅色模式' : '切换到深色模式'" @click="toggleTheme">
        <PhSun v-if="dark" :size="22" /><PhMoon v-else :size="22" />
      </button>
    </template>
    <template #default="{ openLogin }">
      <BrandHero locale="zh-CN" :slides="[{ art: dark ? 'engine' : 'engine-light', title: '航空动力' }]"
        eyebrow="Rokid AR 创作平台　/　职业教育" :copy="hero" target="#scenes" next-section="#features" @login="openLogin" />
      <ToolExplorer artwork="engine" locale="zh-CN" tag="核心能力" heading="从三维模型到实训课程" :tools="tools" />
      <SceneGallery locale="zh-CN" tag="实训场景" heading="把实训带到现场" :scenes="scenes" />
      <section id="cases" class="block wrap">
        <p class="overline">合作案例</p>
        <h2>教室、实验室与展厅</h2>
        <div class="projects">
          <article v-for="[title, text] in projects" :key="title">
            <h3>{{ title }}</h3><p>{{ text }}</p>
          </article>
        </div>
      </section>
      <section id="device" class="tinted block">
        <div class="wrap device">
          <div>
            <p class="overline">硬件设备</p>
            <h2>Rokid AR Studio</h2>
            <div class="specs">
              <span>50°<small>视场角</small></span><span>120 Hz<small>最高刷新率</small></span>
              <span>76 g<small>眼镜重量</small></span>
            </div>
            <div aria-live="polite">
              <h3>{{ devices[device].title }}</h3>
              <p>{{ devices[device].desc }}</p>
            </div>
            <SlideControls v-model="device" locale="zh-CN" :count="devices.length" />
          </div>
          <img :src="devices[device].img" :alt="devices[device].title" loading="lazy" />
        </div>
      </section>
      <section id="partners" class="wrap block partners">
        <p class="overline">技术合作</p>
        <h2>Rokid 灵伴科技</h2>
        <p>从 AR 眼镜与空间计算主机，到课程内容、设备部署和课堂应用，为院校与企业提供混合现实实训方案。</p>
        <a class="action-text" href="https://global.rokid.com" target="_blank" rel="noopener noreferrer">
          访问 Rokid 官网 <PhArrowUpRight />
        </a>
      </section>
    </template>
  </HomeShell>
</template>

<style lang="scss" scoped>
.theme-switch { display: grid; place-items: center; width: 36px; height: 44px; }
.projects { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5vw; margin-top: 54px; }
article { padding-top: 32px; border-top: 1px solid var(--rule); }
h3 { font-size: clamp(20px, 1.65vw, 32px); font-weight: 600; }
article p, .device div[aria-live] p, .partners p:not(.overline) {
  margin-top: 16px; line-height: 1.85; color: var(--quiet); max-width: 36em;
}
.device { display: grid; grid-template-columns: 1fr 1.2fr; align-items: center; gap: 7%; }
.device img { width: 100%; aspect-ratio: 1.28; object-fit: cover; border-radius: var(--radius); }
.specs {
  margin-block: 36px;
  display: flex;
  gap: clamp(24px, 4vw, 74px);
  span { font-size: clamp(24px, 2.2vw, 43px); letter-spacing: -.04em; font-weight: 600; line-height: 1.3; }
  small { display: block; color: var(--quiet); font-weight: 500; font-size: 14px; letter-spacing: normal; margin-top: 10px; }
}
.pager, .partners a { margin-top: 30px; }
@media (max-width: 820px) {
  .projects, .device { grid-template-columns: 1fr; gap: 26px; }
  .projects { margin-top: 28px; }
  article { padding-top: 22px; }
  .device img { aspect-ratio: 1.55; }
}
@media (max-width: 365px) {
  .theme-switch { width: 26px; }
}
</style>
