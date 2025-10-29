import upload from '@/utils/upload'
import request from '@/utils/request'

// 获取微信绑定手机号
export function getPhone(data) {
  return request({
    url: '/api/wechat/get-phone-number',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  })
}
// // 获取或创建微信用户
// // data：{
// //   "openId": "string",
// //   "phone": 0,
// //   "niceName": "string",
// //   "idCard": "string"
// // }
// export function Login(data) {
//   return request({
//     url: '/api/wechat/users/get-or-create',
//     headers: {
//       isToken: false
//     },
//     method: 'post',
//     data
//   })
// }

// 拿到token
export function authLogin(data) {
  return request({
    url: '/api/wechat/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  })
}

// 根据0penld获取用户信息
export function getUserProfile(openId) {
  return request({
    url: `/api/wechat/users/${openId}`,
    method: 'get'
  })
}
// 更新用户信息
export function updateInfo(data) {
  return request({
    url: `/api/wechat/users/${data.openId}`,
    method: 'put',
	data
  })
}

// 获取单个咨询详情
export function getDetail(id) {
  return request({
    url: `/api/wechat/news/${id}`,
    method: 'get'
  })
}

// 根据分类和标题查询资讯(分页)
export function getNewQuery(params) {
  return request({
    url: `/api/wechat/news/query`,
    method: 'get',
	params
  })
}

// 获取所有资讯类型列表
export function getNewsType() {
  return request({
    url: `/api/wechat/news-type/get-all`,
    method: 'get'
  })
}

// 获取banner图列表
export function getBannerAll() {
  return request({
    url: `/api/wechat/banner/get-all`,
    method: 'get'
  })
}


