import { createI18n } from 'vue-i18n'
import mZhLocale from './lang/zh'
import mEnLocale from './lang/en'
import store from '@/store'

const messages = {
  en: {
    msg: {
      ...mEnLocale
    }
  },
  zh: {
    msg: {
      ...mZhLocale
    }
  }
}

function getLanguage () {
  // 存在store语言就读取，不存在默认中文zh
  return (store && store.getters && store.getters.language) || 'zh'
}

const i18n = createI18n({
  // 使用 Composition API 模式，则需要将其设置为false
  legacy: false,
  // 全局注入 $t 函数
  globalInjection: true,
  locale: getLanguage(),
  missingWarn: false, // 关闭找不到key警告
  fallbackWarn: false, // 关闭降级查找警告
  messages
})

export default i18n
