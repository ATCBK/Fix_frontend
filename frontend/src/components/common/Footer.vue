<template>
  <footer class="bg-gray-900 text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- 公司信息 -->
        <div class="footer-col">
          <div class="mb-4">
            <!-- Logo图片 -->
            <div class="h-10 w-10 mb-2 flex items-center justify-center">
              <img src="@/assets/images/icon.png" alt="云梦智联" class="object-contain" />
            </div>
            <h3 class="text-xl font-bold">云梦智联</h3>
          </div>
          <p class="text-gray-400 mb-4">上海云梦智联科技有限公司是一家专注于AI赋能解决方案及相关生态软件开发的企业</p>
        </div>

        <!-- 快速链接 -->
        <div class="footer-col">
          <h4
            class="text-lg font-semibold mb-4 relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-[30px] after:h-[2px] after:bg-primary">
            快速链接</h4>
          <ul class="space-y-2">
            <li>
              <router-link to="/" class="text-gray-400 hover:text-white transition-colors">首页</router-link>
            </li>
            <li>
              <router-link to="/cases" class="text-gray-400 hover:text-white transition-colors">案例</router-link>
            </li>
            <li>
              <router-link to="/history" class="text-gray-400 hover:text-white transition-colors">公司历程</router-link>
            </li>
            <li>
              <router-link to="/team" class="text-gray-400 hover:text-white transition-colors">创始团队</router-link>
            </li>
          </ul>
        </div>

        <!-- 联系我们 -->
        <div class="footer-col">
          <h4
            class="text-lg font-semibold mb-4 relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-[30px] after:h-[2px] after:bg-primary">
            联系我们</h4>
          <ul class="space-y-3">
            <li class="flex items-start">
              <i class="fas fa-map-marker-alt text-primary mt-1 mr-3"></i>
              <span class="text-gray-400">浦东新区南汇新城镇水芸路418号临港数字大厦</span>
            </li>
            <li class="flex items-start">
              <i class="fas fa-phone text-primary mt-1 mr-3"></i>
              <span class="text-gray-400">+86 18001633139</span>
            </li>
            <li class="flex items-start">
              <i class="fas fa-envelope text-primary mt-1 mr-3"></i>
              <span class="text-gray-400">admin@clouddreamai.com</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 版权信息 -->
      <div class="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        <p>Copyright© {{ currentYear }} . All Rights Reserved.</p>
        <p class="mt-2">
          <a href="https://beian.miit.gov.cn/" target="_blank" class="hover:text-gray-400 transition-colors">
            <i class="fas fa-shield-alt mr-1"></i>沪ICP备2024050497号-2
          </a>
        </p>
      </div>
    </div>
  </footer>

  <!-- 悬浮备案信息 -->
  <div
    class="fixed bottom-0 right-0 mb-2 mr-2 sm:mb-2 sm:mr-2 text-xs sm:text-xs bg-gray-800 bg-opacity-80 text-white py-1 px-3 rounded-full shadow-md z-50 hover:bg-opacity-100 transition-all floating-beian">
    <a href="http://www.beian.gov.cn/" target="_blank" class="flex items-center">
      <img src="https://img.alicdn.com/tfs/TB1..50QpXXXXX7XpXXXXXXXXXX-40-40.png" alt="公安备案图标" class="w-4 h-4 mr-1">
      沪ICP备2024050497号-2
    </a>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

// 获取当前年份
const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped>
.text-primary {
  color: var(--primary-color);
}

.bg-primary {
  background-color: var(--primary-color);
}

.border-primary {
  border-color: var(--primary-color);
}

.after\:bg-primary::after {
  background-color: var(--primary-color);
}

/* 悬浮备案信息 */
.floating-beian {
  transition: all 0.3s ease;
}

.floating-beian:hover {
  transform: translateY(-2px);
}
</style>