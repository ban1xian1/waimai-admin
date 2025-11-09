import request from '@/utils/request'

// 波场钱包列表
export function apiUserTronLists(params : any) {
	return request.get({ url: '/user.user_tron/lists', params })
}

// 添加波场钱包
export function apiUserTronAdd() {
	return request.post({ url: '/user.user_tron/add' })
}

// 删除波场钱包
export function apiUserTronDelete(params : any) {
	return request.post({ url: '/user.user_tron/delete', params })
}

// 修改排序
export function apiUserTronUpdateSort(params : any) {
	return request.post({ url: '/user.user_tron/updateSort', params })
}

// 更新金额
export function apiUserTronUpdateMoney(params : any) {
	return request.post({ url: '/user.user_tron/updateMoney', params })
}

// 转账
export function apiUserTronTran(params : any) {
	return request.post({ url: '/user.user_tron/tran', params })
}

// 归集
export function apiUserTronTranAll(params : any) {
	return request.post({ url: '/user.user_tron/tranAll', params })
}