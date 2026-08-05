import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import installElementPlus from './plugins/element'
import * as icons from '@element-plus/icons'
import '@/styles/index.scss'
import installIcon from '@/icons'
import '@/permission'
import i18n from '@/i18n'
// filter
import installFilter from '@/filters'
import installDirective from '@/directives'

const app = createApp(App)
installElementPlus(app)
installFilter(app)
installIcon(app)
installDirective(app)
// 循环全局注册所有图标组件
Object.keys(icons).forEach(key => {
  app.component(key, icons[key])
})
app.use(store)
app.use(router)
app.use(i18n)

// mount 放到最后一行！
app.mount('#app')
