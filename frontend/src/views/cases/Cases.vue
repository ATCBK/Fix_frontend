<template>
  <div class="cases-page bg-white min-h-screen selection:bg-blue-200 selection:text-blue-900">
    <!-- Hero区 -->
    <section class="relative h-[50vh] min-h-[360px] flex items-center justify-center overflow-hidden bg-white">
      <!-- 背景层 -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 via-white to-white"></div>
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(59,130,246,0.08),transparent_70%)]"></div>
      </div>
      <!-- 内容层 -->
      <div class="relative z-10 text-center px-6">
        <span class="inline-block py-1 px-4 rounded-full bg-white/60 border border-gray-200 text-blue-600 text-xs font-mono tracking-widest mb-6 backdrop-blur-sm shadow-sm">
          SUCCESS STORIES
        </span>
        <h1 class="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          解决方案案例
        </h1>
        <p class="text-lg md:text-xl text-gray-500 font-light max-w-2xl mx-auto">
          从供应链到全球化，覆盖企业数字化转型的全场景解决方案
        </p>
      </div>
    </section>

    <!-- 分类导航栏 -->
    <nav
      ref="categoryNavRef"
      :class="[
        'category-nav bg-white/90 backdrop-blur-md border-b border-gray-100 transition-shadow duration-300 z-30',
        { 'sticky top-[56px] md:top-[64px] shadow-sm': isNavSticky }
      ]"
    >
      <div class="container mx-auto px-6">
        <div class="flex items-center gap-8 py-3 overflow-x-auto scrollbar-hide">
          <a
            v-for="category in categories"
            :key="category.id"
            :href="'#' + category.id"
            :class="[
              'nav-item whitespace-nowrap text-sm font-medium transition-all duration-300 relative pb-1',
              activeCategoryId === category.id ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
            ]"
            @click.prevent="scrollToCategory(category.id)"
          >
            {{ category.name }}
            <span :class="[
              'absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300',
              activeCategoryId === category.id ? 'w-full' : 'w-0'
            ]"></span>
          </a>
        </div>
      </div>
    </nav>

    <!-- 分类案例展示区 -->
    <div class="container mx-auto px-6 py-24 space-y-32">
      <section
        v-for="category in categories"
        :key="category.id"
        :id="category.id"
        class="relative scroll-mt-32"
      >
        <!-- 分类标题区 -->
        <div class="category-header mb-16 border-l-4 border-blue-500 pl-6 animate-on-scroll">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{{ category.name }}</h2>
          <p class="text-blue-600 font-mono text-sm tracking-widest uppercase mb-4">{{ category.enName }}</p>
          <p class="text-gray-500 max-w-2xl text-lg font-light">{{ category.desc }}</p>
        </div>

        <!-- 案例卡片网格 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(caseItem, index) in category.cases"
            :key="caseItem.id"
            class="group relative rounded-3xl overflow-hidden cursor-pointer bg-white border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 animate-on-scroll"
            :data-delay="index * 150"
            @click="openDetail(caseItem)"
          >
            <!-- 顶部渐变色条 -->
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

            <!-- 内容区 -->
            <div class="relative z-10 p-6">
              <!-- 角标 -->
              <div class="mb-4">
                <span class="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full">
                  {{ caseItem.badge }}
                </span>
              </div>

              <!-- Logo + 产品名 -->
              <div class="flex items-center gap-3 mb-4">
                <img
                  v-if="caseItem.logo"
                  :src="caseItem.logo"
                  :alt="caseItem.productName + ' Logo'"
                  class="w-10 h-10 rounded-lg object-contain bg-gray-50 border border-gray-100"
                />
                <div v-else :class="['w-10 h-10 rounded-lg flex items-center justify-center', caseItem.gradient]">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" :d="caseItem.icon"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300 leading-tight">
                    {{ caseItem.productName }}
                  </h3>
                </div>
              </div>

              <!-- 摘要 -->
              <p class="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">{{ caseItem.summary }}</p>

              <!-- 量化成效（取前2个） -->
              <div class="flex gap-6 mb-4">
                <div v-for="result in caseItem.results.slice(0, 2)" :key="result.label">
                  <div class="text-xl font-bold text-blue-600">{{ result.value }}</div>
                  <div class="text-xs text-gray-400">{{ result.label }}</div>
                </div>
              </div>

              <!-- hover 查看详情 -->
              <div class="flex items-center gap-2 text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
                <span>查看详情</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </div>

            <!-- 底部渐变线 -->
            <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>
      </section>
    </div>

    <!-- 案例详情弹窗 -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selectedCase"
          class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          @click.self="closeDetail"
        >
          <div class="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl relative flex flex-col">
            <!-- 关闭按钮 -->
            <button
              class="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-600 hover:text-gray-900 transition-all shadow-lg"
              @click="closeDetail"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <div class="flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
              <!-- 左侧：截图展示 -->
              <div class="lg:w-[55%] flex-shrink-0 bg-gray-50 flex items-center justify-center p-4 lg:p-6">
                <!-- 有截图时展示 -->
                <div v-if="validScreenshots.length > 0" class="relative w-full flex items-center justify-center">
                  <img
                    :src="validScreenshots[0].src"
                    :alt="validScreenshots[0].alt"
                    class="w-full h-auto max-h-[280px] lg:max-h-[75vh] object-contain rounded-lg"
                  />
                  <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 rounded-b-lg">
                    <p class="text-white text-sm">{{ validScreenshots[0].caption }}</p>
                  </div>
                </div>
                <!-- 无截图时渐变色兜底 -->
                <div v-else :class="['w-full h-[200px] lg:h-[400px] rounded-lg flex items-center justify-center', selectedCase.gradient]">
                  <svg class="w-24 h-24 lg:w-32 lg:h-32 text-white/90 drop-shadow-2xl" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="0.8" :d="selectedCase.icon"></path>
                  </svg>
                </div>
              </div>

              <!-- 右侧：产品信息（桌面端独立滚动） -->
              <div class="lg:w-[45%] p-6 md:p-8 lg:p-10 lg:overflow-y-auto lg:max-h-[85vh]">
                <!-- 标签区 -->
                <div class="mb-6 flex flex-wrap gap-2">
                  <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">{{ selectedCase.badge }}</span>
                  <span class="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">{{ selectedCase.industry }}</span>
                  <span v-for="tag in selectedCase.tags" :key="tag" class="inline-block px-2 py-0.5 bg-gray-50 text-gray-500 text-xs rounded-full border border-gray-200">
                    {{ tag }}
                  </span>
                </div>

                <!-- 产品名 -->
                <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">{{ selectedCase.productName }}</h2>

                <!-- 行业痛点 -->
                <div class="mb-8">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">行业痛点</h3>
                  <p class="text-gray-600 leading-relaxed">{{ selectedCase.painPoints }}</p>
                </div>

                <!-- 解决方案 -->
                <div class="mb-8">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">解决方案</h3>
                  <p class="text-gray-600 leading-relaxed">{{ selectedCase.solution }}</p>
                </div>

                <!-- 量化成效 -->
                <div class="mb-8">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">量化成效</h3>
                  <div class="grid grid-cols-3 gap-4">
                    <div v-for="result in selectedCase.results" :key="result.label" class="text-center p-3 bg-blue-50 rounded-xl">
                      <div class="text-2xl font-bold text-blue-600">{{ result.value }}</div>
                      <div class="text-xs text-gray-500 mt-1">{{ result.label }}</div>
                    </div>
                  </div>
                </div>

                <!-- 核心功能 -->
                <div class="border-t border-gray-100 pt-8">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">核心功能</h3>
                  <div class="space-y-3">
                    <div v-for="feature in selectedCase.features" :key="feature" class="flex items-start gap-3">
                      <div class="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg class="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                      <span class="text-gray-700 font-medium">{{ feature }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import { categories } from './casesData';
import type { CaseItem } from './types';

// 弹窗状态
const selectedCase = ref<CaseItem | null>(null);

// 有效截图列表（过滤掉 src 为空的截图）
const validScreenshots = computed(() => {
  if (!selectedCase.value) return [];
  return selectedCase.value.screenshots.filter(s => s.src);
});

// 分类导航状态
const categoryNavRef = ref<HTMLElement | null>(null);
const isNavSticky = ref(false);
const activeCategoryId = ref('');

// 获取 Header 高度
const getHeaderHeight = (): number => {
  return window.innerWidth >= 768 ? 64 : 56;
};

// 滚动到指定分类
const scrollToCategory = (categoryId: string) => {
  const el = document.getElementById(categoryId);
  if (!el) return;
  const headerHeight = getHeaderHeight();
  const navHeight = categoryNavRef.value?.offsetHeight || 48;
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - navHeight - 16;
  window.scrollTo({ top, behavior: 'smooth' });
};

// 页面滚动处理：吸顶判断 + 激活分类判断
const handlePageScroll = () => {
  // 吸顶判断
  if (categoryNavRef.value) {
    const navRect = categoryNavRef.value.getBoundingClientRect();
    const headerHeight = getHeaderHeight();
    isNavSticky.value = navRect.top <= headerHeight;
  }

  // 激活分类判断
  const headerHeight = getHeaderHeight();
  const navHeight = categoryNavRef.value?.offsetHeight || 48;
  const offset = headerHeight + navHeight + 100;

  let currentId = '';
  for (const category of categories) {
    const el = document.getElementById(category.id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= offset) {
        currentId = category.id;
      }
    }
  }
  activeCategoryId.value = currentId || categories[0]?.id || '';
};

