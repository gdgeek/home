<script setup lang="ts">
import { getBrandConfig } from '@/config/brandRegistry'
import HomeShell from '@/components/home/HomeShell.vue'
import BrandHero from '@/components/home/BrandHero.vue'
import ToolExplorer from '@/components/home/ToolExplorer.vue'
import SceneGallery from '@/components/home/SceneGallery.vue'
import CaseStories from '@/components/home/CaseStories.vue'
import HomeNews from '@/components/home/HomeNews.vue'

const { hero } = getBrandConfig('xingkou')!
const links = [
  { text: '平台功能', url: '#feature' },
  { text: '应用场景', url: '#scene' },
  { text: '教学案例', url: '#case' },
  { text: '新闻动态', url: '#news' },
]
const slides = [
  { art: 'book-nature', title: '自然科学' },
  { art: 'book-space', title: '天文探索' },
  { art: 'book-history', title: '历史人文' },
]
const tools = [
  { title: '教育素材库', desc: '从素材库中选取学科模型，调整大小、位置和角度，把教学重点放到学生眼前。', image: '/images/ar-platform/UGC场景编辑器界面.webp' },
  { title: '可视化编辑器', desc: '用积木连接触发条件和动作，设计点按、移动和答题环节，无需编写代码。', image: '/images/ar-platform/拖拽程序生成工具.webp' },
  { title: '课堂投屏', desc: '教师用平板查看学生的 AR 视角，把一个人的操作分享给全班，逐步讲解。', image: '/images/ar-platform/三方视角，用户操作AR医疗头骨内容.webp' },
  { title: '多终端体验', desc: '同一份作品可以在 iPad 和 Rokid AR 眼镜上体验，适合小组探索与课堂展示。', image: '/images/ar-platform/女士操作Rokid AR Studio.webp' },
]
const scenes = [
  { title: '科学探究', desc: '把太阳系带到课桌上，从不同角度观察行星和它们的轨道。', image: '/art/classroom.webp' },
  { title: '生命与健康', desc: '从人体结构到护理知识，借助三维模型练习观察与讲解。', image: '/art/medicine.webp' },
  { title: '工业展示', desc: '把机械设备搬进教室，拆开部件，研究它们如何配合运转。', image: '/art/industry.webp' },
  { title: '互动游戏', desc: '把学科问题藏进校园，在分组探索中一起寻找线索。', image: '/art/play.webp' },
  { title: '口腔教学', desc: '放大牙齿模型，从牙面结构出发，了解窝沟封闭的过程。', image: '/art/dental.webp' },
]
const stories = [
  { org: '北京市第四中学', quote: '星扣AR让物理课堂焕然一新，学生学习兴趣大幅提升。', person: '张老师', role: '物理科教学组长' },
  { org: '上海交通大学附属中学', quote: '学生使用iPad和Rokid AR眼镜进行创作，培养了创新思维和动手能力。', person: '李主任', role: 'STEAM教育负责人' },
  { org: '深圳中学', quote: '零门槛的操作让每位老师都能轻松制作AR课件，大大提升了备课效率。', person: '王校长', role: '教务主任' },
]
</script>

<template>
  <HomeShell brand="xingkou" locale="zh-CN" :links="links" login="登录" :action="hero.primaryButtonText" closing="设计你的第一堂 AR 课。">
    <template #default="{ openLogin }">
      <BrandHero locale="zh-CN" :slides="slides" eyebrow="星扣 AR 创作平台 · 教育版"
        :copy="hero" target="#case" next-section="#value" @login="openLogin" />
      <section id="value" class="wrap learning">
        <div><h2>教师备课</h2><p>把教材图片、模型和语音组合成互动课件。</p></div>
        <div><h2>学生创作</h2><p>用自己搭建的场景，向同学展示研究成果。</p></div>
        <div><h2>校园实践</h2><p>从学科课堂到跨学科社团，共用一套创作工具。</p></div>
      </section>
      <div id="feature" class="section-alias">
        <ToolExplorer artwork="book-space" locale="zh-CN" tag="平台功能" heading="从备课到展示" :tools="tools" />
      </div>
      <div id="scene" class="section-alias">
        <SceneGallery locale="zh-CN" tag="应用场景" heading="在课堂里探索世界" :scenes="scenes" />
      </div>
      <div id="case" class="section-alias">
        <CaseStories locale="zh-CN" tag="教学案例" heading="听听一线老师怎么说" :stories="stories" />
      </div>
      <HomeNews locale="zh-CN" heading="新闻动态" more="查看全部新闻" />
    </template>
  </HomeShell>
</template>

<style scoped lang="scss">
.learning {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding-block: clamp(46px, 5vw, 84px);
  gap: 36px;
  border-bottom: 1px solid var(--rule);
  h2 { font-size: clamp(23px, 1.8vw, 36px); color: var(--accent); }
  p { margin-top: 14px; line-height: 1.7; color: var(--quiet); }
}
@media (max-width: 760px) {
  .learning { grid-template-columns: 1fr; gap: 23px; }
  .learning p { margin-top: 6px; }
}
</style>
