// 根据浏览器语言，设置系统默认语言，优先级最高
import { createI18n } from "vue-i18n";
import { setLangFromBrowser } from '@/utils/switchLanguage.js'
const browserLang = navigator.language
const langFromBrowser = setLangFromBrowser(browserLang)
let local = 'en'

if (langFromBrowser) {
  local = langFromBrowser
}
const messages = {
  en: {
    welcome: "Welcome",
    goodbye: "Goodbye",
    hello: "Hello, {name}!",
    date: {
      selectDate: "Select a date",
      day: "Day",
      month: "Month",
      year: "Year"
    },
    errors: {
      required: "This field is required.",
      invalidEmail: "Invalid email address."
    }
  },
  zh_CN: {
    welcome: "欢迎",
    goodbye: "再见",
    hello: "你好，{name}!",
    date: {
      selectDate: "选择日期",
      day: "日",
      month: "月",
      year: "年"
    },
    errors: {
      required: "此字段为必填项。",
      invalidEmail: "电子邮件地址无效。"
    }
  }
};


const i18n = createI18n({
  locale: local, // 设置当前语言类型
  legacy: false, // 如果要支持compositionAPI，此项必须设置为false;
  globalInjection: true, // 全局注册$t方法
  silentTranslationWarn: true,// 去掉警告
  missingWarn: false,
  silentFallbackWarn: true,//抑制警告
  missing: (locale, key) => {
  },
  messages,
});

export default i18n;