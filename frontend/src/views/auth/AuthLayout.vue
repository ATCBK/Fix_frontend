<template>
  <div class="auth-container min-h-screen flex flex-col-reverse md:flex-row">
    <!-- 左侧介绍栏 -->
    <div
      class="auth-intro w-full md:w-1/2 bg-primary text-white p-4 md:p-12 min-h-[30vh] md:min-h-full -mt-[1px] md:mt-0 py-[5vh] md:py-0 flex flex-col md:justify-center">
      <div class="max-w-lg mx-auto md:py-8">
        <!-- 移动端隐藏Logo和返回主页链接，已在表单区域顶部添加 -->
        <div class="mb-6 hidden md:block">
          <router-link to="/" class="flex items-center">
            <div class="h-10 w-10 mr-3 flex items-center justify-center">
              <img src="@/assets/images/icon.png" alt="云梦智联" class="w-full h-full object-contain" />
            </div>
            <h1 class="text-2xl font-bold">云梦智联</h1>
          </router-link>
        </div>

        <h2 class="text-2xl md:text-4xl font-bold mb-3 md:mb-6">上海云梦智联科技有限公司</h2>
        <p class="text-base md:text-lg mb-4 md:mb-8 text-gray-100">专注于AI赋能解决方案及相关生态软件开发的企业，帮助您实现业务数字化转型。</p>

        <!-- 移动端只显示部分特性 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          <div class="feature-item flex items-start">
            <div class="feature-icon mr-3 text-2xl">
              <i class="fas fa-robot"></i>
            </div>
            <div>
              <h3 class="font-semibold mb-1">智能化助手</h3>
              <p class="text-sm text-gray-100">企业级工作流智能中枢，提升运营效率</p>
            </div>
          </div>

          <div class="feature-item flex items-start">
            <div class="feature-icon mr-3 text-2xl">
              <i class="fas fa-brain"></i>
            </div>
            <div>
              <h3 class="font-semibold mb-1">知识库管理</h3>
              <p class="text-sm text-gray-100">构建企业专属知识体系</p>
            </div>
          </div>

          <div class="feature-item hidden md:flex items-start">
            <div class="feature-icon mr-3 text-2xl">
              <i class="fas fa-chart-line"></i>
            </div>
            <div>
              <h3 class="font-semibold mb-1">个人IP打造</h3>
              <p class="text-sm text-gray-100">提升个人影响力与商业价值</p>
            </div>
          </div>

          <div class="feature-item hidden md:flex items-start">
            <div class="feature-icon mr-3 text-2xl">
              <i class="fas fa-shield-alt"></i>
            </div>
            <div>
              <h3 class="font-semibold mb-1">技术自动更新</h3>
              <p class="text-sm text-gray-100">全网获取转化前沿技术项目</p>
            </div>
          </div>
        </div>

        <!-- 移动端隐藏客户评价 -->
        <div class="testimonial bg-white bg-opacity-10 p-5 rounded-lg hidden md:block mt-2">
          <p class="italic text-gray-100 mb-3">"奥克斯集团智能简历审核申请系统集成自动化简历评分、面试功能，提升招聘流程效率与科学性，助力企业数字化转型。"</p>
          <div class="flex items-center">
            <div class="w-10 h-10 rounded-full mr-3 bg-white bg-opacity-20 flex items-center justify-center">
              <span class="text-xs">头像</span>
            </div>
            <div>
              <h4 class="font-medium">企业客户</h4>
              <p class="text-sm text-gray-200">奥克斯集团</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧表单区 -->
    <div
      class="auth-form w-full md:w-1/2 bg-white p-4 py-5 md:py-0 md:p-12 flex flex-col justify-center min-h-[70vh] md:min-h-full border-b md:border-b-0 border-gray-100">
      <div class="max-w-md mx-auto w-full md:py-12">
        <!-- 添加返回主页按钮 -->
        <div class="mb-6 flex justify-between items-center">
          <!-- 移动端显示Logo -->
          <div class="md:hidden">
            <router-link to="/" class="flex items-center">
              <div class="h-8 w-8 mr-2 flex items-center justify-center">
                <img src="@/assets/images/icon.png" alt="云梦智联" class="w-full h-full object-contain" />
              </div>
              <span class="text-xl font-bold">云梦智联</span>
            </router-link>
          </div>
          <!-- 返回主页按钮 -->
          <router-link to="/"
            class="back-to-home flex items-center text-primary hover:text-primary-dark transition-colors">
            <a-button type="link" class="flex items-center p-0">
              <template #icon><left-outlined /></template>
              返回主页
            </a-button>
          </router-link>
        </div>
        <router-view v-slot="{ Component, route }">
            <component :is="Component" :key="route.path" />
        </router-view>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue';

import { LeftOutlined } from '@ant-design/icons-vue';
import { createPinia } from 'pinia'
onMounted(() => {
  // 页面加载完成后的初始化操作
});
</script>

<style scoped>
.auth-container {
  background-color: var(--background-color);
}

.auth-intro {
  background-color: var(--primary-color);
  background-image: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
}

.feature-icon {
  color: rgba(255, 255, 255, 0.9);
}

.feature-item {
  transition: transform 0.3s;
}

.feature-item:hover {
  transform: translateY(-3px);
}

</style>