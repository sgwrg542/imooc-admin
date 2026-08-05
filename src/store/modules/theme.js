import { getItem, setItem } from '@/utils/storage'
import { MAIN_COLOR, DEFAULT_COLOR, MENU_BG } from '@/constant'
import variables from '@/styles/variables.scss'
export default {
  namespaced: true,
  state: () => ({
    variables,
    // element-plus 全局主色（控制按钮等，默认蓝色，不随背景变化）
    mainColor: getItem(MAIN_COLOR) || DEFAULT_COLOR,
    // 菜单背景色（独立于主色，改背景不影响按钮颜色）
    menuBg: getItem(MENU_BG) || variables.menuBg
  }),
  mutations: {
    /**
     * 设置 element-plus 全局主色
     */
    setMainColor (state, newColor) {
      state.mainColor = newColor
      setItem(MAIN_COLOR, newColor)
    },
    /**
     * 设置菜单背景色（仅影响侧边栏/菜单背景）
     */
    setMenuBg (state, newColor) {
      state.menuBg = newColor
      state.variables.menuBg = newColor
      setItem(MENU_BG, newColor)
    }
  }
}
