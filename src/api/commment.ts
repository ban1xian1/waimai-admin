import config from '@/config'
import request from '@/utils/request'



// 评论列表
export function commentLists(params: any) {
    return request.get({ url: '/article.article/commentLists' ,params})
}


// 评论删除
export function delComment(params: any) {
    return request.get({ url: '/article.article/delComment' ,params})
}

// 评论详情
export function commentDetail(params: any) {
    return request.get({ url: '/article.article/commentDetail',params })
}
