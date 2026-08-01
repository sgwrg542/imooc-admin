export default {
  namespaced: true,
  state: () => ({
    sidebarOpened: true,
    cssVar: {
      menuBg: '#304156',
      menuText: '#bfcbd9',
      menuActiveText: '#409EFF'
    }
  }),
  mutations: {
    triggerSidebarOpened (state) {
      state.sidebarOpened = !state.sidebarOpened
    },
    // 可选：主题切换mutation，如果后面要换肤用到
    setCssVar (state, payload) {
      state.cssVar = payload
    }
  },
  actions: {}
}
