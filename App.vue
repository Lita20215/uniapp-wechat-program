<script>
	import config from './config'
	import {
		getToken
	} from '@/utils/auth'

	export default {
	onLaunch: function () {
			this.initApp()
		},
		methods: {
			// 初始化应用
			initApp() {
				// 初始化应用配置
				this.initConfig()
				// 检查用户登录状态
				//#ifdef H5
				// this.checkLogin()
				//#endif
			},
			initConfig() {
				this.globalData.config = config
			},
			checkLogin() {
				if (!getToken()) {
					this.$tab.reLaunch('/pages/login')
				}
			}
		}
	}
</script>

<style lang="scss">
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "@/uni_modules/uview-ui/index.scss";
	@import '@/static/scss/index.scss';
	@import '@/common/uni.css';
	
	// #ifdef MP-WEIXIN
	// radio .wx-radio-input.wx-radio-input-checked {
	// 	background-color: #1485EE !important;
	// 	border-color: #1485EE !important;
	// 	background-clip: content-box !important;
	// 	padding: 6rpx !important;
	// 	box-sizing: border-box;
	// }
	// #endif
</style>