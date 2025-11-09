import request from '@/utils/request'

// 项目列表
export function apiItemLists(params : any) {
	return request.get({ url: '/item.item/lists', params })
}

// 每日理财列表
export function apiDaylistsLists(params: any) {

    return request.get({ url: '/item.item/daylists', params })
}

// 添加项目
export function apiItemAdd(params : any) {
	return request.post({ url: '/item.item/add', params })
}

// 编辑项目
export function apiItemEdit(params : any) {
	return request.post({ url: '/item.item/edit', params })
}

// 删除项目
export function apiItemDelete(params : any) {
	return request.post({ url: '/item.item/delete', params })
}

// 项目详情
export function apiItemDetail(params : any) {
	return request.get({ url: '/item.item/detail', params })
}

//  首页推荐
export function updateIndexStatus(params : any) {
	return request.post({ url: '/item.item/updateIndexStatus', params })
}