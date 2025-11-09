import request from '@/utils/request'

// 项目记录列表
export function apiItemRecordLists(params: any) {
    return request.get({ url: '/item.item_record/lists', params })
}

// 添加项目记录
export function apiItemRecordAdd(params: any) {
    return request.post({ url: '/item.item_record/add', params })
}

// 编辑项目记录
export function apiItemRecordEdit(params: any) {
    return request.post({ url: '/item.item_record/edit', params })
}

// 删除项目记录
export function apiItemRecordDelete(params: any) {
    return request.post({ url: '/item.item_record/delete', params })
}

// 项目记录详情
export function apiItemRecordDetail(params: any) {
    return request.get({ url: '/item.item_record/detail', params })
}