<template>
  <el-timeline>
    <el-timeline-item
      v-for="item in chaptData"
      :key="item.id"
      :timestamp="item.timestamp"
      placement="top"
    >
      <el-card>
        <h4>{{ item.content }}</h4>
      </el-card>
    </el-timeline-item>
  </el-timeline>
</template>

<script setup>
import { chapter } from '@/api/user'
import { watchSwitchLang } from '@/utils/i18n'
import { ref } from 'vue'

const chaptData = ref([])
const getChapterData = async () => {
  chaptData.value = await chapter()
}
getChapterData()
// 监听语言切换
watchSwitchLang(getChapterData)
</script>
<style></style>
