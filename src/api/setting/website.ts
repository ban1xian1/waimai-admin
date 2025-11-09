import request from '@/utils/request'

// 获取网站信息
export function getWebsite() {
    return request.get({ url: '/setting.web.web_setting/getWebsite' })
}
// 设置网站信息
export function setWebsite(params: any) {
    return request.post({ url: '/setting.web.web_setting/setWebsite', params })
}
// 获取网站配置
export function getWebsiteProject(params : any) {
	return request.get({ url: '/setting.web.web_setting/getWebsiteProject', params })
}
// 设置网站配置
export function setWebsiteProject(params : any) {
	return request.post({ url: '/setting.web.web_setting/setWebsiteProject', params })
}
// 获取国际区号
export function apiRegioncodeAll() {
	return request.get({ url: '/setting.web.web_setting/getRegioncodeAll'})
}



// 获取备案信息
export function getCopyright() {
    return request.get({ url: '/setting.web.web_setting/getCopyright' })
}
// 设置备案信息
export function setCopyright(params: any) {
    return request.post({ url: '/setting.web.web_setting/setCopyright', params })
}


// 获取政策协议
export function getProtocol() {
    return request.get({ url: '/setting.web.web_setting/getAgreement' })
}
// 设置政策协议
export function setProtocol(params: any) {
    return request.post({ url: '/setting.web.web_setting/setAgreement', params })
}



// 获取余利宝
export function getConfigylb(params: any) {
    return request.post({ url: '/setting.common/getconfig', params })
}
// 设置余利宝
export function setConfigylb(params: any) {
    return request.post({ url: '/setting.common/setconfig', params })
}

