<template>
	<view class="index_container">
		<view class="status_bar_box">
			<!-- 这里是状态栏 -->
			<!-- <view class="status_bar"></view> -->
			<view class="title_box">
				<image class="logo" src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/logo1.png">
				</image>
				<text>安心守护 一生无忧</text>
			</view>
			<!-- 搜索栏 -->
			<view class="search">
				<view class="search-box flex align-center">
					<view class="formBox">
						<u--form :borderBottom="false" labelPosition="left" :model="model1" ref="uForm">
							<u-form-item leftIcon="search" :leftIconStyle="{ color:'#444444',fontSize: '24px'}"
								label=" " prop="model1.form.keyword" :borderBottom="false" ref="item1">
								<u--input clearable placeholder="请输入" v-model="model1.form.keyword"
									border="none"></u--input>
							</u-form-item>
						</u--form>
					</view>
					<view class="righticon" @click="handleSearch">搜索</view>
				</view>
			</view>
			<!-- banner图 -->
			<view class="banner">
				<swiper class="swiper" circular indicator-active-color="rgba(0, 0, 0, .5)" 
				:autoplay="true" :indicator-dots="showDot">
					<swiper-item v-for="(item, index) in bannerList" :key="index">
						<image :src="item.image" @click="clickBanner(index)">
						</image>
					</swiper-item>
				</swiper>
			</view>
			<view class="content">
				<view class="list_view">
					<view class="tabs_list">
						<u-tabs :list="tabs" lineColor="#FF6500" lineWidth="63rpx" :activeStyle="{
						color: '#FF6500',
						fontWeight: 'bold',
						transform: 'scale(1.05)'}" :itemStyle="{
							minWidth: '150rpx',
							height: '91rpx',
						}" @click="tabClick"></u-tabs>
					</view>
					<view class="line"></view>
		<!-- 			<scroll-view :scroll-top="scrollTop" scroll-y="true" class="scroll-Y"
						@refresherpulling="onPulling" @refresherrefresh="onRefresh"> -->
					<view class="list">
							<u-list class="list_container" height="calc(100vh - 420rpx);"
								@scrolltolower="scrolltolower">
								<u-list-item v-for="(item, index) in indexList" :key="index">
									<!-- <u-cell> -->
									<view class="listItem" @click="goToDetail(item)">
										<view class="image">
											<image :src="item.coverImage"></image>
										</view>
										<view class="itemText">
											<view class="title">{{ item.title }}</view>
											<text class="time">{{ item.createTime }}</text>
										</view>
									</view>
									<!-- </u-cell> -->
								</u-list-item>
							</u-list>
					</view>
					<!-- </scroll-view> -->
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import {
		getNewsType,
		getNewQuery,
		getBannerAll
	} from '@/api/system/index.js';
	import store from "@/store"
	export default {
		data() {
			return {
				queryParams: {
					type: '',
					titleKeyword: '',
					pageIndex: '',
					pageSize: ''
				},
				model1: {
					form: {
						keyword: ''
					}
				},
				tabs: [],
				indexList: [],
				scrollTop: 0,
				bannerList: [],
				lists:[],
			
			}
		},
		computed: {
			showDot(){
				return this.bannerList && this.bannerList.length > 1 ? true : false;
			}
		},
		onLoad() {
			this.queryParams = {
				type: '',
				titleKeyword: '',
				pageIndex: 1,
				pageSize: 10
			}
			// 获取资讯分类
			this.getNewsTypeList();
			// 获取banner列表
			this.getBannerAll();
		},
		onPullDownRefresh() {
			this.getBannerAll();
			setTimeout(() => {
				this.queryParams.type = this.tabs && this.tabs.length > 0 ? this.tabs[0].id : ''
				this.queryParams.pageIndex = 1;
				this.indexList = [];
				this.getNewsList();
				uni.stopPullDownRefresh();
			}, 500);
		},
		mounted() {
			setTimeout(() => {
				uni.switchTab({
					url: '/pages/index'
				});
			})
		},
		methods: {
			// 列表被下拉
			onPulling(e) {
				console.log(e);
			},
			// 下拉被刷新
			onRefresh() {
				console.log('999');
			},
			handleSearch() {
				this.queryParams.titleKeyword = this.model1.form.keyword;
				this.queryParams.pageIndex = 1;
				this.indexList = [];
				this.getNewsList();
			},
			tabClick(obj) {
				this.queryParams.type = obj.id;
				this.queryParams.pageIndex = 1;
				this.indexList = [];
				this.getNewsList()
			},
			goToDetail(item) {
				setTimeout(()=>{
				this.$tab.navigateTo(`/pages/detail?id=${item.id}`)
				},500);
			},
			scrolltolower() {
				this.loadmore();
			},
			// 点击banner
			clickBanner(index) {
				let url = this.lists[index].href + '&software=WeChatApp'
				let site = {
					title: '链接',
					url
				}
				setTimeout(()=>{
					this.$tab.redirectTo(`/pages/common/webview/index?title=${site.title}&url=${encodeURIComponent(site.url)}`)
				},500)
			},
			// 获取banner列表
			getBannerAll(){
				getBannerAll({}).then(res => {
					this.lists = res.data || [];
					if(res.data && res.data.length){
						this.bannerList = res.data.map((item)=>{
							if(item.status){
								return {
									image: item.bannerUrl,
									href: item.href,
								}
							}
						})
					}
				})
			},
			// 类型
			getNewsTypeList() {
				getNewsType({}).then(res => {
					this.tabs = res.data.map((item) => {
						return {
							id: item.id,
							name: item.typeName
						}
					}) || [];
					this.queryParams.type = this.tabs && this.tabs.length > 0 ? this.tabs[0].id : ''
					// 获取资讯列表
					this.getNewsList();
				})
			},
			// 资讯列表
			getNewsList() {
				getNewQuery(this.queryParams).then(res => {
					console.log(res, 'res33');
					if (res.data?.items && res.data?.items.length) {
						// 加载更多的逻辑
						if (this.queryParams.pageIndex > 1) {
							this.indexList = this.indexList.concat(res.data.items)
						} else {
							this.indexList = res.data.items;
						}
					} 
				})
			},
			// 触底加载更多
			loadmore() {
				this.queryParams.pageIndex += 1;
				this.getNewsList();
			},
		}
	}
