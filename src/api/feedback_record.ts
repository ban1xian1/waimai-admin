import request from '@/utils/request'

// 意见反馈记录列表
export function apiFeedbackRecordLists(params: any) {
    return request.get({ url: '/feedback.feedback_record/lists', params })
}

// 添加意见反馈记录
export function apiFeedbackRecordAdd(params: any) {
    return request.post({ url: '/feedback.feedback_record/add', params })
}

// 编辑意见反馈记录
export function apiFeedbackRecordEdit(params: any) {
    return request.post({ url: '/feedback.feedback_record/edit', params })
}

// 删除意见反馈记录
export function apiFeedbackRecordDelete(params: any) {
    return request.post({ url: '/feedback.feedback_record/delete', params })
}

// 意见反馈记录详情
export function apiFeedbackRecordDetail(params: any) {
    return request.get({ url: '/feedback.feedback_record/detail', params })
}