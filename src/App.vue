<template>
  <div>
      <router-view></router-view>

    <van-tabbar route v-if="this.$route.path!='/login' && this.$route.path!='/register'">
    <van-tabbar-item icon="home-o" to="/home" >电影购票</van-tabbar-item>
    <van-tabbar-item icon="friends-o" to="/order" >我的购票</van-tabbar-item>
    <van-tabbar-item icon="setting-o" to="/user" >个人中心</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style lang="less" scoped></style>