</script>
<style lang="scss">
	// .status_bar {
	// 	height: var(--status-bar-height);
	// 	width: 100%;
	// }

	.index_container {
		width: 100%;
		height: auto;
		box-sizing: border-box;
		background: #F5F5F5;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// background-image: url('https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/home_bg.png');
		// background-size: 100% 200px;
		// background-repeat: no-repeat;
		// background-position: center;
	}

	.status_bar_box {
		width: 100%;
		// height: 100vh;
		padding-top: var(--status-bar-height);
		// margin-bottom: 15px;
		// background: #f01020;
		background-image: url('https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/home_bg2.png');
		background-size: 100% 100%;
		background-repeat: no-repeat;
		background-position: center;

		.title_box {
			margin-top: 50rpx;
			margin-left: 44rpx;
			display: flex;
			align-items: center;

			image.logo {
				width: 106rpx;
				height: 62rpx;
				margin-right: 26rpx;
			}
			text{
				color: #fff;
				font-size: 29rpx;
			}
			// image.logo_right {
			// 	width: 248rpx;
			// 	height: 28rpx;
			// }
		}
	}

	// 搜索框样式
	.search {
		width: 100%;
		padding: 15px 20rpx 0;
		.search-box {
			width: 100%;
			height: 74rpx;
			border-radius: 35rpx;
			padding: 0 5px;
			background: #fff;
			.formBox {
				width: 89%;
				height: 74rpx;
				margin-right: 5px;
				display: flex;
				align-items: center;
				margin-top: -12rpx;
				:v-deep .u-input{
					width: 100% !important;
					height: 74rpx;
				}
				::v-deep .u-form-item{
					width: 100% !important;
					height: 74rpx;
				}
			}

			.lefttext {}

			.righticon {
				width: 105rpx;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				color: #fff;
				background-color: #FF6500;
				font-size: 28rpx;
				border-radius: 30rpx;
			}
		}
	}
	// banner图样式
	.banner{
		width: 100%;
		height: 240rpx;
		padding: 20rpx;
		margin-bottom: 20px;
		.swiper{
			width: 100%;
				height: 240rpx;
				border-radius: 25px;
			image{
				width: 100%;
				height: 100%;
				border-radius: 25rpx;
			}
		}
	}
	// 列表样式
	.content {
		padding: 0px 20rpx 0;
		margin: 20rpx 0rpx 0;
		box-sizing: border-box;

		.list_view {
			width: 100%;
			background-color: #fff;
			border-radius: 20rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.tabs_list {
				width: 90%;

			}

			.line {
				width: 90%;
				border-bottom: 1rpx solid #EBEBEB;
				margin-top: -3px;
			}

			.list {
				width: 100%;
				margin-top: 20px;
				padding-bottom: var(--window-bottom);

				.list_container {
					padding-bottom: var(--window-bottom);
				}

				.listItem {
					width: 100%;
					height: 219rpx;
					padding: 0 40rpx;
					border-bottom: 1px solid #EBEBEB;
					display: flex;
					align-items: center;

					.image {
						width: 208rpx;
						height: 160rpx;
						border-radius: 15rpx;

						image {
							width: 100%;
							height: 100%;
							border-radius: 15rpx;
						}
					}

					.itemText {
						flex: 1;
						height: 160rpx;
						margin-left: 40rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-around;

						.title {
							color: #333;
							font-weight: bold;
							font-size: 30rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 2;
							/* 控制最大显示行数为2行 */
							-webkit-box-orient: vertical;
							word-break: break-all;
							/* 追加这一行代码以确保文本正确换行 */

						}

						.time {
							color: #999;
							font-size: 24rpx;
						}
					}
				}
			}
		}
	}
</style>