<template>
  <div class="app-wrapper " :class="[$store.getters.sidebarOpened ? 'openSidebar' : 'hideSidebar']">
   <!-- 左侧 menu -->
    <sidebar
      id="guide-sidebar"
      class="sidebar-container"
      :style="{ backgroundColor: $store.getters.cssVar.menuBg}"
    />
    <div class="main-container">
      <div class="fixed-header">
        <!-- 顶部的 navbar -->
        <navbar />
        <!-- tags -->
         <tags-view> id="guide-tags"</tags-view>
      </div>
      <!-- 内容区 -->
      <app-main />
    </div>
  </div>
</template>

<script setup>
// 导入三个布局子组件
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import AppMain from './components/AppMain'
import TagsView from '@/components/TagsView'
// import variables from '@/styles/variables.scss'
</script>

<style lang="scss" scoped>
@import '~@/styles/mixin.scss';
@import '~@/styles/variables.scss';

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width #{$sideBarDuration};
}

// 重点新增：侧边栏收起时，重新计算宽度
.app-wrapper.hideSidebar {
  .fixed-header {
    width: calc(100% - 54px);
  }
 }

.sidebar-container {
  // 让内部顶层容器继承父级动态背景，不再写死静态颜色
  :deep(.el-scrollbar) {
    background-color: inherit;
  }
  :deep(.el-menu) {
    background-color: inherit;
  }
}
</style>
