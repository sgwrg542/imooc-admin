// import variables from '@/styles/variables.scss'
import { MAIN_COLOR } from '@/constant'
import { getItem } from '@/utils/storage'
import { generateColors } from '@/utils/theme'

const defaultMenuBg = '#304156'
const getters = {
  /**
   * @returns true 表示已存在用户信息
   */
  hasUserInfo: state => {
    return JSON.stringify(state.user.userInfo) !== '{}'
  },
  mainColor: state => state.theme.mainColor,
  token: state => state.user.token,
  // userInfo: state => state.user.userInfo,
  userInfo: state => ({ ...state.user.userInfo, avatar: '/img/avtor.jpeg' }),
  cssVar: state => ({
    ...state.theme.variables,
    ...generateColors(getItem(MAIN_COLOR)),
    menuActiveText: '#ffc53d',
    menuText: '#000000',
    // 优先级：主题变量 > 旧缓存颜色 > 默认灰色
    menuBg: state.theme.variables?.menuBg || getItem(MAIN_COLOR) || defaultMenuBg
  }),
  sidebarOpened: state => state.app.sidebarOpened,
  language: state => state.app.language,
  tagsViewList: state => state.app.tagsViewList
}

export default getters
