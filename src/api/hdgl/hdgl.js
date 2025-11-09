import request from '@/utils/request'

//奖励记录
export function useractivityloglist(data) {
    return request({
        url: '/user-activity-log-list',
        method: 'get',
        params: data
    })
}



//活动设置-查询
export function activityloglist(data) {
    return request({
        url: '/activity-setting-list',
        method: 'get',
        params: data
    })
}



//活动设置-保存
export function activitylogSave(data) {
    return request({
        url: '/activity-setting-save',
        method: 'post',
        data: data
    })
}

//区间活动
export function activitysectionlist(data) {
    return request({
        url: '/activity-section-list',
        method: 'get',
        params: data
    })
}

//区间活动-保存
export function activitysectionsave(data) {
    return request({
        url: '/activity-section-save',
        method: 'post',
        data: data
    })
}


//区间活动
export function activitysectionitemlist(data) {
    return request({
        url: '/activity-section-item-list',
        method: 'get',
        params: data
    })
}


//区间活动-删除
export function activitysectionitemdel(data) {
    return request({
        url: '/activity-section-item-del',
        method: 'post',
        data: data
    })
}

//区间活动-编辑
export function activitysectionitemsave(data) {
    return request({
        url: '/activity-section-item-save',
        method: 'post',
        data: data
    })
}


//首页日志
export function statisticsdatahome2(data) {
    return request({
        url: '/statistics-data-home',
        method: 'get',
        params: data
    })
}
//抽奖记录
export function userprizedrawsbonuslist(data) {
    return request({
        url: '/user-prize-draws-bonus-list',
        method: 'get',
        params: data
    })
}



//抽奖记录-领取
export function userprizedrawsbonuswaitclaim(data) {
    return request({
        url: '/user-prize-draws-bonus-wait-claim',
        method: 'post',
        data: data
    })
}

//抽奖设置
export function prizedrawslist(data) {
    return request({
        url: '/prize-draws-list',
        method: 'get',
        params: data
    })
}

//抽奖设置
export function prizedrawsdel(data) {
    return request({
        url: '/prize-draws-del',
        method: 'post',
        data: data
    })
}
//抽奖设置
export function prizedrawsfind(data) {
    return request({
        url: '/prize-draws-find',
        method: 'get',
        params: data
    })
}

//抽奖设置
export function prizedrawssave(data) {
    return request({
        url: '/prize-draws-save',
        method: 'post',
        data: data
    })
}

//抽奖机会
export function userprizedrawslist(data) {
    return request({
        url: '/user-prize-draws-list',
        method: 'get',
        params: data
    })
}




//抽奖机会
export function userprizedrawssave(data) {
    return request({
        url: '/user-prize-draws-save',
        method: 'post',
        data: data
    })
}

export function userSignList(data) {
    return request({
        url: '/user-punch-sign-list',
        method: 'get',
        params: data
    })
}