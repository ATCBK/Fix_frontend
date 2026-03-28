<template>
  <div class="layout">
    <Header />
    <main class="main-content pt-[64px] md:pt-[64px] sm:pt-[56px]">
      <router-view v-slot="{ Component }">
          <component :is="Component" />
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Header from '../components/common/Header.vue';
import Footer from '../components/common/Footer.vue';

const route = useRoute();

// 监听路由变化，处理hash跳转
watch(
  () => route.hash,
  (newHash) => {
    if (newHash) {
      // 给予一点延迟，确保DOM已经更新
      setTimeout(() => {
        const element = document.querySelector(newHash);
        if (element) {
          // 滚动到目标元素，考虑导航栏高度
          window.scrollTo({
            top: element.getBoundingClientRect().top + window.pageYOffset - 80,
            behavior: 'smooth'
          });
        }
      }, 500);
    }
  },
  { immediate: true } // 页面加载时立即执行
);

// 页面生命周期钩子，可用于其他初始化逻辑
onMounted(() => {
  // 页面初始化逻辑
  console.log('Layout mounted');

  // 处理初始hash
  if (route.hash) {
    setTimeout(() => {
      const element = document.querySelector(route.hash);
      if (element) {
        window.scrollTo({
          top: element.getBoundingClientRect().top + window.pageYOffset - 80,
          behavior: 'smooth'
        });
      }
    }, 500);
  }
});

onUnmounted(() => {
  // 清理逻辑
});
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  /* 添加相对定位，为绝对定位的子元素提供参考点 */
}

.main-content {
  flex: 1;
}

</style>