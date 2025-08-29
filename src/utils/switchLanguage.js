import {useGlobalStore} from '@/store/index'

export function dowhat(){
  const a = useGlobalStore
  // 示例不多写了
  // 这里用了store
}
// const a= useGlobalStore()
// function
// 根据浏览器语言，设置系统默认语言
// @params {string} lang 浏览器语言
// @return {string} 系统默认语言
export function setLangFromBrowser(browserLang){
  // key是系统语言，value是浏览器的语言
  const browserLangMap ={
    'zh_CN':['zh-CN'],
    'zh_TW':['zh-TW'],
    'en':['en'],
    'ko':['ko'],
    'es':['es'],
    'fr':['fr'],
    'de':['de'],
    'it':['it'],
    'nb_NO':['nb'],
    'my':['ms'],
    'th':['th']
  }

  for(let lang in browserLangMap){
    if(browserLangMap[lang].includes(browserLang)){
      return lang
    }
  }
  return null
}