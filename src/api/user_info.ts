import request from '@/utils/request'

// 用户信息列表
export function apiUserInfoLists(params: any) {
    return request.get({ url: '/user.user_info/lists', params })
}

// 同意实名
export function apiUserInfoAgree(params: any) {
    return request.post({ url: '/user.user_info/agree', params })
}

// 拒绝实名
export function apiUserInfoRefuse(params: any) {
    return request.post({ url: '/user.user_info/refuse', params })
}

