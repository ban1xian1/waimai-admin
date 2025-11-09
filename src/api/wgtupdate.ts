import request from '@/utils/request'

// 更新列表
export function apiAppudateLists(params : any) {
	return request.post({ url: '/tools.appudate/lists', params })
}

// 添加项目
export function apiAppudateAdd(params : any) {
	return request.post({ url: '/tools.appudate/add', params })
}

// 编辑项目
export function apiAppudateEdit(params : any) {
	return request.post({ url: '/tools.appudate/edit', params })
}

// 删除项目
export function apiAppudateDelete(params : any) {
	return request.post({ url: '/tools.appudate/delete', params })
}

// 项目详情
export function apiAppudateDetail(params : any) {
	return request.post({ url: '/tools.appudate/detail', params })
}

// 兑换订单详情
export function apiOrderDetail(params : any) {
	return request.get({ url: '/goods.goods_record/detail', params })
}

// 兑换订单操作
export function apiOrderDispatch(params : any) {
	return request.post({ url: '/goods.goods_record/dispatch', params })
}



//  首页推荐
export function apiAppudateAppbage(params : any) {
	return request.post({ url: '/upload/appbage', params })
}
