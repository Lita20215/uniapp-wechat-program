<template>
	<view class="normal-login-container">
		<view class="logo-content flex-direction align-center justify-center flex">
			<image class="logoImg"
				src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/debao_logo.png">
			</image>
		</view>
		<view class="login-form-content">
			<view class="action-btn">
				<button v-if="value" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber"
					class="login-btn cu-btn block lg round">手机号一键登录</button>
				<button v-else class="login-btn cu-btn block lg round" @click="handleLogin">手机号一键登录</button>
			</view>
			<view class="xieyi">
				<view class="checkImg" @click="checkChange">
					<image class="checkImg" v-if="value"
						src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/checked.png">
					</image>
					<image class="checkImg" v-else src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/nocheck.png">
					</image>
				</view>

				<text>登录即代表同意</text>
				<text @click="handleUserAgrement" class="text-orange">《用户协议》</text>
				与<text @click="handlePrivacy" class="text-orange">《隐私协议》</text>
			</view>
		</view>
		<u-popup :show="show" :round="10" :closeOnClickOverlay="false">
			<view class="popup-box">
				<view class="title">
					<text>用户协议与隐私政策</text>
				</view>
				<view class="content">
					<text>为了更好保障您的个人权益，在您使用我们的产品前请认真阅读</text>
					<text @click="handleUserAgrement" class="text-orange">《用户协议》</text>与
					<text @click="handlePrivacy" class="text-orange">《隐私协议》</text>
					<text>以帮您了解我们对您的个人信息处理情况以及您享有的相关权利</text>
				</view>
				<view class="button">
					<view class="agree" @click="handleAgree">同意并继续</view>
					<view class="noAgree" @click="handlenoAgree">不同意</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getToken,
		setToken,
		removeToken
	} from '@/utils/auth'
	import {
		getPhone,
		Login,
		authLogin,
	} from '@/api/system/index.js';
	import store from "@/store"
	export default {
		data() {
			return {
				value: false,
				show: false,
				name:'',
				checkList: [{
					name: '登录即代表同意',
					disabled: false
				}, ],
				codeUrl: "",
				captchaEnabled: true,
				// 用户注册开关
				register: false,
			}
		},
		onLoad() {
		},

		methods: {
			handleLogin() {
				console.log(this.value, 'this.value');
				if (!this.value) {
					this.show = true;
					return;
				}
			},
			// 登录方法
			/**
			 * 登录流程：1.前端调用 open-@type="getPhoneNumber" 的组件，拿到微信的code，
			 * 用 code 调用后端接口拿到用户的真实手机号，
			 * 再传openId和phone调用后端接口拿到token
			 */
			getPhoneNumber(e) {
				console.log(e, 'e');
				if (e.detail.errMsg == 'getPhoneNumber:ok') {
					getPhone({
						"code": e.detail.code,
					}).then(res => {
						let phone = res.data.phoneInfo.phoneNumber
						store.commit('SET_PHONE', phone);
						store.commit('SET_NAME', '得保用户');
						// 去登录
						this.getOpenId(phone); // 获取token登录
					})
				} else {
					uni.showToast({
						title: '用户取消手机号授权',
						icon: 'none'
					});
				}
			},
			// 登录拿到openid
			async getOpenId(phone) {
				let self = this;
				uni.login({
					provider: 'weixin', //使用微信登录
					success: function(loginRes) {
						let code = loginRes.code;
						authLogin({
							code,
							phone
						}).then(res => {
							setToken(res.data.openId); // 第一期先用openId代替token
							store.commit('SET_TOKEN', res.data.token);
							self.loginSuccess();
						})
					},
					fail: function(err) {
					}
				});
			},
			handleAgree() {
				this.show = false;
				this.value = true;
			},
			handlenoAgree() {
				this.show = false;
				this.value = false;
			},
			checkChange() {
				this.value = !this.value
			},
			// 隐私保护指引
			handlePrivacy() {
				this.$tab.navigateTo(`/pages/ysbhzy/index`);
				// let site = {
				// 	title: '隐私保护指引',
				// 	url: 'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/ysbhzy.pdf'
				// }
				// this.$tab.navigateTo(`/pages/common/webview/index?title=${site.title}&url=${site.url}`)
			},
			// 用户服务协议
			handleUserAgrement() {
				this.$tab.navigateTo(`/pages/yhfwxy/index`);
				// let site = {
				// 	title: '用户服务协议',
				// 	url: 'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/yhfwxy.pdf'
				// }
				// this.$tab.navigateTo(`/pages/common/webview/index?title=${site.title}&url=${site.url}`)
				// uni.downloadFile({
				//   url: 'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/yhfwxy.pdf',
				//   success: function (res) {
				//     var filePath = res.tempFilePath;
				//     uni.openDocument({
				//       filePath: filePath,
				//       showMenu: true,
				//       success: function (res) {
				//         console.log('打开文档成功');
				//       }
				//     });
				//   }
				// });
			},
			// 登录成功后，处理函数
			loginSuccess() {
				// 设置用户信息
				this.$store.dispatch('GetInfo').then(res => {
					this.$tab.reLaunch('/pages/index')
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #ffffff;
	}

	.normal-login-container {
		width: 100%;
		height: 100vh;
		background: #ffffff;

		.logo-content {
			width: 100%;
			font-size: 21px;
			text-align: center;
			padding-top: 35%;
			image {
				width: 190rpx;
				height: 221rpx;
				border-radius: 4px;
			}
			.title {
				margin-left: 10px;
			}
		}

		.login-form-content {
			text-align: center;
			margin: 50px auto;
			margin-top: 15%;
			width: 80%;

			.login-btn {
				margin-top: 40px;
				height: 60px;
				background-color: #ff6500;
				color: #fff;
				font-size: 44rpx;
			}

			.reg {
				margin-top: 15px;
			}

			.xieyi {
				font-size: 24rpx;
				color: #b1b1b1;
				text-align: center;
				margin-top: 50px;
				display: flex;
				justify-content: center;
				position: fixed;
				bottom: 50px;
				left: 120rpx;

				.checkImg {
					width: 32rpx;
					height: 32rpx;
					margin-right: 5px;
					image{
						width: 100%;
						height: 100%;
					}
				}
			}
		}

		// 模态框
		.popup-box {
			.title {
				width: 100%;
				height: 122rpx;
				line-height: 122rpx;
				text-align: center;
				text {
					color: #333333;
					font-size: 36rpx;
				}
			}
			.content {
				padding: 51rpx 35rpx;
			}

			.button {
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;

				view {
					width: 650rpx;
					height: 100rpx;
					line-height: 100rpx;
					font-size: 36rpx;
					border-radius: 300rpx;
					text-align: center;
					color: #fff;
				}

				.agree {
					background-color: #ff6500;
					margin-bottom: 29rpx;
				}

				.noAgree {
					border: 1px solid #ff6500;
					color: #ff6500;
				}

			}
		}
	}
</style>