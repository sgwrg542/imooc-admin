// import variables from '@/styles/variables.scss'
import { MAIN_COLOR } from '@/constant'
import { getItem } from '@/utils/storage'
import { generateColors } from '@/utils/theme'

const defaultMenuBg = '#304156'

/**
 * 判断颜色是否为浅色（用于侧边栏文字颜色自适应）
 * @param {string} color 形如 #304156 或 #fff 的颜色
 * @returns {boolean} 浅色返回 true
 */
const isLightColor = color => {
  if (!color) return false
  let hex = color.replace('#', '')
  // 兼容 #fff 这类三位缩写
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map(c => c + c)
      .join('')
  }
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  // 感知亮度（人眼加权），> 180 视为浅色
  return 0.299 * r + 0.587 * g + 0.114 * b > 180
}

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
  cssVar: state => {
    // 菜单背景色：主题 state > 默认深蓝（与 element-plus 主色解耦）
    const menuBg = state.theme.menuBg || defaultMenuBg
    // 根据背景色明暗自适应文字颜色：浅色背景 → 深色文字；深色背景 → 浅色文字（默认主题保持不变）
    const isLight = isLightColor(menuBg)
    return {
      ...state.theme.variables,
      ...generateColors(getItem(MAIN_COLOR)),
      // 浅色背景下选中项使用品牌蓝以突出区分；深色背景下保持默认金色
      menuActiveText: isLight ? '#409eff' : '#ffc53d',
      menuText: isLight ? '#303133' : '#ffffff',
      // 浅色背景下选中子菜单标题同样使用品牌蓝；深色背景下保持默认
      subMenuActiveText: isLight
        ? '#409eff'
        : state.theme.variables.subMenuActiveText,
      menuBg
    }
  },
  sidebarOpened: state => state.app.sidebarOpened,
  language: state => state.app.language,
  tagsViewList: state => state.app.tagsViewList
}

export default getters
