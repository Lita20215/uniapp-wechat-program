<template>
	<view class="detail_container">
		<!-- <img src="https://img-s.msn.cn/tenant/amp/entityid/AA1FbCQ3.img?w=638&amp;h=384&amp;m=6&amp;x=198&amp;y=117&amp;s=211&amp;d=211" /> -->
		<view class="title_box">
			<image :src="contentObj.coverImage" />
			<view class="title">{{contentObj.title}}</view>
			<view class="time">发布时间：{{contentObj.modifyTime}}</view>
		</view>
		<view class="content" v-html="contentHtml"></view>
	</view>
</template>

<script>
	import {
		getDetail
	} from '@/api/system/index.js';
	import {
		getNewsType,
		getNewQuery
	} from '@/api/system/index.js';
	export default {
		data() {
			return{
				id:'',
				contentObj: {},
				contentHtml:'',
				rawHtml: '<p>复制的内容包含图片：<img src="https://baoys.oss-cn-hangzhou.aliyuncs.com/background/intercept/c44c3c5d-8805-46d5-874b-295099cb282f.png" contenteditable="false" style="font-size: 14px; max-width: 100%;" /></p>'
			}
		},
		onLoad(options) {
			console.log(options,'options','---');
			this.id = options.id;
			this.getDetail(this.id);
		},
		onPullDownRefresh() {
			console.log('refresh');
			setTimeout(()=> {
				this.getDetail(this.id);
				uni.stopPullDownRefresh();
			}, 500);
		},
		methods: {
			fixButtonImageNesting(html) {
			  // 匹配 <button> 中的 <img> 并移除 button 标签
			  try{
				  return html.replace(/<button[^>]*>(.*?<img[^>]*>.*?)<\/button>/gi, '$1');
			  }catch(err){
				 return null 
			  }
			},
			removeImgStyle(html) {
			  // 匹配img标签中的style属性并移除
			  try{
			  	return html.replace(/(<img[^>]*)(>)/gi, '$1 style="width:100%;height:auto;display:block"$2');
			  }catch(err){
			  	return null 
			  }
			  
			},
			getDetail(id){
				getDetail(id).then((res)=>{
					console.log(res,'res');
					this.contentObj = res.data
					this.contentHtml = this.fixButtonImageNesting(res.data?.content) || res.data?.content;
					this.contentHtml = this.removeImgStyle(this.contentHtml) || this.contentHtml;
					console.log(this.contentHtml,'this.contentHtml');
					// document.title = contentObj.title;
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.detail_container{
		width: 100%;
		padding: 30rpx;
		background: #fff;
		img{
			width: 100%;
		}
		.title_box{
			width: 100%;
			padding: 0 10rpx;
			background: #fff !important;
			image{
				width: 100%;
				height: 300rpx;
			}
			.title{
				color: #333;
				font-weight: bold;
				font-size: 30rpx;
				margin-top: 20rpx;
			}
			.time{
				color: #999;
				font-size: 24rpx;
				margin-top: 20rpx;
				margin-bottom: 30rpx;
			}
		}
		.content{
			width: 100%;
			padding: 0px 10rpx 20px;
			background: #fff;
			img{
				width: 100% !important;
			}
		}
		
	}
</style>