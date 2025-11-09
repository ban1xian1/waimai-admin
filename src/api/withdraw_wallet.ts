import request from '@/utils/request'

// 用户提现钱包列表
export function apiWithdrawWalletLists(params: any) {
    return request.get({ url: '/withdraw.withdraw_wallet/lists', params })
}

// 编辑用户提现钱包
export function apiWithdrawWalletEdit(params: any) {
    return request.post({ url: '/withdraw.withdraw_wallet/edit', params })
}

// 删除用户提现钱包
export function apiWithdrawWalletDelete(params: any) {
    return request.post({ url: '/withdraw.withdraw_wallet/delete', params })
}

// 用户提现钱包详情
export function apiWithdrawWalletDetail(params: any) {
    return request.get({ url: '/withdraw.withdraw_wallet/detail', params })
}

// 用户绑定银行卡
export function apiWithdrawWalletAdd(params: any) {
    return request.post({ url: '/withdraw.withdraw_wallet/add', params })
}


// 用户绑定银行卡
export function updateCommonStatus(params: any) {
    return request.post({ url: '/user.user/updateCommonStatus', params })
}
export function changAgentSend(params: any){
    return request.post({ url: '/user.user/changAgent', params })
}
//修改备注
export function adminRemark(params: any){
    return request.post({ url: '/user.user/adminRemark', params })
}
