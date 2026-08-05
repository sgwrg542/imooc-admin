import { getUserInfo, login } from '@/api/sys'
import md5 from 'md5'
import { setItem, getItem, removeAllItem } from '@/utils/storage'
import { TOKEN } from '@/constant'
import router, { resetRouter } from '@/router'
import { setTimeStamp } from '@/utils/auth'

export default {
  namespaced: true,
  state: () => ({
    // 初始化：从本地存储读取token，实现页面刷新token不丢失
    token: getItem(TOKEN) || '',
    userInfo: {}
  }),
  mutations: {
    // 设置token，同时存入localStorage持久化
    setToken (state, token) {
      state.token = token
      setItem(TOKEN, token)
    },
    setUserInfo (state, userInfo) {
      state.userInfo = userInfo
    }
  },
  actions: {
    /**
     * 登录请求action
     * @param {Object} context
     * @param {Object} userInfo 登录表单 {username,password}
     */
    login (context, userInfo) {
      const { username, password } = userInfo
      return new Promise((resolve, reject) => {
        login({
          username,
          password: md5(password) // 密码md5加密传输
        })
          .then(data => {
            // 临时打印接口返回，确认 token 的位置
            console.log('login response data =>', data)
            // 兼容后端返回结构：可能为 { token }，也可能是 { data: { token } }
            const token = data && (data.token || (data.data && data.data.token))

            if (token) {
              context.commit('setToken', token)
            } else {
              console.warn('未在 login 返回中找到 token')
            }
            resolve()
            // 保存登录时间
            setTimeStamp()
            resolve()
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    async getUserInfo (context) {
      const res = await getUserInfo()
      context.commit('setUserInfo', res)
      return res
    },
    async logout (context) {
      resetRouter()
      context.commit('setToken', '')
      context.commit('setUserInfo', {})
      removeAllItem()
      router.push('/login')
    }
  }
}
