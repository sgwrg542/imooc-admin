<template>
  <div class="login-container">
    <el-form class="login-form" ref="loginFormRef" :model="form" :rules="loginRules">
      <div class="title-container">
        <h3 class="title">{{ $t('msg.login.title') }}</h3>
        <lang-select class="lang-select"></lang-select>
      </div>

      <el-form-item prop="username">
        <span class="svg-container">
          <el-icon>
            <Avatar />
          </el-icon>
        </span>
        <el-input
          v-model="form.username"
          placeholder="username"
          name="username"
          type="text"
        />
      </el-form-item>

      <el-form-item prop="password">
          <span class="svg-container">
            <svg-icon icon="https://res.lgdsunday.club/user.svg"></svg-icon>
          </span>
        <el-input
          v-model="form.password"
          placeholder="password"
          name="password"
          :type="showPassword ? 'text' : 'password'"
        />
        <span class="show-pwd" @click="togglePassword">
          <span class="svg-container">
            <svg-icon :icon="showPassword ? 'eye-open' : 'eye'"></svg-icon>
          </span>
        </span>
      </el-form-item>
<!-- 登录按钮 -->
      <el-button type="primary" :loading="loading" style="width: 100%; margin-bottom: 30px" @click="handleSubmit">{{ $t('msg.login.loginBtn') }}</el-button>
      <div class="tips" v-html="$t('msg.login.desc')"></div>
    </el-form>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Avatar } from '@element-plus/icons-vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { validatePassword } from './rules'
import { useStore } from 'vuex'
import router from '@/router'
import { useI18n } from 'vue-i18n'
import LangSelect from '@/components/LangSelect/index.vue'
import { watchSwitchLang } from '@/utils/i18n'
watchSwitchLang(() => {
  loginFormRef.value.validate()
})
// 判断表单是否为空
const loginFormRef = ref(null)
// 表单数据
const form = ref({
  username: 'admin',
  password: '123456'
})
// 显示密码
const showPassword = ref(false)
// 小眼睛切换
const togglePassword = () => {
  showPassword.value = !showPassword.value
}
const i18n = useI18n()
// 表单验证规则
const loginRules = {
  username: [{ required: true, trigger: 'blur', message: computed(() => { return i18n.t('msg.login.usernameRule') }) }],
  password: [
    {
      required: true,
      trigger: 'blur',
      validator: validatePassword()
    }
  ]
}
// 提交检验
const loading = ref(false)
const store = useStore()
const handleSubmit = () => {
  if (!loginFormRef.value) return
  loginFormRef.value.validate && loginFormRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      store
        .dispatch('user/login', form.value)
        .then(() => {
          loading.value = false
          // 登录成功后执行跳转
          router.push('/')
        })
        .catch(err => {
          console.log(err)
          loading.value = false
        })
      console.log('提交表单：', form.value)
    } else {
      console.log('表单校验失败')
    }
  })
}
</script>

<style lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #eee;
$cursor: #fff;

.login-container {
  min-height: 100%;
  width: 100%;
  background-color: $bg;
  overflow: hidden;
}

.login-form {
  position: relative;
  width: 520px;
  max-width: 100%;
  padding: 160px 35px 0;
  margin: 0 auto;
  overflow: hidden;

  :deep(.el-form-item) {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(0, 0, 0, 0.1);
    border-radius: 5px;
    color: #454545;
  }

  :deep(.el-input) {
    display: inline-block;
    height: 47px;
    width: 85%;

    // =========【新增核心代码，消除白色块】=========
    .el-input__wrapper {
      background: transparent ;
      box-shadow: none ;
    }
    // ============================================

    input {
      background: transparent;
      border: 0px;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      color: $light_gray;
      height: 47px;
      caret-color: $cursor;
    }
  }
}

.svg-container {
  padding: 6px 5px 6px 15px;
  color: $dark_gray;
  vertical-align: middle;
  display: inline-block;
}

.title-container {
  position: relative;
  .title {
    font-size: 26px;
    color: $light_gray;
    margin: 0px auto 40px auto;
    text-align: center;
    font-weight: bold;
  }
}

.show-pwd {
  position: absolute;
  right: 10px;
  top: 7px;
  font-size: 16px;
  color: $dark_gray;
  cursor: pointer;
  user-select: none;
 }
 ::v-deep .lang-select{
   position: absolute;
   top: 4px;
   right: 0;
   background-color: #fff;
   font-size: 22px;
   padding: 4px;
   border-radius: 4px;
   cursor: pointer;
   }
</style>
