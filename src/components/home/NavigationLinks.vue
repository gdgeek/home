<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { NavigationItem } from './links'

defineProps<{ items: NavigationItem[] }>()
defineEmits<{ navigate: [] }>()
</script>

<template>
  <template v-for="item in items" :key="item.url">
    <RouterLink v-if="item.router" :to="item.url" @click="$emit('navigate')">{{ item.text }}</RouterLink>
    <a v-else :href="item.url" @click="$emit('navigate')">{{ item.text }}</a>
  </template>
</template>
