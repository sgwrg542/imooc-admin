<template>
<div>
 <svg-icon
 id="guide-full"
    :icon="isFullscreen ? 'exit-fullscreen' : 'fullscreen'"
    @click="onToggle"
    />
</div>
</template>

<script setup>
import screenfull from 'screenfull'
import { onMounted, ref } from 'vue'

const isFullscreen = ref(false)
// 监听变化
const change = () => {
  isFullscreen.value = screenfull.isFullscreen
}
// 切换事件
const onToggle = () => {
  screenfull.toggle()
}
// 设置监听器
onMounted(() => {
  screenfull.on('change', change)
})
// 删除监听器
onMounted(() => {
  screenfull.off('change', change)
})
</script>

<style lang="scss" scoped>
</style>
