<script setup lang="ts">
import { ref } from 'vue'
import { PhArrowsOutSimple, PhMinus, PhPlus, PhX } from '@phosphor-icons/vue'
import type { BrandLocale } from '@/types/brand'
import { labels, twoDigits } from './controls'

defineProps<{
  tag: string
  heading: string
  tools: { title: string; desc: string; image: string }[]
  artwork: string
  locale: BrandLocale
}>()

const selected = ref(0)
const expanded = ref(true)
const preview = ref<HTMLDialogElement>()
function selectTool(index: number) {
  expanded.value = index !== selected.value || !expanded.value
  selected.value = index
}
</script>

<template>
  <section id="features" class="block" aria-labelledby="tools-heading">
    <div class="wrap tools-layout">
      <div class="tools-header">
        <p class="overline">{{ tag }}</p>
        <h2 id="tools-heading">{{ heading }}</h2>
      </div>
      <div class="tool-options">
        <div v-for="(tool, idx) in tools" :key="tool.title" class="tool">
          <h3>
            <button :aria-expanded="expanded && selected === idx" :aria-controls="'tool-' + idx" @click="selectTool(idx)">
              <small>{{ twoDigits(idx + 1) }}</small>{{ tool.title }}
              <PhMinus v-if="expanded && idx === selected" /><PhPlus v-else />
            </button>
          </h3>
          <p v-show="expanded && selected === idx" :id="'tool-' + idx">{{ tool.desc }}</p>
        </div>
      </div>
      <button class="tool-image" :class="{ illustrated: selected === 0 }" aria-haspopup="dialog"
        :aria-label="labels[locale].zoom + ' · ' + tools[selected].title" @click="preview?.showModal()">
        <img v-if="selected === 0" class="artwork" :src="'/art/' + artwork + '.webp'" alt="" loading="lazy" />
        <img :key="selected" class="product" :src="tools[selected].image" :alt="tools[selected].title" loading="lazy" />
        <span class="circle-action"><PhArrowsOutSimple /></span>
      </button>
    </div>
    <dialog ref="preview" :aria-label="tools[selected].title" @click.self="preview?.close()">
      <button class="circle-action" :aria-label="labels[locale].close" @click="preview?.close()"><PhX /></button>
      <img :src="tools[selected].image" :alt="tools[selected].title" loading="lazy" />
    </dialog>
  </section>
</template>

<style lang="scss" scoped>
.tools-layout {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 5.5fr);
  grid-template-areas: 'title picture' 'tools picture';
  column-gap: 7%;
  row-gap: clamp(32px, 3.5vw, 72px);
}
.tools-header { grid-area: title; }
.tool-options { grid-area: tools; }
.tool {
  border-top: 1px solid var(--rule);
  &:last-child { border-bottom: 1px solid var(--rule); }
  h3 { font-size: clamp(19px, 1.6vw, 30px); font-weight: 600; }
  button {
    display: grid;
    width: 100%;
    grid-template-columns: 2em 1fr 1em;
    align-items: center;
    padding: clamp(17px, 1.55vw, 33px) 0;
    text-align: left;
    &:hover, &[aria-expanded=true] { color: var(--accent); }
  }
  small { font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
  p { padding: 0 20px 26px clamp(38px, 3.2vw, 60px); color: var(--quiet); line-height: 1.8; text-wrap: pretty; }
}
.tool-image {
  grid-area: picture;
  position: relative;
  width: 100%;
  aspect-ratio: 1.2;
  align-self: center;
  display: grid;
  place-items: center;
  background: var(--tint);
  border-radius: var(--radius);
  cursor: zoom-in;
  overflow: hidden;
  img { display: block; position: absolute; transition: transform .5s; }
  .artwork { inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right; }
  .product {
    width: 90%;
    max-height: 80%;
    object-fit: contain;
    filter: drop-shadow(0 8px 16px rgb(12 33 64 / 18%));
  }
  &.illustrated .product {
    width: 53%;
    left: 6%;
    bottom: 8%;
    border: 3px solid #fff;
    border-radius: min(9px, var(--radius));
    box-shadow: 0 6px 20px #11284724;
  }
  &:hover .product { transform: scale(1.045); }
  .circle-action { position: absolute; bottom: 6%; right: 5%; color: var(--ink); border: none; background: var(--paper); }
}
dialog {
  margin: auto;
  border: none;
  background: transparent;
  width: fit-content;
  max-width: 96vw;
  max-height: 95dvh;
  padding-top: 55px;
  &::backdrop { background: rgb(7 12 23 / 90%); }
  img { display: block; max-height: 82dvh; object-fit: contain; }
  .circle-action { color: #fff; position: absolute; right: 5px; top: 5px; }
}
@media (min-width: 851px) {
  [data-brand="xiading-macau"] .tools-layout, [data-brand="xingkou"] .tools-layout {
    grid-template-columns: minmax(0, 5.5fr) minmax(0, 4fr);
    grid-template-areas: 'picture title' 'picture tools';
  }
}
@media (max-width: 850px) {
  .tools-layout { grid-template-columns: 100%; grid-template-areas: 'title' 'picture' 'tools'; gap: 26px; }
  .tool p { padding-bottom: 18px; font-size: 15px; }
  .tool-image { aspect-ratio: 1.48; }
  .tool-image .circle-action { bottom: 12px; right: 12px; }
}
</style>
