import i18n from '@/lang/i18n.js'
import { defineStore } from 'pinia'

// 获取翻译函数
const { t } = i18n.global

//定义personal_item的默认值,当没数据或数据unknown时，默认1件，否则明确计件或计重，但是没数据的时候才为notIncluded
const personalItemDefault = {
    weight:null,
    piece:1,
    weightUnit:'kg',
    desc:t('ndw_piece',{piece:1}) + t('person'),
    description:null //长宽高描述
}


const useGlobalStore = defineStore('gloable', () => {

})

export {
  useGlobalStore
}