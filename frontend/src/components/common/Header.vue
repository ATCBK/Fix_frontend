<template>
  <a-layout-header
    :class="['header', 'fixed w-full z-50 top-0', { 'header-scrolled': isScrolled }, 'h-[56px] md:h-[64px]']">
    <div class="container mx-auto px-4 h-full flex items-center justify-between">
      <!-- 移动端布局 -->
      <div class="flex items-center justify-between w-full md:hidden">
        <!-- 左侧：菜单按钮 -->
        <button @click="showMobileMenu = !showMobileMenu" class="text-gray-700 flex-shrink-0">
          <menu-outlined v-if="!showMobileMenu" class="text-lg" />
          <close-outlined v-else class="text-lg" />
        </button>

        <!-- 右侧：登录按钮 -->
        <div class="flex items-center">
          <template v-if="isLoggedIn">
            <a-dropdown trigger="click" placement="bottomRight">
              <a-avatar :src="userInfo?.avatar || ''" class="cursor-pointer">
                {{ userInfo?.username?.charAt(0).toUpperCase() || 'U' }}
              </a-avatar>
              <template #overlay>
                <a-menu>
                  <a-menu-item key="profile">
                    <router-link to="/profile">个人中心</router-link>
                  </a-menu-item>
                  <a-menu-item v-if="isAdmin" key="user-management">
                    <router-link to="/admin/users">用户管理</router-link>
                  </a-menu-item>
                  <a-menu-divider />
                  <a-menu-item key="logout" @click="handleLogout">退出登录</a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </template>
          <template v-else>
            <router-link to="/auth/login"
              class="auth-btn login-btn text-sm font-medium px-3 py-1.5 rounded-md border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
              登录
            </router-link>
          </template>
        </div>
      </div>

      <!-- 桌面端布局 -->
      <div class="hidden md:flex items-center justify-between w-full">
        <!-- 桌面端Logo -->
        <div class="logo-desktop">
          <router-link to="/" class="logo-link flex items-center">
            <div class="logo-img h-8 w-8 flex items-center justify-center">
              <img src="@/assets/images/icon.png" alt="云梦智联" class="w-full h-full object-contain" />
            </div>
            <span class="logo-text text-xl font-bold ml-2">云梦智联</span>
          </router-link>
        </div>

        <!-- 桌面端导航菜单 -->
        <nav class="flex items-center space-x-6">
          <router-link v-for="item in navItems" :key="item.path" :to="item.path"
            class="nav-link text-base font-medium hover:text-primary transition-colors"
            :class="{ 'router-link-exact-active': isActiveRoute(item.path) }">
            {{ item.label }}
          </router-link>
        </nav>

        <!-- 桌面端认证按钮 -->
        <div class="flex items-center space-x-3">
          <template v-if="isLoggedIn">
            <a-dropdown trigger="click" placement="bottomRight">
              <a-avatar :src="userInfo?.avatar || ''" class="cursor-pointer">
                {{ userInfo?.username?.charAt(0).toUpperCase() || 'U' }}
              </a-avatar>
              <template #overlay>
                <a-menu>
                  <a-menu-item key="profile">
                    <router-link to="/profile">个人中心</router-link>
                  </a-menu-item>
                  <a-menu-item v-if="isAdmin" key="user-management">
                    <router-link to="/admin/users">用户管理</router-link>
                  </a-menu-item>
                  <a-menu-divider />
                  <a-menu-item key="logout" @click="handleLogout">退出登录</a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </template>
          <template v-else>
            <router-link to="/auth/login"
              class="auth-btn login-btn text-sm font-medium px-4 py-2 rounded-md border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
              登录
            </router-link>
            <router-link to="/auth/register"
              class="auth-btn register-btn text-sm font-medium px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-dark transition-colors">
              注册
            </router-link>
          </template>
        </div>
      </div>
    </div>

    <!-- 移动端菜单 -->
      <div v-if="showMobileMenu"
        class="mobile-menu absolute left-0 right-0 bg-white shadow-md py-4 px-4 z-40 top-[56px] md:top-[64px] max-h-[calc(100vh-56px)] md:max-h-[calc(100vh-64px)] overflow-y-auto">
        <div class="flex flex-col space-y-3">
          <router-link v-for="item in navItems" :key="item.path" :to="item.path"
            class="mobile-nav-link py-2 px-3 hover:bg-gray-100 rounded-md transition-colors flex items-center"
            :class="{ 'router-link-exact-active bg-gray-50': isActiveRoute(item.path) }"
            @click="showMobileMenu = false">
            {{ item.label }}
          </router-link>
        </div>
      </div>
  </a-layout-header>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted, reactive, watch } from 'vue';
import { useUserStore } from '../../store/userStore';
import { useRouter, useRoute } from 'vue-router';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons-vue';
import type { UserInfo } from '../../store/userStore';

const userStore = useUserStore();
const router = useRouter();
const route = useRoute();

// 使用计算属性从Pinia store获取状态
const isLoggedIn = computed(() => userStore.isLoggedIn);
// 判断用户是否是管理员
const isAdmin = computed(() => userInfo.value?.role === 'admin');

// 用户信息状态，通过API获取
const userInfo = ref<UserInfo | null>(null);

// 获取用户信息
const fetchUserInfo = async () => {
  if (userStore.isLoggedIn) {
    userInfo.value = await userStore.getUserInfo();
  } else {
    userInfo.value = null;
  }
};

// 导航菜单项
const navItems = [
  { label: '首页', path: '/' },
  { label: '案例', path: '/cases' },
  { label: '公司历程', path: '/history' },
  { label: '创始团队', path: '/team' },
];

// 控制移动端菜单显示
const showMobileMenu = ref(false);

// 监听滚动事件改变导航栏样式
const isScrolled = ref(false);
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

// 判断当前路由是否激活
const isActiveRoute = (path: string) => {
  // 精确匹配路由路径
  if (path === '/') {
    return route.path === '/';
  }

  return route.path === path;
};

// 退出登录
const handleLogout = () => {
  userStore.logout();
  userInfo.value = null;
  router.push({ path: '/' });
};

// 监听路由变化，重新获取用户信息
watch(
  () => route.path,
  async () => {
    await fetchUserInfo();
  }
);

// 监听登录状态变化，重新获取用户信息
watch(
  () => userStore.isLoggedIn,
  async (newValue) => {
    if (newValue) {
      await fetchUserInfo();
    } else {
      userInfo.value = null;
    }
  }
);

onMounted(async () => {
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // 初始检查

  // 初始获取用户信息
  await fetchUserInfo();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.header {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
}

.header-scrolled {
  background-color: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.logo-link {
  color: var(--heading-color);
  transition: opacity 0.3s;
}

.logo-link:hover {
  opacity: 0.8;
}

.nav-link {
  color: var(--text-color);
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary-color);
  transition: width 0.3s;
}

.nav-link:hover::after,
.router-link-exact-active.nav-link::after {
  width: 100%;
}

.router-link-exact-active.nav-link {
  color: var(--primary-color);
}

</style>