import request from '@/utils/request'

// 用户分组列表
export function apiUserGroupLists(params: any) {
    return request.get({ url: '/user.user_group/lists', params })
}

// 添加用户分组
export function apiUserGroupAdd(params: any) {
    return request.post({ url: '/user.user_group/add', params })
}

// 编辑用户分组
export function apiUserGroupEdit(params: any) {
    return request.post({ url: '/user.user_group/edit', params })
}

// 删除用户分组
export function apiUserGroupDelete(params: any) {
    return request.post({ url: '/user.user_group/delete', params })
}

// 用户分组详情
export function apiUserGroupDetail(params: any) {
    return request.get({ url: '/user.user_group/detail', params })
}

// 用户分组规则列表
export function apiUserGroupRuleLists(params: any) {
    return request.get({ url: '/user.user_group_rule/lists', params })
}

// 添加用户分组规则
export function apiUserGroupRuleAdd(params: any) {
    return request.post({ url: '/user.user_group_rule/add', params })
}

// 编辑用户分组规则
export function apiUserGroupRuleEdit(params: any) {
    return request.post({ url: '/user.user_group_rule/edit', params })
}

// 删除用户分组规则
export function apiUserGroupRuleDelete(params: any) {
    return request.post({ url: '/user.user_group_rule/delete', params })
}

// 用户分组规则详情
export function apiUserGroupRuleDetail(params: any) {
    return request.get({ url: '/user.user_group_rule/detail', params })
}

// 修改用户分组
export function apiSetUserGroup(params: any) {
    return request.post({ url: '/user.user_group/setUserGroup', params })
}