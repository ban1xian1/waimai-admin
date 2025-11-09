import request from '@/utils/request'
// 活动列表
export function shopLists(params : any) {
    return request.get({ url: '/goods.shop/lists', params })
}
export function shopChange(params : any) {
    return request.post({ url: '/goods.shop/edit', params })
}
export function shopAdd(params : any) {
    return request.post({ url: '/goods.shop/add', params })
}
export function activityDel(params : any) {
    return request.get({ url: '/goods.shop/lists', params })
}
export function activityqingkong(params : any) {
    return request.get({ url: '/goods.shop/lists', params })
}
// --------------------------------------------------------------------------------------------------------------------
//商铺标签
export function tagList(params : any) {
    return request.get({ url: '/goods.tag/lists', params })
}
export function tagEdit(params : any) {
    return request.post({ url: '/goods.tag/edit', params })
}
export function tagAdd(params : any) {
    return request.post({ url: '/goods.tag/add', params })
}
//商铺分类--------------------------------------------------------------------------------------------------------------
export function ShopCategoriesLists(params : any){
    return request.get({ url: '/goods.ShopCategories/lists', params })
}
export function ShopCategoriesChange(params : any){
    return request.post({ url: '/goods.ShopCategories/edit', params })
}
export function ShopCategoriesAdd(params : any){
    return request.post({ url: '/goods.ShopCategories/add', params })
}
//轮播图
export function BannerLists(params : any){
    return request.get({ url: '/goods.banner/lists', params })
}
export function BannerAdd(params : any){
    return request.post({ url: '/goods.banner/add', params })
}
export function BannerChange(params : any){
    return request.post({ url: '/goods.banner/edit', params })
}
// 商品列表
export function productList(params : any){
    return request.get({ url: '/goods.product/lists', params })
}
export function productAdd(params : any){
    return request.post({ url: '/goods.product/add', params })
}
export function productChange(params : any){
    return request.post({ url: '/goods.product/edit', params })
}
export function shopShopCategory(params : any){
    return request.post({ url: '/goods.product/shopShopCategory', params })
}

//会员
export function userLists(params : any){
    return request.get({ url: '/goods.user/lists', params })
}
export function userAgengtChange(params : any){
    return request.post({ url: '/goods.user/changeAgent', params })
}

//会员页面单独修改字段
//密码和支付密码和积分
export function userCahengFiled(params : any){
    return request.post({ url: '/goods.user/cahengFiled', params })
}

//商品标签
export function productTagLists(params : any){
    return request.get({ url: '/goods.productTag/lists', params })
}
export function productTagAdd(params : any){
    return request.post({ url: '/goods.productTag/add', params })
}
export function productTagEdit(params : any){
    return request.post({ url: '/goods.productTag/edit', params })
}
//会员地址管理
export function userAddressLists(params : any){
    return request.post({ url: '/goods.userAddress/lists', params })
}

//获取网站设置
export function webSetLists(params : any){
    return request.get({ url: '/goods.webConfig/lists', params })
}
export function webSetEdit(params : any){
    return request.post({ url: '/goods.webConfig/edit', params })
}
//现金记录

export function moneyLogLists(params : any){
    return request.get({ url: '/goods.moneyLog/lists', params })
}
//取款记录
export function cashoutLists(params : any){
    return request.get({ url: '/goods.cashout/lists', params })
}
export function cashoutChangeStatus(params : any){
    return request.post({ url: '/goods.cashout/changeStatus', params })
}
export  function refundLists(params : any){
    return request.get({ url: '/goods.refund/lists', params });
}
export  function refundChangeStatus(params : any){
    return request.post({ url: '/goods.refund/changeStatus', params });
}
//订单管理
export  function orderLists(params : any){
    return request.get({ url: '/goods.order/lists', params });
}
export  function orderChangeStatus(params : any){
    return request.post({ url: '/goods.order/changeStatus', params });
}










