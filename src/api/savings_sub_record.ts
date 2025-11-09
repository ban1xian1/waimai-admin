import request from '@/utils/request'

// 储蓄金申购记录列表
export function apiSavingsSubRecordLists(params: any) {
    return request.get({ url: '/user.savings_sub_record/lists', params })
}
// 删除储蓄金申购记录
export function apiSavingsSubRecordDelete(params: any) {
    return request.post({ url: '/user.savings_sub_record/delete', params })
}