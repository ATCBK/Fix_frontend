<template>
  <div class="history-container">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 class="text-4xl font-bold text-center mb-12 timeline-title">
        云梦智联发展历程
      </h1>

      <div class="timeline-wrapper">
        <!-- 桌面端交替式时间轴 - 在md屏幕尺寸以上显示 -->
        <a-timeline mode="alternate" class="custom-timeline hidden md:block">
          <!-- 2023年前 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot md:w-[48px] md:h-[48px] lg:w-[54px] lg:h-[54px]">
                <a-avatar class="year-avatar" shape="circle"
                  :size="{ xs: 38, sm: 38, md: 44, lg: 48, xl: 48, xxl: 48 }">
                  <template #icon><code-sandbox-outlined /></template>
                </a-avatar>
                <span class="year md:text-xs lg:text-sm">2022</span>
                <div class="timeline-line sm:timeline-line md:timeline-line lg:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-[500px] md:max-w-[400px] lg:max-w-[500px] p-6 md:p-4 lg:p-6"
              ref="item2023before">
              <div class="timeline-badge bg-gradient-to-r from-blue-300 to-blue-500">技术沉淀阶段</div>
              <h2 class="text-2xl md:text-xl lg:text-2xl font-bold mb-4">Web3先驱</h2>
              <div class="timeline-details w-full text-base md:text-sm lg:text-base space-y-2">
                <p class="timeline-paragraph">• 主攻Web3领域，完成多款工具及小游戏开发</p>
                <p class="timeline-paragraph">• 为AI产品研发奠定技术基础</p>
              </div>
            </div>
          </a-timeline-item>

          <!-- 2023年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot md:w-[48px] md:h-[48px] lg:w-[54px] lg:h-[54px]">
                <a-avatar class="year-avatar" shape="circle"
                  :size="{ xs: 38, sm: 38, md: 44, lg: 48, xl: 48, xxl: 48 }">
                  <template #icon><bulb-outlined /></template>
                </a-avatar>
                <span class="year md:text-xs lg:text-sm">2023</span>
                <div class="timeline-line sm:timeline-line md:timeline-line lg:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-[500px] md:max-w-[400px] lg:max-w-[500px] p-6 md:p-4 lg:p-6"
              ref="item2023">
              <div class="timeline-badge bg-gradient-to-r from-purple-300 to-purple-500">AI领域突破期</div>
              <h2 class="text-2xl md:text-xl lg:text-2xl font-bold mb-4">转型与创新</h2>
              <div class="timeline-details w-full text-base md:text-sm lg:text-base space-y-2">
                <p class="timeline-paragraph">• 切入AI赛道，转型为QQ机器人社群开发团队</p>

                <p class="timeline-paragraph">• 成立TANGandXUE团队，启动"群梦计划"</p>
                <p class="timeline-paragraph">• 开发AI工具箱平台，提供多样化服务</p>

              </div>
            </div>
          </a-timeline-item>

          <!-- 2024年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot md:w-[48px] md:h-[48px] lg:w-[54px] lg:h-[54px]">
                <a-avatar class="year-avatar" shape="circle"
                  :size="{ xs: 38, sm: 38, md: 44, lg: 48, xl: 48, xxl: 48 }">
                  <template #icon><rocket-outlined /></template>
                </a-avatar>
                <span class="year md:text-xs lg:text-sm">2024</span>
                <div class="timeline-line sm:timeline-line md:timeline-line lg:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-[500px] md:max-w-[400px] lg:max-w-[500px] p-6 md:p-4 lg:p-6"
              ref="item2024">
              <div class="timeline-badge bg-gradient-to-r from-green-300 to-green-500">产品矩阵构建期</div>
              <h2 class="text-2xl md:text-xl lg:text-2xl font-bold mb-4">企业起航</h2>
              <div class="timeline-details w-full text-base md:text-sm lg:text-base space-y-2">
                <p class="timeline-paragraph">• 推出C端产品"ChatXUE"和AI图像平台"智绘万象"</p>

                <p class="timeline-paragraph">• 赋能数十家中小企业实现AI数字化转型</p>
                <p class="timeline-paragraph">• 上海云梦智联科技有限公司成立</p>
              </div>
            </div>
          </a-timeline-item>

          <!-- 2025年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot md:w-[48px] md:h-[48px] lg:w-[54px] lg:h-[54px]">
                <a-avatar class="year-avatar" shape="circle"
                  :size="{ xs: 38, sm: 38, md: 44, lg: 48, xl: 48, xxl: 48 }">
                  <template #icon><global-outlined /></template>
                </a-avatar>
                <span class="year md:text-xs lg:text-sm">2025</span>
                <div class="timeline-line sm:timeline-line md:timeline-line lg:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-[500px] md:max-w-[400px] lg:max-w-[500px] p-6 md:p-4 lg:p-6"
              ref="item2025">
              <div class="timeline-badge bg-gradient-to-r from-red-300 to-red-500">行业深耕阶段</div>
              <h2 class="text-2xl md:text-xl lg:text-2xl font-bold mb-4">行业引领者</h2>
              <div class="timeline-details w-full text-base md:text-sm lg:text-base space-y-2">
                <p class="timeline-paragraph">• 实现高效率人+Agent协作，引领行业发展</p>

                <p class="timeline-paragraph">• 与奥克斯、天辰人力等垂类行业深度合作</p>

                <p class="timeline-paragraph">• 定制研发多套SaaS系统，提升行业效能</p>
                <p class="timeline-paragraph">• 提出领先的多智能体协作模式</p>

              </div>
            </div>
          </a-timeline-item>
        </a-timeline>

        <!-- 移动端竖向时间轴 - 在md屏幕尺寸以下显示 -->
        <a-timeline mode="left" class="custom-timeline mobile-timeline md:hidden">
          <!-- 2022年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot w-[48px] h-[48px]">
                <a-avatar class="year-avatar" shape="circle" :size="42">
                  <template #icon><code-sandbox-outlined /></template>
                </a-avatar>
                <span class="year text-xs">2023</span>
                <div class="timeline-line sm:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-full p-4" ref="mobile2023before">
              <div class="timeline-badge bg-gradient-to-r from-blue-300 to-blue-500">技术沉淀阶段</div>
              <h2 class="text-xl font-bold mb-3">Web3先驱</h2>
              <div class="timeline-details w-full text-sm space-y-2">
                <p class="timeline-paragraph">• 主攻Web3领域，完成多款工具及小游戏开发</p>
                <p class="timeline-paragraph">• 为AI产品研发奠定技术基础</p>
              </div>
            </div>
          </a-timeline-item>

          <!-- 2023年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot w-[48px] h-[48px]">
                <a-avatar class="year-avatar" shape="circle" :size="42">
                  <template #icon><bulb-outlined /></template>
                </a-avatar>
                <span class="year text-xs">2023</span>
                <div class="timeline-line sm:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-full p-4" ref="mobile2023">
              <div class="timeline-badge bg-gradient-to-r from-purple-300 to-purple-500">AI领域突破期</div>
              <h2 class="text-xl font-bold mb-3">转型与创新</h2>
              <div class="timeline-details w-full text-sm space-y-2">
                <p class="timeline-paragraph">• 切入AI赛道，转型为QQ机器人社群开发团队</p>
                <p class="timeline-paragraph">• 成立TANGandXUE团队，启动"群梦计划"</p>

                <p class="timeline-paragraph">• 开发AI工具箱平台，提供多样化服务</p>
              </div>
            </div>
          </a-timeline-item>

          <!-- 2024年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot w-[48px] h-[48px]">
                <a-avatar class="year-avatar" shape="circle" :size="42">
                  <template #icon><rocket-outlined /></template>
                </a-avatar>
                <span class="year text-xs">2024</span>
                <div class="timeline-line sm:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-full p-4" ref="mobile2024">
              <div class="timeline-badge bg-gradient-to-r from-green-300 to-green-500">产品矩阵构建期</div>
              <h2 class="text-xl font-bold mb-3">企业起航</h2>
              <div class="timeline-details w-full text-sm space-y-2">
                <p class="timeline-paragraph">• 推出C端产品"ChatXUE"和AI图像平台"智绘万象"</p>
                <p class="timeline-paragraph">• 赋能数十家中小企业实现AI数字化转型</p>
                <p class="timeline-paragraph">• 上海云梦智联科技有限公司成立</p>
              </div>
            </div>
          </a-timeline-item>

          <!-- 2025年 -->
          <a-timeline-item class="timeline-item">
            <template #dot>
              <div class="custom-dot w-[48px] h-[48px]">
                <a-avatar class="year-avatar" shape="circle" :size="42">
                  <template #icon><global-outlined /></template>
                </a-avatar>
                <span class="year text-xs">2025</span>
                <div class="timeline-line sm:timeline-line"></div>
              </div>
            </template>
            <div class="timeline-content max-w-full p-4" ref="mobile2025">
              <div class="timeline-badge bg-gradient-to-r from-red-300 to-red-500">行业深耕阶段</div>
              <h2 class="text-xl font-bold mb-3">行业引领者</h2>
              <div class="timeline-details w-full text-sm space-y-2">
                <p class="timeline-paragraph">• 实现高效率人+Agent协作，引领行业发展</p>

                <p class="timeline-paragraph">• 与奥克斯、天辰人力等垂类行业深度合作</p>
                <p class="timeline-paragraph">• 定制研发多套SaaS系统，提升行业效能</p>

                <p class="timeline-paragraph">• 提出领先的多智能体协作模式</p>
              </div>
            </div>
          </a-timeline-item>
        </a-timeline>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { Timeline } from 'ant-design-vue';
