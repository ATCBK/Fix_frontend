# 网络服务页面维护方法

## 1. 页面概述

网络服务（NetworkServices）页面展示了云梦智联已部署上线的各种网络服务，用户可以通过页面直接访问这些服务。页面包含服务卡片列表和分页功能，每个服务卡片展示服务标题、描述、图标以及访问链接。

## 2. 文件结构

网络服务页面相关文件位于以下位置：

- `frontend/src/views/services/NetworkServices.vue`：网络服务页面组件
- `frontend/src/json/service/networkService.json`：网络服务数据配置文件
- `frontend/src/views/services/serviceData.ts`：数据处理逻辑文件
- `frontend/src/views/services/types.ts`：类型定义文件
- `frontend/src/views/services/Services.vue`：服务概览页面，包含到网络服务页面的入口
- `frontend/src/assets/images/services/`：存放服务图标的目录

## 3. 数据模型

网络服务的数据模型定义在 `types.ts` 文件中：

```typescript
export type ServiceId = 
    | 'chatxue'
    | 'snapay'
    | 'cloudapi'
    | 'datastore'
    | 'aiflow'
    | 'securecloud'
    | 'analytics'
    | 'iotconnect';

export interface NetworkService {
    id: ServiceId;
    title: string;
    description: string;
    icon: string;
    url: string;
    enable?: boolean; // 控制服务是否可用
    priority?: number; // 控制服务显示顺序
    category?: string; // 服务分类
    launchDate?: string; // 服务上线日期
    tags?: string[]; // 服务标签
    details?: string; // 服务详情HTML
}

export type ServicesState = {
    activeService: ServiceId | null;
}
```

## 4. 添加新的网络服务

要添加新的网络服务，需要执行以下步骤：

### 4.1 更新类型定义

在 `types.ts` 文件中，向 `ServiceId` 类型定义中添加新服务的ID：

```typescript
export type ServiceId = 
    | 'chatxue'
    | 'snapay'
    | 'cloudapi'
    // 在这里添加新的服务ID
    | 'newservice';
```

### 4.2 添加服务数据

在 `frontend/src/json/service/networkService.json` 文件中，向JSON数组添加新服务的数据：

```json
[
    // 现有服务...
    {
        "id": "newservice", // 与ServiceId中定义的一致
        "title": "新服务名称",
        "description": "服务描述信息",
        "icon": "https://example.com/icon.png", // 远程图标URL
        "url": "https://example.com/service", // 服务访问链接
        "enable": true, // 控制服务是否可用，true表示可用，false表示不可用
        "priority": 1, // 显示优先级，值越小优先级越高，默认为0
        "category": "数据服务", // 服务分类
        "launchDate": "2025-07-15", // 上线日期
        "tags": ["AI", "数据", "云服务"], // 服务标签
        "details": "<p>服务详细描述HTML</p><ul><li>特点1</li><li>特点2</li></ul>" // 服务详情
    }
]
```

### 4.3 使用本地图标

如果需要使用本地图标而非远程URL，请按以下步骤操作：

1. 将图标文件放入 `frontend/src/assets/images/services/` 目录
2. 在JSON配置中使用 `iconPath` 字段而非 `icon` 字段：

```json
{
    "id": "newservice",
    "title": "新服务名称",
    "description": "服务描述信息",
    "iconPath": "/images/services/your_icon_filename.png", // 本地图标路径
    "url": "https://example.com/service",
    "enable": true // 控制服务是否可用
}
```

`serviceData.ts` 文件会自动处理本地图标路径，使用 `require` 函数导入实际资源。

### 4.4 图标最佳实践

为确保服务图标显示效果最佳，请遵循以下建议：

1. **图标尺寸**：使用 64x64 或 128x128 像素的正方形图标
2. **文件格式**：
   - 首选 PNG 格式（支持透明背景）
   - SVG 格式也可接受（确保代码简洁）
   - 避免使用 JPG 格式图标
3. **命名规范**：
   - 使用服务ID作为文件名前缀
   - 使用小写字母和下划线
   - 示例：`chatxue_icon.png`, `cloudapi_logo.png`
