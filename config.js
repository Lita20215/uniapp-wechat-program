// 应用全局配置
console.log(process.env.NODE_ENV,'NODE_ENV');

module.exports = {
  baseUrl: 'https://o.csbdigit.com', //process.env.NODE_ENV == 'development' ? 'https://test-order-api.csbkk.com' : 'https://o.csbdigit.com',
  // 应用信息
  appInfo: {
    // 应用名称
    name: "ruoyi-app",
    // 应用版本
    version: "1.2.0",
    // 应用logo
    logo: "/static/logo.png",
    // 政策协议
    agreements: [{
        title: "隐私政策",
        url: "https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/ysbhzy.pdf"
      },
      {
        title: "用户服务协议",
        url: "https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/yhfwxy.pdf"
      }
    ]
  }
}
