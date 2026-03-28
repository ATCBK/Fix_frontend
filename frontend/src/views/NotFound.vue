<template>
  <div class="not-found-page min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
    <div class="max-w-md w-full text-center">
      <div class="error-code text-7xl sm:text-9xl font-bold text-primary mb-4">404</div>

      <h1 class="text-2xl sm:text-3xl font-bold mb-4 text-gray-800">页面未找到</h1>

      <p class="text-gray-600 mb-8">
        您访问的页面不存在或已被移动。请检查URL地址是否正确，或返回首页继续浏览。
      </p>

      <div class="flex flex-row justify-center space-x-4">
        <a-button type="primary" size="large" @click="goBack" class="not-found-btn flex items-center justify-center">
          <i class="fas fa-arrow-left mr-2"></i> <span class="btn-text">返回</span>
        </a-button>
        
        <router-link to="/">
          <a-button size="large" class="not-found-btn flex items-center justify-center">
            <i class="fas fa-home mr-2"></i> <span class="btn-text">首页</span>
          </a-button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  router.back();
};
</script>

<style scoped>
.text-primary {
  color: var(--primary-color);
}

.error-code {
  text-shadow: 3px 3px 0 rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 按钮样式 */
.not-found-btn {
  min-width: 100px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.not-found-btn i {
  display: inline-flex;
  align-items: center;
}

.btn-text {
  position: relative;
  left: -4px; /* 文字向左偏移 */
}

</style> 