<template>
  <div class="navbar">
    <div class="navbar-left">
      <hamburger class="hamburger-container" />
      <breadcrumb id="guide-breadcrumb" class="breadcrumb-container" />
    </div>
    <div class="right-menu">
      <guide class="right-menu-item hover-effect" />
      <header-search class="right-menu-item hover-effect"></header-search>
      <screenfull class="right-menu-item hover-effect" />
      <ThemePicker class="right-menu-item hover-effect"></ThemePicker>
      <!-- 头像 -->
       <lang-select class="right-menu-item hover-effect" />
      <el-dropdown class="avatar-container" trigger="click">
        <div class="avatar-wrapper">
          <el-avatar shape="square" :size="40">
            <img :src="avatarSrc" @error="onAvatarError" alt="avatar" />
          </el-avatar>
          <i class="el-icon-s-tools"></i>
        </div>
        <template #dropdown>
          <el-dropdown-menu class="user-dropdown">
            <router-link to="/">
              <el-dropdown-item>{{ $t('msg.navBar.home') }} </el-dropdown-item>
            </router-link>
            <a target="_blank" href="">
              <el-dropdown-item>{{ $t('msg.navBar.course') }}</el-dropdown-item>
            </a>
            <el-dropdown-item divided @click="logout">
              {{ $t('msg.navBar.logout') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, watchEffect } from 'vue'
import Hamburger from '@/components/Hamburger.vue'
import Breadcrumb from '@/components/Breadcrumb/index.vue'
import LangSelect from '@/components/LangSelect'
import ThemePicker from '@/components/ThemeSelect/index'
import screenfull from '@/components/Screenfull'
import HeaderSearch from '@/components/HeaderSearch'
import Guide from '@/components/Guide'

const store = useStore()

// 默认占位 svg 小图，避免外部图片 403/404 时破图
const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect fill='%23cccccc' width='100%' height='100%'/></svg>"
const avatarSrc = ref(defaultAvatar)

// 当 store 中的 userInfo.avatar 变化时，更新 avatarSrc
watchEffect(() => {
  const src = store.getters.userInfo && store.getters.userInfo.avatar
  avatarSrc.value = src || defaultAvatar
})

const onAvatarError = (e) => {
  e.target.src = defaultAvatar
}

const logout = () => {
  store.dispatch('user/logout')
}

</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    // hover 动画
    transition: background 0.5s;

    &:hover {
      background: rgba(0, 0, 0, 0.1);
    }
   }
   .breadcrumb-container {
    float: left;
  }
}
.left-menu {
  display: flex;
  align-items: center;
}
.right-menu {
  display: flex;
  align-items: center;
  float: right;
  padding-right: 16px;
  ::v-deep .right-menu-item {
      display: inline-block;
      padding: 0 18px 0;
      font-size: 24px;
      color: #5a5e66;
      vertical-align: text-bottom;
      &.hover-effect {
        cursor: pointer;
      }
    }
 }
::v-deep .avatar-container {
  cursor: pointer;
  .avatar-wrapper {
    margin-top: 5px;
    position: relative;
    .el-avatar {
      --el-avatar-background-color: none;
      margin-right: 12px;
    }
  }
}
</style>
