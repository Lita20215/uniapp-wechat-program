<template>
  <view class="container">
    <scroll-view 
      class="scroll-area"
      scroll-y="true"
      :style="{height: '100vh'}"
      :scroll-with-animation="true"
      :enable-back-to-top="true"
      :scroll-top="scrollTop">
      
      <view 
        v-for="(item, index) in imageList" 
        :key="index"
        class="image-container"
        :style="{
          transform: `scale(${currentIndex === index ? scale : 1})`,
          transformOrigin: 'center center',
          transition: currentIndex === index ? transition : 'none'
        }"
        @touchstart="handleTouchStart($event, index)"
        @touchmove="handleTouchMove($event, index)"
        @touchend="handleTouchEnd($event, index)"
        @touchcancel="handleTouchEnd($event, index)">
        
        <image 
          class="img" 
          mode="widthFix" 
          :src="item">
        </image>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      scale: 1,
      startScale: 1,
      transition: 'none',
      initialDistance: 0,
      currentIndex: -1,
      scrollTop: 0,
      isScaling: false, // 标记是否正在进行缩放操作
      imageList: [
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/1.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/2.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/3.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/4.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/5.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/6.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/7.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/8.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/9.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/10.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/11.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/12.jpg',
        'https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/yhfwxy/13.jpg'
      ]
    }
  },
  methods: {
    handleTouchStart(e, index) {
      if (e.touches.length === 2) {
        this.currentIndex = index;
        this.startScale = this.scale;
        this.initialDistance = this.getDistance(e.touches[0], e.touches[1]);
        this.transition = 'none';
        this.isScaling = true; // 标记开始缩放
      }
    },
    
    handleTouchMove(e, index) {
      if (e.touches.length === 2 && this.currentIndex === index) {
        // 只在双指操作时阻止默认行为
        e.preventDefault();
        e.stopPropagation();
        
        const currentDistance = this.getDistance(e.touches[0], e.touches[1]);
        this.scale = this.startScale * (currentDistance / this.initialDistance);
        this.scale = Math.min(Math.max(0.5, this.scale), 3);
      } else if (e.touches.length === 1 && this.isScaling) {
        // 单指但仍在缩放状态时，阻止滚动
        e.preventDefault();
      }
    },
    
    handleTouchEnd(e, index) {
      if (this.currentIndex === index) {
        if (this.scale < 1) {
          this.scale = 1;
        }
        this.transition = 'transform 0.3s';
        
        // 延迟重置currentIndex，让用户看到动画效果
        setTimeout(() => {
          this.currentIndex = -1;
          this.isScaling = false; // 重置缩放状态
        }, 300);
      }
    },
    
    getDistance(touch1, touch2) {
      const x = touch2.clientX - touch1.clientX;
      const y = touch2.clientY - touch1.clientY;
      return Math.sqrt(x * x + y * y);
    }
  }
}
</script>

<style scoped>
.container {
  width: 100%;
  height: 100vh;
}

.scroll-area {
  width: 100%;
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 10rpx;
}

.img {
  width: 100%;
  user-select: none;
}
</style>