import {
  CodeSandboxOutlined,
  BulbOutlined,
  RocketOutlined,
  GlobalOutlined
} from '@ant-design/icons-vue';

// 引用DOM元素 - 桌面端
const item2023before = ref<HTMLElement | null>(null);
const item2023 = ref<HTMLElement | null>(null);
const item2024 = ref<HTMLElement | null>(null);
const item2025 = ref<HTMLElement | null>(null);

// 引用DOM元素 - 移动端
const mobile2023before = ref<HTMLElement | null>(null);
const mobile2023 = ref<HTMLElement | null>(null);
const mobile2024 = ref<HTMLElement | null>(null);
const mobile2025 = ref<HTMLElement | null>(null);
</script>

<style scoped>
.history-container {
  background: linear-gradient(to bottom, #f8f9fa, #e9ecef);
  min-height: calc(100vh - 64px);
  position: relative;
  overflow: hidden;
}

.history-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('https://cdn.pixabay.com/photo/2018/03/24/09/15/particle-3256114_1280.jpg') no-repeat center center;
  background-size: cover;
  opacity: 0.05;
  z-index: 0;
}

.timeline-title {
  background: linear-gradient(120deg, #2c3e50, #4a6fa5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  position: relative;
  text-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
}

.timeline-wrapper {
  position: relative;
  margin: 40px 0;
  z-index: 1;
}

.custom-timeline {
  --primary-color: #1890ff;
  --dot-size: 52px;
}

/* 隐藏原始时间轴线并重新创建 */
:deep(.ant-timeline-item-tail) {
  display: none;
}

.timeline-item {
  position: relative;
  margin-bottom: 48px;
}

:deep(.ant-timeline-item-head) {
  margin-left: 0;
  width: var(--dot-size);
  height: var(--dot-size);
  padding: 0;
  background: transparent;
  border: none;
  left: 0;
}

/* 自定义节点样式 */
.custom-dot {
  width: var(--dot-size);
  height: var(--dot-size);
  border-radius: 50%;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(24, 144, 255, 0.6);
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 5;
  position: relative;
  overflow: visible;
}

/* 3D效果悬浮 */
.custom-dot:hover {
  transform: scale(1.15) translateY(-5px) rotate(5deg);
  box-shadow: 0 15px 30px rgba(24, 144, 255, 0.7);
}

/* 连接线样式 - 新实现 */
.timeline-line {
  position: absolute;
  bottom: -250px;
  left: 50%;
  transform: translateX(-50%);
  width: 3px;
  background: linear-gradient(180deg, #1890ff, rgba(24, 144, 255, 0.3));
  z-index: 1;
  height: 250px;
}

.lg\:timeline-line {
  height: 250px;
  bottom: -250px;
}

.md\:timeline-line {
  height: 200px;
  bottom: -200px;
}

.sm\:timeline-line {
  height: 150px;
  bottom: -150px;
}

/* 根据位置调整竖线对齐 */
:deep(.ant-timeline-item:not(:last-child)) .timeline-line {
  display: block;
}

/* 最后一个时间点不显示线 */
:deep(.ant-timeline-item:last-child) .timeline-line {
  display: none;
}

.year {
  color: white;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  position: absolute;
  bottom: -26px;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(0, 0, 0, 0.6);
  padding: 2px 8px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  z-index: 6;
}

/* 年份头像 */
.year-avatar {
  background: linear-gradient(135deg, #1890ff, #096dd9);
  color: white;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.year-avatar .anticon) {
  font-size: 1.8rem !important;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  margin: 0;
}

:deep(.ant-avatar-string) {
  position: relative !important;
  top: 0 !important;
  left: 0 !important;
  transform: none !important;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

/* 恢复内容项样式 */
:deep(.ant-timeline-item-content) {
  /* 增加左右间距，避免与年份重叠 */
  margin-left: 28px;
  min-height: 80px;
  padding-right: 12px;
}

:deep(.ant-timeline-item-right .ant-timeline-item-content) {
  margin-right: 28px;
  margin-left: 0;
  padding-left: 12px;
}

.timeline-content {
  padding: 24px;
  border-radius: 12px;
  background-color: white;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  width: 100%;
  max-width: 500px;
  border: 1px solid rgba(24, 144, 255, 0.1);
  overflow: hidden;
  position: relative;
}

/* 徽章标签 */
.timeline-badge {
  position: absolute;
  top: 0;
  right: 0;
  padding: 4px 12px;
  border-bottom-left-radius: 8px;
  color: white;
  font-weight: bold;
  font-size: 0.8rem;
  opacity: 0.9;
}

:deep(.ant-timeline-item-left) .timeline-content {
  margin-left: auto;
  margin-right: 0;
}

:deep(.ant-timeline-item-right) .timeline-content {
  margin-left: 0;
  margin-right: auto;
}

.timeline-content:hover {
  transform: translateY(-8px) !important;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.18);
  border-color: rgba(24, 144, 255, 0.3);
}

.timeline-details {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
}

/* 移动端时间轴样式 */
.mobile-timeline {
  padding-left: 20px;
}

.mobile-timeline .timeline-line {
  height: 150px;
  bottom: -150px;
}

.mobile-timeline :deep(.ant-timeline-item-head) {
  left: 0;
}

.mobile-timeline :deep(.ant-timeline-item-content) {
  margin-left: calc(var(--dot-size) + 20px);
  padding-bottom: 30px;
  text-align: left;
  width: calc(100% - var(--dot-size) - 20px);
}

.mobile-timeline .timeline-content {
  max-width: 100%;
  margin-left: 0;
}

.timeline-paragraph {
  position: relative;
  padding-left: 2px;
  line-height: 1.6;
  display: block;
  color: #555;
  transition: all 0.3s ease;
}

.timeline-paragraph:hover {
  color: #1890ff;
  transform: translateX(3px);
}
</style>