import request from '@/utils/request'
// 活动列表
export function activityLists(params : any) {
    return request.get({ url: '/vote.activity/lists', params })
}
//添加活动
export function activityAdd(params : any) {
    return request.post({ url: '/vote.activity/add', params })
}
export function activityEdit(params : any) {
    return request.post({ url: '/vote.activity/edit', params })
}
export function activityDel(params : any) {
    return request.post({ url: '/vote.activity/del', params })
}
//会员
export function activityUserLists(params : any) {
    return request.get({ url: '/vote.user/lists', params })
}
//会员
export function activityUserAdd(params : any) {
    return request.post({ url: '/vote.user/add', params })
}
//会员
export function activityUserEdit(params : any) {
    return request.post({ url: '/vote.user/edit', params })
}
export function activityUserDel(params : any) {
    return request.post({ url: '/vote.user/del', params })
}
export function activityLogLists(params : any) {
    return request.get({ url: '/vote.log/lists', params })
}
export  function activityqingkong(params: any){
    return request.post({ url: '/vote.activity/qingkong', params })
}
//----专家相关------------------------
//列表
export  function voteExpertList(params:any){
    return request.get({ url: '/vote.expert/list', params })
}
export  function voteExpertAdd(params:any){
    return request.post({ url: '/vote.expert/add', params })
}
export  function voteExpertUpdate(params:any){
    return request.post({ url: '/vote.expert/update', params })
}
export  function voteExpertChangeStatus(params:any){
    return request.post({ url: '/vote.expert/changeStatus', params })
}
export  function voteExpertDel(params:any){
    return request.post({ url: '/vote.expert/del', params })
}
//----奖品相关------------------------
export  function votePrizeList(params:any){
    return request.get({ url: '/vote.prize/list', params })
}
export  function votePrizeAdd(params:any){
    return request.post({ url: '/vote.prize/add', params })
}
export  function votePrizeUpdate(params:any){
    return request.post({ url: '/vote.prize/update', params })
}
export  function votePrizeChangStatus(params:any){
    return request.post({ url: '/vote.prize/changeStatus', params })
}
export  function votePrizeDel(params:any){
    return request.post({ url: '/vote.prize/del', params })
}
//虚拟中奖相关
export  function voteVirtualList(params:any){
    return request.get({ url: '/vote.virtual/list', params })
}
export  function voteVirtualAdd(params:any){
    return request.post({ url: '/vote.virtual/add', params })
}
export  function voteVirtualDel(params:any){
    return request.post({ url: '/vote.virtual/del', params })
}
//邀请码相关
export  function voteLnvitationCodeList(params:any){
    return request.get({ url: '/vote.lnvitationCode/list', params })
}
export  function voteLnvitationCodeAdd(params:any){
    return request.post({ url: '/vote.lnvitationCode/add', params })
}
export  function voteLnvitationCodeDel(params:any){
    return request.post({ url: '/vote.lnvitationCode/del', params })
}


