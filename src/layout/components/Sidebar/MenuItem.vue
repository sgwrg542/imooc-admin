<template>
  <div class="submenu-title-wrap">
    <el-icon v-if="iconComponent" class="sub-el-icon">
      <component :is="iconComponent" />
    </el-icon>
    <i v-else-if="isElIcon" class="sub-el-icon" :class="icon"></i>
    <svg-icon v-else :icon="icon" />
    <span class="menu-title">{{ generateTitle(title) }}</span>
  </div>
</template>

<script setup>
import { generateTitle } from '@/utils/i18n'
import { defineProps, computed, getCurrentInstance } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  }
})

const isElIcon = computed(() => props.icon.startsWith('el-icon-'))
const iconComponent = computed(() => {
  if (!isElIcon.value) return null
  const suffix = props.icon.replace(/^el-icon-/, '')
  const name = suffix
    .split('-')
    .map(item => item.charAt(0).toUpperCase() + item.slice(1))
    .join('')

  const instance = getCurrentInstance()
  if (!instance) return null

  return instance.appContext.components[name] ? name : null
})
</script>

<style lang="scss" scoped>

</style>
