import request from '@/utils/request'

// 用户消息列表
export function apiUserNoticeLists(params: any) {
    return request.get({ url: '/user.user_notice/lists', params })
}

// 添加用户消息
export function apiUserNoticeAdd(params: any) {
    return request.post({ url: '/user.user_notice/add', params })
}

// 编辑用户消息
export function apiUserNoticeEdit(params: any) {
    return request.post({ url: '/user.user_notice/edit', params })
}

// 删除用户消息
export function apiUserNoticeDelete(params: any) {
    return request.post({ url: '/user.user_notice/delete', params })
}

// 用户消息详情
export function apiUserNoticeDetail(params: any) {
    return request.get({ url: '/user.user_notice/detail', params })
}