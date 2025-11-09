import request from '@/utils/request'

//字典数据
export function translation(params: any) {
    return request.post({ url: '/translation.translation/translation', params })
}
