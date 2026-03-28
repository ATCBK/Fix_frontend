<template>
  <div class="app-container">
    <router-view v-slot="{ Component, route }">
        <component :is="Component" :key="route.path" />
    </router-view>

    <!-- 全局回到顶部按钮 -->
    <GlobalBackToTop />
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue';

import GlobalBackToTop from './components/common/BackToTop.vue';
import { useUserStore } from './store/userStore';
import { message } from 'ant-design-vue';
import { initCozeSdk } from './utils/coze';

onMounted(async () => {
  // 页面加载完成后的初始化操作
  console.log('应用已加载');

  // 尝试自动登录
  const userStore = useUserStore();
  try {
    const success = await userStore.tryAutoLogin();
  } catch (error) {
    console.error('自动登录过程中出错:', error);
  }

  // 初始化 Coze SDK
  try {
    await initCozeSdk();
  } catch (error) {
    console.error('初始化 Coze SDK 失败:', error);
  }
});
</script>

<style>
.app-container {
  min-height: 100vh;
  width: 100%;
}

</style>