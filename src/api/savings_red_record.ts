import request from '@/utils/request'

// 储蓄金赎回记录列表
export function apiSavingsRedRecordLists(params: any) {
    return request.get({ url: '/user.savings_red_record/lists', params })
}

// 删除储蓄金赎回记录
export function apiSavingsRedRecordDelete(params: any) {
    return request.post({ url: '/user.savings_red_record/delete', params })
}