import request from '@/utils/request'

// 用户关系列表
export function apiUserRelationLists(params: any) {
    return request.get({ url: '/user.user_relation/lists', params })
}

// 用户关系列表
export function apiUserRelationGetlevelstree(params: any) {
    return request.post({ url: '/user.user_relation/getlevelstree', params })
}

// 团队查询
export function getlevelstree(params: any) {
    return request.post({ url: '/user.user_relation/getlevelstree', params })
}

// 团队报表充计查询
export function reports(params: any) {
    return request.get({ url: '/workbench/reports', params })
}


// 团队转移
export function transferDeam(params: any) {
    return request.post({ url: '/user.user_relation/transferDeam', params })
}

// 代理转移
export function updateagent(params: any) {
    return request.post({ url: '/user.user_relation/updateagent', params })
}