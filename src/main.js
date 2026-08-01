import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import installElementPlus from './plugins/element'
import * as icons from '@element-plus/icons'
import '@/styles/index.scss'
import installIcon from '@/icons'
import '@/permission'

const app = createApp(App)
installElementPlus(app)
installIcon(app)
// 循环全局注册所有图标组件
Object.keys(icons).forEach(key => {
  app.component(key, icons[key])
})
app.use(store).use(router).mount('#app')