4. **设计风格**：
   - 保持简洁明了的设计
   - 使用与服务功能相关的视觉元素
   - 与整体品牌风格保持一致
   - 在浅色和深色背景下都能保持清晰可辨

## 5. 修改现有服务

要修改现有服务的信息，只需在 `networkService.json` 文件中更新相应服务对象的属性：

```json
{
    "id": "chatxue",
    "title": "更新后的标题", // 修改标题
    "description": "更新后的描述", // 修改描述
    "icon": "https://updated-url.com/icon.png", // 修改远程图标URL
    "url": "https://updated-url.com", // 修改服务链接
    "enable": true, // 修改服务可用性
    "priority": 2, // 更新显示顺序
    "category": "AI服务" // 更新分类
}
```

如需将远程图标切换为本地图标（或反之），需要更改字段名称：

```json
// 从远程图标切换到本地图标
{
    "id": "chatxue",
    // 移除 "icon" 字段
    // "icon": "https://example.com/icon.png",
    // 添加 "iconPath" 字段
    "iconPath": "/images/services/local_icon.png",
    "enable": true // 服务可用性
}

// 从本地图标切换到远程图标
{
    "id": "chatxue",
    // 移除 "iconPath" 字段
    // "iconPath": "/images/services/local_icon.png",
    // 添加 "icon" 字段
    "icon": "https://example.com/icon.png",
    "enable": true // 服务可用性
}
```

## 6. 删除服务

要删除某个服务，需要执行以下步骤：

1. 在 `networkService.json` 文件中，从JSON数组中删除对应服务的数据对象
2. 如果确定不再需要该服务ID，可以从 `types.ts` 文件的 `ServiceId` 类型定义中移除对应ID
3. 如果使用了本地图标，可以从 `frontend/src/assets/images/services/` 目录中删除对应图标文件

## 7. 数据处理流程

网络服务数据的处理流程如下：

1. 数据源: `frontend/src/json/service/networkService.json` 存储原始服务数据
2. 处理层: `frontend/src/views/services/serviceData.ts` 负责:
   - 导入JSON数据
   - 处理图标路径，将本地路径转换为实际资源
   - 对服务列表进行排序（根据priority字段）
   - 将数据转换为NetworkService类型
   - 导出处理后的服务列表
3. 视图层: `frontend/src/views/services/NetworkServices.vue` 使用处理后的服务数据渲染界面

处理图标路径的代码示例:
```typescript
// 处理图标路径
if (service.iconPath && service.iconPath.startsWith('/images/')) {
  try {
    processedService.icon = require(`@/assets${service.iconPath}`);
  } catch (error) {
    console.warn(`Failed to load icon for service ${service.id}:`, error);
    // 加载失败时使用默认图标
    processedService.icon = require('@/assets/images/services/default_service_icon.png');
  }
  // 移除不需要的iconPath字段
  delete processedService.iconPath;
} else if (!service.icon) {
  // 如果既没有iconPath也没有icon，使用默认图标
  processedService.icon = require('@/assets/images/services/default_service_icon.png');
}

// 服务优先级排序处理
export const sortedNetworkServices = [...processedNetworkServices].sort((a, b) => {
  // 根据priority排序，默认为0
  const priorityA = a.priority || 0;
  const priorityB = b.priority || 0;
  return priorityA - priorityB;
});
```

## 8. 分页功能

网络服务页面实现了分页功能，默认每页显示6个服务。相关配置位于 `NetworkServices.vue` 文件中：

```typescript
// 分页相关状态
const currentPage = ref(1);
const pageSize = ref(6); // 每页显示6个服务

// 计算当前页的服务列表
const currentPageServices = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return originalNetworkServices.slice(start, end);
});
```

如需修改每页显示的服务数量，只需调整 `pageSize` 的值。可以根据屏幕大小动态调整页面大小：

```typescript
// 响应式分页大小
const pageSize = computed(() => {
  if (window.innerWidth < 640) { // 移动端
    return 4;
  } else if (window.innerWidth < 1024) { // 平板
    return 6;
  } else { // 桌面端
    return 8;
  }
});
```

## 9. 页面样式定制

网络服务页面的样式定义在 `NetworkServices.vue` 文件的 `<style>` 部分：

