import ElementPlus from 'element-plus'
// css路径修改
import 'element-plus/dist/index.css'
// 语言包路径修改
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

export default (app) => {
  app.use(ElementPlus, {
    locale: zhCn
  })
}
