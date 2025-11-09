import request from '@/utils/request'

// 商品列表
export function apiGoodsLists(params: any) {
    return request.get({ url: '/goods.goods/lists', params })
}

// 添加商品
export function apiGoodsAdd(params: any) {
    return request.post({ url: '/goods.goods/add', params })
}

// 编辑商品
export function apiGoodsEdit(params: any) {
    return request.post({ url: '/goods.goods/edit', params })
}

// 删除商品
export function apiGoodsDelete(params: any) {
    return request.post({ url: '/goods.goods/delete', params })
}

// 商品详情
export function apiGoodsDetail(params: any) {
    return request.get({ url: '/goods.goods/detail', params })
}
// 商品类型
export function apiGoodsType(params: any) {
    return request.get({ url: '/goods.goods/goodstype', params })
}

// 商品用途
export function apiGoodsgenre(params: any) {
    return request.get({ url: '/goods.goods/goodsgenre', params })
}