```css
.network-services-page {
  background-color: #f9fafc;
  min-height: calc(100vh - 64px - 200px);
}

.service-card {
  border: 1px solid rgba(0, 0, 0, 0.05);
  height: 100%;
}

.service-icon {
  transition: all 0.3s ease;
}

.service-card:hover .service-icon {
  transform: scale(1.1);
}

.pagination-container {
  margin-top: 3rem;
}

/* 禁用按钮样式 */
.btn-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 维护中标识样式 */
.maintenance-badge {
  animation: pulse 2s infinite;
  z-index: 10;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}
```

要修改页面样式，可以直接在此处进行调整。

### 9.1 服务卡片高级样式

可以通过添加类别特定样式来区分不同类别的服务卡片。在服务配置中添加`category`字段后，可以在Vue组件中添加相应的样式处理：

```html
<div class="service-card" :class="getCategoryClass(service.category)">
  <!-- 卡片内容 -->
</div>
```

```typescript
function getCategoryClass(category: string | undefined) {
  switch(category) {
    case '数据服务':
      return 'data-service-card';
    case 'AI服务':
      return 'ai-service-card';
    case '支付服务':
      return 'payment-service-card';
    case '安全服务':
      return 'security-service-card';
    default:
      return 'default-service-card';
  }
}
```

然后添加相应的CSS样式：

```css
.data-service-card {
  border-left: 3px solid #1677ff;
}

.ai-service-card {
  border-left: 3px solid #52c41a;
}

.payment-service-card {
  border-left: 3px solid #fa8c16;
}

.security-service-card {
  border-left: 3px solid #722ed1;
}
```

### 9.2 自定义服务标签

可以为服务添加标签，使页面更加生动和信息丰富：

```html
<div class="service-tags">
  <span v-for="tag in service.tags" :key="tag" class="service-tag">
    {{ tag }}
  </span>
</div>
```

```css
.service-tag {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  margin-right: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  border-radius: 1rem;
  background-color: rgba(22, 119, 255, 0.1);
  color: #1677ff;
}
```

## 10. 页面导航与交互

### 回到顶部按钮

页面集成了全局回到顶部按钮组件(`BackToTop.vue`)，该按钮在页面滚动时会自动显示在左下角：

- 默认位置：固定在屏幕左下角（距底部和左侧各8px）
- 显示逻辑：在非认证页面下默认显示
- 交互效果：悬停时轻微上浮，点击时平滑滚动到页面顶部
- 样式适配：当按钮位于页脚上方时，会自动切换为主题色背景

按钮的具体实现请参考 `frontend/src/components/common/BackToTop.vue` 文件。

### 10.1 增强卡片交互

可以添加服务卡片的交互功能，如点击查看详情：

```html
<div class="service-card" @click="showServiceDetails(service)">
  <!-- 卡片内容 -->
</div>
```

```typescript
function showServiceDetails(service: NetworkService) {
  if (service.details) {
    // 显示服务详情对话框
    detailsVisible.value = true;
    currentService.value = service;
  } else {
    // 如果没有详情，直接跳转到服务URL
    if (service.enable) {
      window.open(service.url, '_blank');
    }
  }
}
```

然后创建一个服务详情对话框：

```html
<a-modal v-model:visible="detailsVisible" :title="currentService?.title">
  <div v-if="currentService" class="service-details">
    <div class="service-icon-large mb-4">
      <img :src="currentService.icon" alt="服务图标" />
    </div>
    <div v-html="currentService.details"></div>
    
    <div class="mt-4">
      <a-button 
        type="primary" 
        :disabled="!currentService.enable" 
        @click="openServiceUrl">
        立即使用
      </a-button>
    </div>
  </div>
</a-modal>
```

## 11. 服务可用性控制

网络服务页面通过 `enable` 字段控制服务是否可用。在 `networkService.json` 中，每个服务对象都可以包含一个 `enable` 字段：

```json
{
    "id": "serviceid",
    "title": "服务名称",
    "description": "服务描述",
    "icon": "图标URL",
    "url": "服务URL",
    "enable": true  // 或 false
}
```

当服务的 `enable` 字段设置为 `false` 时，将产生以下效果：

1. "立即使用"按钮将被禁用，显示为灰色不可点击状态
2. 服务卡片右上角会显示一个黄色的"维护中"标识，带有呼吸动画效果

