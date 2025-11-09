import request from '@/utils/request'

// 量化货币列表
export function apiLhCoinLists(params: any) {
    return request.get({ url: '/lh.lh_coin/lists', params })
}

// 添加量化货币
export function apiLhCoinAdd(params: any) {
    return request.post({ url: '/lh.lh_coin/add', params })
}

// 编辑量化货币
export function apiLhCoinEdit(params: any) {
    return request.post({ url: '/lh.lh_coin/edit', params })
}

// 删除量化货币
export function apiLhCoinDelete(params: any) {
    return request.post({ url: '/lh.lh_coin/delete', params })
}

// 量化货币详情
export function apiLhCoinDetail(params: any) {
    return request.get({ url: '/lh.lh_coin/detail', params })
}