// 打开详情弹窗
const openDetail = (caseItem: CaseItem) => {
  selectedCase.value = caseItem;
  document.body.style.overflow = 'hidden';
};

// 关闭详情弹窗
const closeDetail = () => {
  selectedCase.value = null;
  document.body.style.overflow = '';
};

// ESC 键关闭弹窗
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedCase.value) {
    closeDetail();
  }
};

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
  window.addEventListener('scroll', handlePageScroll, { passive: true });

  // 初始化激活状态
  handlePageScroll();

  // IntersectionObserver 滚动入场动画
  nextTick(() => {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const delay = el.dataset.delay || '0';
          setTimeout(() => {
            el.classList.add('animated');
          }, parseInt(delay));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(el => {
      observer.observe(el);
    });
  });
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('scroll', handlePageScroll);
  document.body.style.overflow = '';
});
</script>

<style scoped>
/* Hero标题渐变文字 */
.hero-title {
  background: linear-gradient(120deg, #1e3a5f, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 导航栏滚动条隐藏 */
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

/* 导航项hover效果 */
.nav-item:hover span { width: 100%; }

/* 滚动入场动画 */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.animate-on-scroll.animated {
  opacity: 1;
  transform: translateY(0);
}

/* 弹窗过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.95);
  opacity: 0;
}

</style>