这个功能适用于以下场景：
- 服务处于维护状态，暂时不可用
- 服务正在开发中，尚未上线
- 服务需要特定权限才能访问
- 服务已计划但尚未实现

### 11.1 高级状态控制

可以扩展服务状态控制，增加更多状态类型：

```typescript
export type ServiceStatus = 'active' | 'maintenance' | 'coming_soon' | 'deprecated' | 'beta';

export interface NetworkService {
    // 其他字段...
    status?: ServiceStatus;
    statusMessage?: string; // 状态说明信息
}
```

在JSON配置中：

```json
{
    "id": "newservice",
    "title": "新服务",
    "description": "新服务描述",
    "icon": "图标URL",
    "url": "服务URL",
    "status": "coming_soon",
    "statusMessage": "预计2025年8月上线"
}
```

然后在UI中显示不同的状态标识：

```html
<!-- 服务状态标识 -->
<div v-if="service.status !== 'active'" 
     :class="getStatusBadgeClass(service.status)"
     class="status-badge absolute top-3 right-3 text-white text-xs font-bold px-2 py-1 rounded-md">
  {{ getStatusText(service.status) }}
  <div v-if="service.statusMessage" class="status-message">
    {{ service.statusMessage }}
  </div>
</div>
```

```typescript
function getStatusBadgeClass(status?: ServiceStatus) {
  switch(status) {
    case 'maintenance': return 'bg-yellow-500';
    case 'coming_soon': return 'bg-blue-500';
    case 'deprecated': return 'bg-red-500';
    case 'beta': return 'bg-purple-500';
    default: return '';
  }
}

function getStatusText(status?: ServiceStatus) {
  switch(status) {
    case 'maintenance': return '维护中';
    case 'coming_soon': return '即将上线';
    case 'deprecated': return '即将停用';
    case 'beta': return '测试版';
    default: return '';
  }
}
```

## 12. AI客服集成

网络服务页面已集成全局AI客服功能，用户可在浏览服务时获取即时智能支持：

- 客服图标位于页面右下角，使用云梦智联客服图标
- 用户可随时点击图标开启客服会话
- AI客服可回答关于网络服务的问题，例如：
  - 服务功能介绍
  - 服务使用方法
  - 服务价格信息
  - 服务技术规格
  - 服务维护状态

客服系统由 `src/utils/coze.ts` 模块自动初始化，无需在页面中添加额外代码。客服系统在开发环境下也支持使用模拟数据进行测试，通过 `mockConfig.ts` 中的 auth 模块配置控制。

### 12.1 AI客服服务引导

可以在服务卡片中添加"咨询客服"按钮，帮助用户直接向AI客服咨询特定服务：

```html
<a-button type="link" @click.stop="askServiceInfo(service)">咨询详情</a-button>
```

```typescript
import { initCozeSdk } from '@/utils/coze';

function askServiceInfo(service: NetworkService) {
  // 初始化客服并设置初始问题
  initCozeSdk().then(() => {
    // 假设coze对象在window全局环境中可用
    if (window.coze && window.coze.openChatWindow) {
      window.coze.openChatWindow();
      // 可以通过向会话添加上下文来引导客服回答
      window.coze.addMessage(`我想了解${service.title}服务的更多信息`);
    }
  });
}
```

## 13. 错误处理

为确保页面在数据缺失或错误情况下仍能正常工作，系统实现了以下错误处理机制：

1. **JSON数据加载错误**：
   - 如果networkService.json文件不存在或格式错误，系统会使用内置的默认服务数据
   - 控制台会输出警告信息，但不会阻止页面渲染
   - 默认数据包含基本服务信息，确保页面可正常显示

2. **图标加载失败**：
   - 当服务图标路径无效或图标加载失败时，会显示默认图标
   - 错误会被捕获并记录到控制台，不会导致页面崩溃
   - 默认图标设计简洁明了，确保与页面风格一致

3. **URL打开错误**：
   - 服务URL在新标签页打开，不会影响当前页面
   - 无效的URL会在浏览器中显示错误，而不是在应用内
   - 在打开URL前进行有效性验证，避免导航到无效地址

