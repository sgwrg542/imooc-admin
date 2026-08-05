<template>
  <!-- 一级 menu 菜单 -->
<el-menu
    :default-active="activeMenu"
    :collapse="!$store.getters.sidebarOpened"
    :background-color="$store.getters.cssVar.menuBg"
    :text-color="$store.getters.cssVar.menuText"
    :active-text-color="$store.getters.cssVar.menuActiveText"
    :style="{ '--menu-sub-active-text': $store.getters.cssVar.subMenuActiveText }"
    :unique-opened="true"
    router
>
    <sidebar-item
      v-for="item in routes"
      :key="item.path"
      :route="item"
    ></sidebar-item>
  </el-menu>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { filterRouters, generateMenus } from '@/utils/route'
import SidebarItem from './sidebarItem.vue'

// import { useStore } from 'vuex'
// const store = useStore()
// // console.log('store实例：', store)
// console.log('cssVar：', store.getters.cssVar)
// console.log(store.getters['app/cssVar'].menuActiveText)

const router = useRouter()
const routes = computed(() => {
  const filterRoutes = filterRouters(router.getRoutes())
  return generateMenus(filterRoutes)
})
console.log(routes.value)
// 计算高亮 menu 的方法
const route = useRoute()
const activeMenu = computed(() => {
  const { path } = route
  return path
})

</script>
