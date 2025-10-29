<template>
	<view>
    <web-view fullscreen="false" :webview-styles="webviewStyles" :src="`${params.url}`" @message="handleMessage"></web-view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        params: {},
        webviewStyles: {
          progress: {
            color: "#FF3333"
          }
        }
      }
    },
    props: {
      src: {
        type: [String],
        default: null
      }
    },
	onBackPress(e) {
		console.log(e,'eee999');
	    // 处理左上角返回按钮点击
	  },
    onLoad(event) {
      this.params = event
      this.params.url = decodeURIComponent(this.params.url);
	    console.log(event,'event');
      if (event.title) {
        uni.setNavigationBarTitle({
          title: event.title
        })
      }
  },
  methods: {
	  
    handleMessage(e) {
      console.log(e,'eee');
      
      // 接收来自 web-view 的 postMessage 消息
      const msg = e.detail.data[0]
      if (msg && msg.action === 'closeWebView') {
        uni.navigateBack({
          delta: 1 // 返回上一页
        })
      }
    }
  }
  }
</script>
