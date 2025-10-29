<template>
  <view class="mine-container" :style="{ height: `${windowHeight}px` }">
    <!--顶部个人信息栏-->
    <view class="header-section">
      <view class="flex padding justify-between">
        <view class="flex align-center">
          <view v-if="!avatar" class="cu-avatar xl round bg-white">
            <view class="avatar round" @click="handleToAvatar">
              <image src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/profile.png" mode="widthFix" />
            </view>
          </view>
          <image v-if="avatar" @click="handleToAvatar" :src="avatar" class="cu-avatar xl round" mode="widthFix">
          </image>
          <view v-if="!name" @click="handleToLogin" class="login-tip">
            立即登录
          </view>
          <view v-if="name" @click="handleToAvatar" class="user-info">
            <view class="u_title">
              {{ name }}
            </view>
          </view>
        </view>
        <!--   <view @click="handleToInfo" class="flex align-center">
          <text>个人信息</text>
          <view class="iconfont icon-right"></view>
        </view> -->
      </view>
    </view>

    <view class="content-section">
      <view class="menu-list">
        <view class="list-item list-item-arrow" @click="handleClearAccount" v-show="isToken">
          <view class="menu-item-box">
            <image class="clearIcon" src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/clearIcon.png"
              mode="widthFix" />
            <view>注销账号</view>
          </view>
        </view>
        <view class="list-item">
          <view class="menu-item-box">
            <image class="clearIcon" src="https://baoys.oss-cn-hangzhou.aliyuncs.com/weixin-protocol/img/version.png"
              mode="widthFix" />
            <view>版本号1.0.0</view>
          </view>
        </view>
        <!-- <view class="list-cell list-cell-arrow" @click="handleAbout">
          <view class="menu-item-box">
            <view class="iconfont icon-aixin menu-icon"></view>
            <view>关于我们</view>
          </view>
        </view>
        <view class="list-cell list-cell-arrow" @click="handleToSetting">
          <view class="menu-item-box">
            <view class="iconfont icon-setting menu-icon"></view>
            <view>应用设置</view>
          </view>
        </view> -->
      </view>
    </view>
    <u-modal content="确定注销账号吗？" width="480rpx" confirmColor="#ff6500" showCancelButton :show="show" @confirm="confirm"
      @cancel="cancel" ref="uModal"></u-modal>
  </view>
</template>

<script>
import { getToken } from '@/utils/auth'
import { removeToken } from '@/utils/auth'
import {
  getUserProfile,
} from '@/api/system/index.js';
export default {
  data() {
    return {
      isToken: getToken(),
      show: false,
      name: this.$store.state.user.name
    }
  },
  computed: {
    avatar() {
      return this.$store.state.user.avatar
    },
    windowHeight() {
      return uni.getSystemInfoSync().windowHeight - 50
    }
  },
  onShow() {
    console.log(this.$store.state.user.name,'000000');
    
    // this.getUserInfo();
    this.name = this.$store.state.user.name
  },
  methods: {
    getUserInfo() {
      let openId = getToken();
      console.log(openId, 'openId');
      getUserProfile(openId).then(res => {
        console.log(res, '999res');
        this.name = res.data?.niceName;
      })
    },
    // 注销账号
    handleClearAccount() {
      this.show = true;
    },
    confirm() {
      this.show = false;
      removeToken();
      this.$store.commit('SET_AVATAR', '');
      this.$store.commit('SET_NAME', '');
      this.$tab.reLaunch('/pages/login')
    },
    cancel() {
      this.show = false;
    },
    handleToSetting() {
      this.$tab.navigateTo('/pages/mine/setting/index')
    },
    handleToLogin() {
      this.$tab.reLaunch('/pages/login')
    },
    handleToAvatar() {
      this.$tab.navigateTo('/pages/mine/avatar/index')
    },
    handleHelp() {
      this.$tab.navigateTo('/pages/mine/help/index')
    },
    handleAbout() {
      this.$tab.navigateTo('/pages/mine/about/index')
    },
    handleJiaoLiuQun() {
      this.$modal.showToast('QQ群：①133713780(满)、②146013835(满)、③189091635')
    },
    handleBuilding() {
      this.$modal.showToast('模块建设中~')
    }
  }
}
</script>

<style lang="scss" scoped>
page {
  background-color: #f5f6f7;
}

.cu-avatar {
  border: none !important;
}

.mine-container {
  width: 100%;
  height: 100%;

  .header-section {
    padding: 15px 15px 45px 15px;
    color: #333;

    .login-tip {
      font-size: 18px;
      margin-left: 10px;
      color: #333333;
    }

    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }

    .cu-avatar {
      border: 2px solid #eaeaea;

      .icon {
        font-size: 40px;
      }
    }

    .user-info {
      margin-left: 15px;

      .u_title {
        font-size: 18px;
        line-height: 30px;
      }
    }
  }

  .content-section {
    position: relative;
    top: -50px;

    .menu-list {
      background-color: #fff;
      // box-sizing: border-box;
      border-radius: 20rpx;
      padding: 15rpx 15rpx;

      .clearIcon {
        width: 48rpx;
        height: 48rpx;
        margin-right: 10px;
      }

      .list-item-arrow::before {
        content: ' ';
        height: 10px;
        width: 10px;
        border-width: 2px 2px 0 0;
        border-color: #c0c0c0;
        border-style: solid;
        -webkit-transform: matrix(0.5, 0.5, -0.5, 0.5, 0, 0);
        transform: matrix(0.5, 0.5, -0.5, 0.5, 0, 0);
        position: absolute;
        top: 50%;
        margin-top: -6px;
        right: 30rpx;
      }

      .list-item {
        position: relative;
        width: 100%;
        box-sizing: border-box;
        background-color: #fff;
        color: #333;
        padding: 24rpx 30rpx;
        // border-radius: 20rpx;
      }
    }
  }
}
</style>
