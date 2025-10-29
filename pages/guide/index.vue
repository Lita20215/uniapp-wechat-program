<template>
	<view class="guide-container flex flex-direction align-center">
		<view class="title">开启全家健康保障</view>
		<view class="subtitle">医疗保单，众多家庭用户的选择</view>
		<view class="logo">
			<image src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/guide_logo.png" mode="widthFix" />
		</view>
		<view @click="gotoIndex" class="btn">立即体验</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		mounted () {
			setTimeout(()=>{
				this.gotoIndex();
			},3000)
		},
		methods: {
			gotoIndex(){
				uni.switchTab({
				  url: '/pages/index'
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
.guide-container{
	height: 100vh;
	background: #fff;
	.title{
		font-size:58rpx;
		color: #414141;
		font-weight: bold;
		margin-top: 78rpx;
	}
	.subtitle{
		font-size: 36rpx;
		color: #777777;
		margin-top: 30rpx;
	}
	.logo{
		margin-top: 107rpx;
		image{
			width: 608rpx;
			height: 542rpx;
		}
	}
	
	.btn{
		width: 560rpx;
		height: 110rpx;
		line-height: 110rpx;
		color: #fff;
		border-radius: 250rpx;
		text-align: center;
		font-size: 44rpx;
		background: linear-gradient(90deg, #fc4100, #ff7302);
		margin-top: 125rpx;
	}
}
</style>
