<template>
  <!-- 使用teleport将按钮直接传送到body元素下 -->
  <teleport to="body">
    <div v-if="visible"
        class="back-to-top fixed bottom-8 sm:bottom-8 left-4 sm:left-8 bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-lg sm:shadow-md cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1 active:transform active:scale-95"
        :style="{
          zIndex: 9999,
          backgroundColor: isOverFooter ? '#1890ff' : 'white',
          color: isOverFooter ? 'white' : '#333'
        }" @click="scrollToTop" :title="'回到顶部'" aria-label="回到顶部" ref="backToTopEl">
        <div class="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
          <!-- 使用SVG绘制的向上箭头图标 -->
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            class="sm:w-5 sm:h-5 transition-transform transform rotate-0">
            <path d="M12 5L4.5 12.5L6.5 14.5L10.5 10.5V19H13.5V10.5L17.5 14.5L19.5 12.5L12 5Z" fill="currentColor" />
          </svg>
        </div>
      </div>
  </teleport>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const visible = ref(false); // 初始状态设为不可见，等待滚动检测
const backToTopEl = ref<HTMLElement | null>(null); // 用于引用回到顶部按钮元素
const isOverFooter = ref(false); // 是否位于footer上方
const isAtTop = ref(true); // 是否在页面顶部

// 判断是否为登录相关页面
const isAuthPage = () => {
  return route.path.startsWith('/auth/');
};

// 滚动到顶部
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// 检查页面是否在顶部
const checkIfAtTop = () => {
  // 当滚动位置小于100px时，认为在顶部
  isAtTop.value = window.scrollY < 100;
  // 根据是否在顶部和是否是登录页来决定是否显示
  visible.value = !isAtTop.value && !isAuthPage();
};

// 检查按钮是否在页脚上方
const checkFooterPosition = () => {
  if (!backToTopEl.value) return;

  // 获取页脚元素
  const footerEl = document.querySelector('footer');


  // 获取位置信息
  const footerRect = footerEl.getBoundingClientRect();
  const btnRect = backToTopEl.value.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  // 计算按钮是否在页脚上方
  // 两种情况：1. 按钮的底部位置低于页脚的顶部 2. 页脚已经进入视口的下半部分
  const newValue = (btnRect.bottom > footerRect.top) ||
    (footerRect.top < viewportHeight * 0.9);

  if (isOverFooter.value !== newValue) {
    isOverFooter.value = newValue;

  }
};

// 检查所有位置状态
const checkPosition = () => {
  // 检查是否在顶部
  checkIfAtTop();
  // 检查是否在页脚上方
  checkFooterPosition();
};

// 监听页面滚动事件
const handleScroll = () => {
  requestAnimationFrame(checkPosition);
};

onMounted(async () => {
  await nextTick();

  // 初始检查是否为登录页和是否在顶部
  if (isAuthPage()) {
    visible.value = false;
  } else {
    // 初始检查滚动位置
    checkIfAtTop();
    checkFooterPosition();

    // 添加滚动监听
    window.addEventListener('scroll', handleScroll, { passive: true });
    // 添加窗口大小调整监听
    window.addEventListener('resize', checkPosition);

    // 强制触发一次检查
    handleScroll();
  }
});

onUnmounted(() => {
  // 移除监听
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', checkPosition);
});
</script>

<style scoped>
/* 转换效果 */
.hover\:transform {
  transition: transform 0.3s ease;
}

/* 点击效果 */
.active\:transform {
  transition: transform 0.15s ease;
}
</style>