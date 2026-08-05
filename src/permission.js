import router from './router'
import store from './store'

// 白名单：无需登录就能访问的页面
const whiteList = ['/login']

/**
 * 路由前置守卫
 */
router.beforeEach(async (to, from, next) => {
  // 1. 存在token（已登录）
  if (store.getters.token) {
    // 如果已经登录，还想去登录页 → 强制跳转到首页
    if (to.path === '/login') {
      next('/')
    } else {
      // 判断用户资料是否获取
      // 若不存在用户信息，则需要获取用户信息
      if (!store.getters.hasUserInfo) {
        const { permission } = await store.dispatch('user/getUserInfo')
        // 处理用户权限，筛选出需要添加的权限
        const filterRoutes = await store.dispatch(
          'permission/filterRoutes',
          permission.menus
        )
        // 利用addRoute添加循环
        filterRoutes.forEach(item => {
          router.addRoute(item)
        })
        // 添加完动态路由，后主动跳转
        return next(to.path)
      }
      // 放行，进入目标页面
      next()
    }
  } else {
    // 2. 没有token（未登录）
    // 判断是否在白名单内
    if (whiteList.includes(to.path)) {
      next()
    } else {
      // 不在白名单，强制跳转登录页
      next('/login')
    }
  }
})
