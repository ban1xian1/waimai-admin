import request from '@/utils/request'

// 项目分类列表
export function apiItemCateLists(params: any) {
    return request.get({ url: '/item.item_cate/lists', params })
}



// 仙姑分类列表
export function apiItemCateAll(params?: any) {
    return request.get({ url: '/item.item_cate/all', params })
}

// 添加项目分类
export function apiItemCateAdd(params: any) {
    return request.post({ url: '/item.item_cate/add', params })
}

// 编辑项目分类
export function apiItemCateEdit(params: any) {
    return request.post({ url: '/item.item_cate/edit', params })
}

// 删除项目分类
export function apiItemCateDelete(params: any) {
    return request.post({ url: '/item.item_cate/delete', params })
}

// 项目分类详情
export function apiItemCateDetail(params: any) {
    return request.get({ url: '/item.item_cate/detail', params })
}

// 项目分类状态
export function apiItemCateStatus(params: any) {
    return request.post({ url: '/item.item_cate/updateStatus', params })
}