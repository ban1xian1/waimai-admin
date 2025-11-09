import request from '@/utils/request'

// 意见反馈类型列表
export function apiFeedbackCateLists(params: any) {
    return request.get({ url: '/feedback.feedback_cate/lists', params })
}

// 添加意见反馈类型
export function apiFeedbackCateAdd(params: any) {
    return request.post({ url: '/feedback.feedback_cate/add', params })
}

// 编辑意见反馈类型
export function apiFeedbackCateEdit(params: any) {
    return request.post({ url: '/feedback.feedback_cate/edit', params })
}

// 删除意见反馈类型
export function apiFeedbackCateDelete(params: any) {
    return request.post({ url: '/feedback.feedback_cate/delete', params })
}

// 意见反馈类型详情
export function apiFeedbackCateDetail(params: any) {
    return request.get({ url: '/feedback.feedback_cate/detail', params })
}