4. **分页边界检查**：
   - 页码范围受控于实际数据量
   - 当服务列表为空时，不会显示分页控件
   - 自动处理越界页码，确保用户总能看到有效内容

5. **数据验证**：
   - 对加载的JSON数据进行格式和字段验证
   - 验证服务ID是否有效并在类型定义中存在
   - 处理必要字段缺失的情况，提供合理默认值

错误处理代码示例:
```typescript
// 加载服务数据
let serviceData = [];
try {
  serviceData = require('@/json/service/networkService.json');
  
  // 验证服务数据格式
  if (!Array.isArray(serviceData)) {
    console.error('服务数据格式错误，应为数组格式');
    serviceData = DEFAULT_SERVICES;
  }
  
  // 验证服务对象必要字段
  serviceData = serviceData.filter(service => {
    if (!service.id || !service.title || !service.url) {
      console.warn(`服务数据缺少必要字段 (id, title, url)，已忽略此项`, service);
      return false;
    }
    return true;
  });
  
} catch (error) {
  console.warn('无法加载网络服务数据，使用默认数据:', error);
  serviceData = DEFAULT_SERVICES;
}

// 图标加载错误处理
try {
  processedService.icon = require(`@/assets${service.iconPath}`);
} catch (error) {
  console.warn(`无法加载服务图标 ${service.id}:`, error);
  processedService.icon = require('@/assets/images/services/default_service_icon.png');
}

// URL有效性验证
function openServiceUrl(url: string) {
  if (!url) {
    console.warn('服务URL未定义，无法打开');
    return;
  }
  
  try {
    // 检查URL格式
    new URL(url);
    window.open(url, '_blank');
  } catch (error) {
    console.error(`服务URL无效: ${url}`, error);
    // 显示错误通知
    message.error('服务链接无效，请联系管理员');
  }
}
```

## 14. 服务分类与过滤

可以实现基于分类的服务过滤功能，提高用户查找特定服务的便捷性：

```html
<div class="category-filters mb-6">
  <a-radio-group v-model:value="currentCategory" button-style="solid">
    <a-radio-button value="">全部服务</a-radio-button>
    <a-radio-button v-for="category in categories" :key="category" :value="category">
      {{ category }}
    </a-radio-button>
  </a-radio-group>
</div>
```

```typescript
// 获取所有服务分类
const categories = computed(() => {
  const categorySet = new Set<string>();
  originalNetworkServices.forEach(service => {
    if (service.category) {
      categorySet.add(service.category);
    }
  });
  return Array.from(categorySet);
});

// 当前选择的分类
const currentCategory = ref('');

// 按分类筛选服务
const filteredServices = computed(() => {
  if (!currentCategory.value) {
    return originalNetworkServices;
  }
  return originalNetworkServices.filter(service => 
    service.category === currentCategory.value
  );
});

// 计算当前页的服务列表
const currentPageServices = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredServices.value.slice(start, end);
});
```

## 15. 性能优化

为确保网络服务页面的良好性能，可以实施以下优化措施：

### 15.1 延迟加载图片

对于可能不在视口中的服务图标，可以使用懒加载技术：

```html
<img 
  v-lazy="service.icon" 
  :alt="service.title"
  class="service-icon" 
/>
```

安装并配置`vue-lazyload`插件：

```typescript
import VueLazyload from 'vue-lazyload';

createApp(App)
  .use(VueLazyload, {
    preLoad: 1.3,
    error: require('@/assets/images/services/icon_error.png'),
    loading: require('@/assets/images/services/icon_loading.png'),
    attempt: 2
  })
  .mount('#app');
```

### 15.2 虚拟滚动

当服务数量很多时，可以考虑使用虚拟滚动代替分页：

```html
<virtual-list
  style="height: 500px; overflow-y: auto;"
  :data-key="'id'"
  :data-sources="networkServices"
  :data-component="ServiceCard"
/>
```

### 15.3 服务数据缓存

可以在localStorage中缓存处理后的服务数据，减少重复处理：

