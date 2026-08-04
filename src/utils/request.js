import axios from 'axios'
import { getItem } from '@/utils/storage'
import { TOKEN } from '@/constant'
import { ElMessage } from 'element-plus'
import { isCheckTimeout } from './auth'
import store from '@/store'
// axios实例
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // 自动读取对应环境变量
  timeout: 5000
})
// 请求拦截器
service.interceptors.request.use(
  (config) => {
    config.headers.icode = 'helloqianduanxunlianying'
    // 在这个位置统一注入 token，避免直接依赖 store（防止循环依赖）
    if (store.getters.token) {
      if (isCheckTimeout()) {
        // 登出操作
        store.dispatch('user/logout')
        return Promise.reject(new Error('token 失效'))
      }
    }
    // 配置国际化接口
    config.headers['Accept-language'] = store.getters.language
    const token = getItem(TOKEN)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config // 必须返回config
  },
  (error) => {
    ElMessage.error(error.message)
    return Promise.reject(error)
  }
)

// 响应拦截器：统一处理后端返回的 { success, message, data } 结构
service.interceptors.response.use(
  (response) => {
    // 后端返回格式：{ success: boolean, message: string, data: any }
    const res = response.data
    const { success, message, data } = res
    if (success) {
      // 返回真正的业务数据（例如 { token, user }）
      return data
    } else {
      ElMessage.error(message || 'Error')
      return Promise.reject(new Error(message || 'Error'))
    }
  },
  (error) => {
    // 处理token超时的的问题
    if (
      error.response &&
      error.response.data &&
      error.response.data.code === 401
    ) {
      store.dispatch('user/logout')
    }
    ElMessage.error(error.message)
    return Promise.reject(error)
  }
)
export default service
