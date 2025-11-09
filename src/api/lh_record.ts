import request from '@/utils/request'

// 量化记录列表
export function apiLhRecordLists(params: any) {
    return request.get({ url: '/lh.lh_record/lists', params })
}

// 添加量化记录
export function apiLhRecordAdd(params: any) {
    return request.post({ url: '/lh.lh_record/add', params })
}

// 编辑量化记录
export function apiLhRecordEdit(params: any) {
    return request.post({ url: '/lh.lh_record/edit', params })
}

// 删除量化记录
export function apiLhRecordDelete(params: any) {
    return request.post({ url: '/lh.lh_record/delete', params })
}

// 量化记录详情
export function apiLhRecordDetail(params: any) {
    return request.get({ url: '/lh.lh_record/detail', params })
}