```typescript
// 尝试从缓存获取处理后的服务数据
let processedServices = null;
const cachedServices = localStorage.getItem('network_services_cache');
const cacheTimestamp = localStorage.getItem('network_services_cache_time');

// 检查缓存是否存在且未过期（24小时有效）
if (cachedServices && cacheTimestamp) {
  const now = Date.now();
  const cacheTime = parseInt(cacheTimestamp);
  if (now - cacheTime < 24 * 60 * 60 * 1000) {
    try {
      processedServices = JSON.parse(cachedServices);
    } catch (error) {
      console.warn('缓存数据解析失败:', error);
    }
  }
}

// 如果没有有效缓存，处理服务数据
if (!processedServices) {
  processedServices = processServiceData(serviceData);
  
  // 更新缓存
  try {
    localStorage.setItem('network_services_cache', JSON.stringify(processedServices));
    localStorage.setItem('network_services_cache_time', Date.now().toString());
  } catch (error) {
    console.warn('无法缓存服务数据:', error);
  }
}
```

## 16. 注意事项

1. 添加新服务时，确保服务ID在 `ServiceId` 类型中定义，否则会出现TypeScript类型错误
2. 图标URL应指向可公开访问的有效图像资源
3. 本地图标路径应使用 `/images/services/` 开头，且对应的图标文件必须存在于 `frontend/src/assets/images/services/` 目录中
4. 服务链接应指向实际可访问的服务地址
5. 为保持页面风格一致，建议服务描述长度保持在20-50个字符之间
6. 修改 `networkService.json` 文件后，应检查所有服务ID是否与 `types.ts` 中的定义保持一致
7. 使用本地图标时，请确保图标分辨率适合显示（建议使用正方形图标，尺寸为64x64像素或128x128像素）
8. 对于禁用状态的服务（`enable: false`），应在描述中说明服务当前状态或预计可用时间
9. 对于需要特殊权限访问的服务，可在描述中说明权限要求
10. JSON文件不支持注释，不要在JSON文件中添加注释行
11. 确保所有URL格式正确，建议使用HTTPS而非HTTP
12. 服务标签和分类应保持一致性，避免同一概念使用不同表述

## 17. 维护最佳实践

### 17.1 内容维护

1. **服务描述编写规范**：
   - 保持简洁明了，推荐20-50字符
   - 强调服务核心价值和差异点
   - 使用主动语态和肯定句式
   - 避免过多技术术语

2. **URL管理策略**：
   - 使用稳定的永久链接
   - 避免使用临时或测试环境URL
   - 预先验证URL可访问性
   - 对内部服务使用相对路径

3. **图标设计指南**：
   - 使用简洁明了的视觉元素
   - 保持风格统一性（线条粗细、颜色方案）
   - 确保在小尺寸下仍清晰可辨
   - 使用PNG格式以支持透明背景

### 17.2 技术维护

1. **数据验证流程**：
   - 修改JSON后使用验证工具检查格式
   - 测试添加、修改和删除服务的效果
   - 验证数据显示在不同设备上的表现

2. **备份策略**：
   - 重大更新前备份现有JSON文件
   - 记录修改内容和日期
   - 保留至少三个版本的历史备份

3. **JSON修改安全措施**：
   - 使用专门的JSON编辑器避免格式错误
   - 一次只修改一个服务数据
   - 修改后立即测试效果
   - 小批量增量修改，避免大规模同时更改

### 17.3 错误监控

1. **客户端错误处理**：
   - 实现全局错误捕获机制
   - 记录服务加载和图标加载失败
   - 提供用户友好的错误提示

2. **问题报告流程**：
   - 设立服务问题反馈渠道
   - 定期检查服务可用性
   - 为服务维护设置预警机制

## 18. 可能的功能扩展

网络服务页面可以考虑以下功能扩展：

1. **服务搜索功能**：添加搜索框，支持按服务名称、描述或标签搜索
2. **高级过滤器**：实现多维度过滤（分类、状态、上线时间等）
3. **服务详情页**：为每个服务创建独立详情页，展示更多信息
4. **使用统计**：集成访问统计，展示热门服务
5. **用户评价**：添加用户评分和评论功能
6. **服务对比**：允许用户选择多个服务进行功能对比
7. **服务试用**：为特定服务提供在线演示或试用入口
8. **多语言支持**：添加多语言界面支持
9. **服务订阅通知**：允许用户订阅服务更新和状态变化通知
