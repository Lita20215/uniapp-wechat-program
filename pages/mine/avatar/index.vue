<template>
	<view class="info_container">
		
		<view class="avatar-box">
			<button class="avatar-button" open-type="chooseAvatar" @chooseavatar="onChooseAvatar"></button> 
			<image v-if="!imageSrc" class="avatar" src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/profile.png" mode="widthFix" />
			<image v-else class="avatar" :src="imageSrc"></image>
			<image class="icon" src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/carem_icon.png"></image>
		</view>
		
		<view class="nickname">
			<view class="label">昵称</view>
			<view class="inputStyle">
				<input maxlength="10" type="nickname" v-model="nickname" class="input" placeholder="输入昵称"/>
			</view>
		</view>
		<view class="button">
			<view @click="handleSave" class="btn">保存</view>
		</view>
	</view>
</template>

<script>
	import config from '@/config'
	import store from "@/store"
	import {
		getUserProfile,
		updateInfo
	} from '@/api/system/index.js';
	import {
		getToken,
		setToken,
		removeToken
	} from '@/utils/auth'
	export default {
		/**
		 * 页面的初始数据
		 */
		data() {
			return {
				imageSrc: this.$store.getters.avatar,
				nickname: this.$store.getters.name
			}
		},
		computed: {
		  avatar() {
		    return this.$store.state.user.avatar
		  },
		},
		watch: {
		    nickname(value) {
				console.log(value,'value--');
		    },
		  },
		/**
		 * 生命周期函数--监听页面初次渲染完成
		 */
		onReady: function() {

		},
		onLoad() {
			// 获取头像和昵称
			// this.getUserInfo();
		},
		methods: {
			onChooseAvatar(e) {
			    const { avatarUrl } = e.detail 
				console.log(avatarUrl,'avatarUrl');
			    store.commit('SET_AVATAR', avatarUrl);
				this.imageSrc = avatarUrl;
				console.log(this.imageSrc,'this.imageSrc');
			},
			getUserInfo() {
				let openId = getToken();
				console.log(openId, 'openId');
				getUserProfile(openId).then(res => {
					this.nickname = res.data?.niceName;
				})
			},
			handleSave(){
				store.commit('SET_NAME', this.nickname);
				
				// 还要对下
				let openId = getToken();
				console.log(openId, 'openId');
				this.updataInfo(openId)
			},
			// 更新
			updataInfo(openId){
				store.commit('SET_NAME', this.nickname);
				updateInfo({
					"niceName": this.nickname,
					 "phone": this.$store.state.user.phone,
					 "idCard": "",
					 "openId": openId
				}).then((res)=>{
					console.log(res,'res---');
					uni.showToast({
						title: '保存成功',
						icon: 'none'
					});
					setTimeout(()=>{
						uni.navigateBack()
					},500)
					
				}).catch(()=>{
					uni.showToast({
						title: '保存失败',
						icon: 'none'
					});
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.info_container {
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: #fff;
		padding: 45rpx;
		
		.avatar-box{
			width: 230rpx;
			height: 230rpx;
			border-radius: 50%;
			position: relative;
			border: none;
			margin-top: 88rpx;
			&::after{
				border: none !important;
			}
			.avatar{
				width: 100%;
				height: 100%;
				border: none;
				border-radius: 50%;
			}
			.icon{
				width: 62rpx;
				height: 62rpx;
				position: absolute;
				bottom: 0rpx;
				right: 0rpx;
			}
		}
		.avatar-button{
			width: 50rpx;
			height: 50rpx;
			background: transparent;
			text-align: center;
			padding: 0;
			border: none;
			position: absolute;
			bottom: 10rpx;
			right: 7rpx;
			z-index: 999;
		}
		.nickname{
			margin-top: 69rpx;
			.label{
				color: #7A7A7A;
				font-size: 30rpx;
				margin-left: 20rpx;
			}
			.inputStyle{
				width: 660rpx;
				height: 100rpx;
				line-height: 100rpx;
				text-align: center;
				margin-top: 26rpx;
				display: flex;
				align-items: center;
				color: #333;
				background: #F7F7F7;
				border-radius: 300rpx;
				input{
					width: 660rpx;
					text-align: left;
					padding: 0 25px;
				}
			}
		}
		.button{
			width: 100%;
			display: flex;
			justify-content: center;
			position: absolute;
			bottom: 115rpx;
			.btn{
				width: 417rpx;
				height: 110rpx;
				line-height: 110rpx;
				color: #fff;
				border-radius: 250rpx;
				text-align: center;
				font-size: 36rpx;
				background: #ff6500;
				margin-top: 145rpx;
			}
		}
	}

	
</style>