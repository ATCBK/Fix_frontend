# 云梦智联官网前端项目文档

## 项目概述

云梦智联官网前端项目是基于Vue 3 + TypeScript开发的现代化企业官网，采用组合式API开发模式，结合Ant Design Vue组件库与TailwindCSS原子化CSS框架，实现了响应式布局设计，提供了良好的用户体验。

### 技术栈

- **核心框架**：Vue 3.4 (Composition API)
- **类型系统**：TypeScript 5.x
- **UI组件库**：Ant Design Vue 4.x
- **样式方案**：TailwindCSS 3.x
- **路由管理**：Vue Router 4.x
- **状态管理**：Pinia 3.x
- **构建工具**：Vue CLI/Vite
- **AI客服**：Coze SDK

## 项目结构

```
frontend/
  ├── docs/           # 项目文档
  │   ├── API接口文档.md  # 后端API接口文档
  │   ├── README.md       # 项目说明
  │   ├── networkService页面维护方法.md # 网络服务页面维护文档
  │   ├── products页面维护方法.md # 产品页面维护文档
  │   ├── customService页面维护方法.md # 企业外包服务页面维护文档
  │   ├── project_documentation.md # 项目总体文档
  │   └── version_documentation.md # 版本文档
  ├── src/
  │   ├── api/            # API接口封装
  │   │   ├── types/      # API接口类型定义
  │   │   ├── auth.ts     # 认证相关API
  │   │   ├── user.ts     # 用户相关API
  │   │   ├── admin.ts    # 管理员相关API
  │   │   ├── request.ts  # 请求工具封装
  │   │   └── index.ts    # API统一导出
  │   ├── json/           # JSON数据文件
  │   │   ├── product/    # 产品相关数据
  │   │   │   └── product.json # 产品配置数据
  │   │   └── service/    # 服务相关数据
  │   │       ├── networkService.json # 网络服务配置数据
  │   │       ├── customService.json # 企业外包服务配置数据
  │   │       └── case.json # 成功案例配置数据
  │   ├── mock/           # 模拟数据
  │   │   ├── adminMock.ts # 管理员相关模拟数据
  │   │   ├── authMock.ts  # 认证相关模拟数据
  │   │   ├── userMock.ts  # 用户相关模拟数据
  │   │   ├── mockConfig.ts # 模拟数据配置
  │   │   └── index.ts     # 模拟数据统一导出
  │   ├── services/       # 业务服务层
  │   │   ├── adminService.ts # 管理员相关服务
  │   │   ├── authService.ts  # 认证相关服务
  │   │   ├── userService.ts  # 用户相关服务
  │   │   └── index.ts     # 服务统一导出
  │   ├── utils/          # 工具函数
  │   │   ├── sessionManager.ts # 会话管理工具
  │   │   └── coze.ts     # Coze AI客服工具
  │   ├── assets/         # 静态资源
  │   │   └── images/     # 图片资源
  │   │       ├── home/   # 首页图片
  │   │       ├── products/ # 产品图片
  │   │       ├── services/ # 服务图片
  │   │       └── team/   # 团队图片
  │   ├── components/     # 公共组件
  │   │   └── common/     # 通用组件
  │   │       ├── BackToTop.vue # 返回顶部组件
  │   │       ├── Footer.vue    # 页脚组件
  │   │       └── Header.vue    # 页头导航组件
  │   ├── router/         # 路由配置
  │   ├── store/          # Pinia状态管理
  │   │   └── userStore.ts # 用户状态store
  │   ├── styles/         # 全局样式
  │   │   └── global.css   # 全局CSS
  │   ├── types/          # TypeScript类型定义
  │   ├── views/          # 页面组件
  │   │   ├── admin/      # 管理员页面
  │   │   │   ├── components/ # 管理员页面组件
  │   │   │   │   └── UserForm.vue # 用户表单组件
  │   │   │   └── UserManagement.vue # 用户管理页面
  │   │   ├── auth/       # 认证相关页面
  │   │   │   ├── AuthLayout.vue  # 认证页面布局
  │   │   │   ├── Login.vue       # 登录页面
  │   │   │   ├── Register.vue    # 注册页面
  │   │   │   └── ForgotPassword.vue # 找回密码页面
  │   │   ├── cases/      # 解决方案案例页面
  │   │   │   ├── Cases.vue    # 案例展示页面（8个企业级解决方案，4个分类）
  │   │   │   ├── casesData.ts # 案例数据定义（含图片安全加载）
  │   │   │   └── types.ts     # 案例相关类型定义
  │   │   ├── history/    # 历史页面
  │   │   ├── home/       # 首页
  │   │   ├── products/   # 产品页面
  │   │   │   ├── Products.vue # 产品页面组件
  │   │   │   ├── productsData.ts # 产品数据处理
  │   │   │   └── types.ts # 产品类型定义
  │   │   ├── profile/    # 个人中心
  │   │   │   └── Profile.vue # 个人资料页面
  │   │   ├── services/   # 服务页面
  │   │   │   ├── Services.vue # 服务主页
  │   │   │   ├── NetworkServices.vue # 网络服务页面
  │   │   │   ├── CustomServices.vue # 企业外包服务页面
  │   │   │   ├── serviceData.ts # 服务数据处理
  │   │   │   └── types.ts # 服务类型定义
  │   │   ├── team/       # 团队页面
  │   │   ├── Layout.vue  # 主布局组件
  │   │   └── NotFound.vue # 404页面
  │   ├── App.vue         # 应用入口组件
  │   ├── index.css       # 入口样式
  │   └── main.ts         # 应用入口文件
  ├── index.html          # HTML模板
  ├── package.json        # 依赖配置
  ├── tsconfig.json       # TypeScript配置
  ├── vue.config.js       # Vue配置
  ├── postcss.config.js   # PostCSS配置
  └── tailwind.config.js  # TailwindCSS配置
```

## 核心功能模块

### 1. 用户认证模块

实现了完整的用户认证流程，包括：
- **用户登录**：支持手机号+密码登录
- **用户注册**：手机号验证码注册流程
- **密码找回**：基于手机号验证码的密码重置功能

#### 认证流程

1. **登录流程**：
   - 用户输入手机号和密码
   - 表单验证通过后提交登录请求
   - 登录成功后获取JWT令牌并存储
   - 解析令牌获取用户信息并保存状态
   - 重定向到首页或指定页面

2. **注册流程**：
   - 用户填写注册信息（用户名、手机号）
   - 发送验证码到手机
   - 完成验证码验证
   - 创建账户并重定向到登录页

3. **密码重置流程**：
   - 用户输入手机号
   - 接收并验证验证码
   - 输入新密码
   - 完成密码重置

### 2. 架构设计

项目采用了三层架构设计，确保代码的可维护性和可测试性：

#### API层
- **请求工具**：基于axios封装，支持请求/响应拦截
- **接口分类**：按功能模块划分（认证、用户、管理）
- **类型定义**：完整的TypeScript接口类型定义
- **统一错误处理**：集中处理API错误和异常情况

#### 服务层
- **业务逻辑封装**：将API调用和业务逻辑解耦
- **模块划分**：按功能模块划分服务（authService、userService、adminService）
- **统一接口**：提供一致的服务接口，隐藏实现细节
- **模拟数据集成**：支持在开发环境使用模拟数据

#### 视图层
- **组件化设计**：将页面拆分为可复用的组件
- **响应式布局**：适配不同设备尺寸
- **状态管理**：通过Pinia进行集中状态管理

### 3. 模拟数据系统

为了支持前端独立开发，项目实现了完整的模拟数据系统：

- **配置化控制**：通过mockConfig.ts控制是否启用模拟数据，支持按模块灵活开启或关闭mock功能
- **模块化设计**：按功能模块划分模拟数据（auth、user、admin）
- **真实数据模拟**：模拟真实API的响应结构和行为
- **动态数据**：支持数据的增删改查操作
- **基于Token的用户识别**：从Token中提取用户ID进行权限验证
- **开发环境自动启用**：在开发环境下默认启用模拟数据功能

模拟数据系统通过mockConfig.ts提供了灵活的配置选项：
```typescript
// 是否启用mock
export const ENABLE_MOCK = process.env.NODE_ENV === 'development';

// 按模块配置mock开关
export const MODULE_MOCK_CONFIG = {
    admin: true,
    auth: true,
    user: true
};

// 判断某个模块是否启用mock
export function isMockEnabled(module: keyof typeof MODULE_MOCK_CONFIG): boolean {
    return ENABLE_MOCK && MODULE_MOCK_CONFIG[module];
}
```

### 4. 用户管理模块

管理员可以对系统用户进行全面管理：

- **用户列表**：分页显示系统用户
- **搜索筛选**：支持多条件搜索（用户名、手机号、角色、状态）
- **用户创建**：添加新用户
- **用户编辑**：修改用户信息
- **用户删除**：删除用户账号
- **权限控制**：仅管理员可访问

### 5. 个人中心模块

用户可以管理个人信息和账号安全：

- **个人资料**：查看和修改个人信息
- **头像管理**：上传和更新个人头像
- **密码修改**：更改账号密码
- **安全设置**：账号安全相关设置

### 6. 首页展示模块

展示企业核心产品、服务和价值主张：

- **轮播图**：展示企业亮点和最新动态
- **产品概览**：简要介绍核心产品
- **服务亮点**：企业服务特色展示
- **成功案例**：与详情页案例联动的成功案例展示
- **企业愿景**：企业文化与发展愿景

### 7. 产品介绍模块

详细展示企业产品特点、优势及使用场景：

- **产品卡片**：交互式产品信息展示
- **功能列表**：产品核心功能说明
- **价值点**：产品价值说明
- **体验入口**：产品试用链接
- **数据驱动**：基于JSON配置的动态产品信息

### 8. AI客服集成模块

集成了Coze AI智能客服系统，为用户提供即时的智能交互服务：

- **文件位置**：`src/utils/coze.ts`
- **功能特性**：
  - 自动初始化 Coze AI 客服窗口
  - 基于OAuth 2.0的安全授权机制
  - JWT与OAuth Access Token双层认证
  - 会话持久化，确保用户体验连贯
  - 自动Token刷新机制，避免认证过期
  - 支持完整的配置选项，如Bot ID和窗口标题定制
  - 自定义客服窗口UI，包括图标、标题和页脚文本
  - 开发环境下支持模拟数据测试

#### 工作流程

1. **OAuth认证流程**：
   - 获取用户会话标识（sessionName）
   - 通过后端API获取JWT令牌
   - 使用JWT令牌获取OAuth Access Token
   - 使用Access Token初始化AI客服窗口

2. **会话持久化**：
   - 通过sessionManager管理用户会话ID
   - 支持跨会话保持用户对话上下文
   - 保证客服体验的连贯性

3. **自动Token刷新**：
   - 监测Token过期状态
   - 自动执行刷新流程
   - 无感知维持用户会话

4. **UI配置**：
   - 自定义客服图标（使用云梦智联客服图标）
   - 设置聊天窗口标题为"云梦智联AI客服"
   - 添加"Powered by 云梦智联"页脚文本
   - 设置合适的UI层级（zIndex: 9999）

5. **错误处理**：
   - 网络异常自动重试机制
   - 认证失败优雅降级处理
   - 界面加载异常处理
   - 开发环境友好错误提示

#### 核心API

```typescript
/**
 * 初始化 Coze SDK
 * 获取 OAuth token 并初始化 Coze Web SDK
 * 
 * @param {Object} options 可选配置参数
 * @param {string} options.botId 机器人ID，默认使用配置中的BOT_ID
 * @param {string} options.title 聊天窗口标题，默认使用配置中的TITLE
 * @returns {Promise<boolean>} 初始化是否成功
 */
export const initCozeSdk = async (options?: { botId?: string; title?: string }): Promise<boolean>

/**
 * 获取Coze OAuth Access Token
 * 根据JWT Token获取OAuth Access Token
 * 
 * @returns {Promise<{accessToken: string; expiresIn: number} | null>} 返回访问令牌和过期时间，失败返回null
 */
export const getCozeOAuthAccessToken = async (): Promise<{ accessToken: string; expiresIn: number } | null>

/**
 * 刷新Coze OAuth Access Token
 * 当Token即将过期时自动刷新
 * 
 * @param {number} expirationBuffer Token过期前多少毫秒开始刷新 (默认: 60000ms)
 * @returns {Promise<boolean>} 刷新是否成功
 */
export const refreshCozeToken = async (expirationBuffer?: number): Promise<boolean>

/**
 * 获取用户会话标识
 * 生成或检索用户会话ID
 * 
 * @param {boolean} createIfNotExist 如不存在是否创建新ID
 * @returns {string} 会话标识
 */
export const getUserSessionId = (createIfNotExist?: boolean): string
```

### 9. 公共组件

项目包含多个可复用的公共组件，确保界面的一致性和代码的可维护性：

#### Header组件
- **文件位置**：`src/components/common/Header.vue`
- **功能特性**：
  - 响应式导航栏，自动适应不同屏幕尺寸
  - 移动端下的汉堡菜单和抽屉式导航
  - 根据用户登录状态动态显示不同菜单项
  - 支持导航高亮指示当前页面

#### Footer组件
- **文件位置**：`src/components/common/Footer.vue`
- **功能特性**：
  - 公司联系方式和版权信息展示
  - 社交媒体链接
  - 网站地图和快速导航
  - 响应式布局，适配不同屏幕尺寸

#### BackToTop组件
- **文件位置**：`src/components/common/BackToTop.vue`
- **功能特性**：
  - 固定定位在屏幕左下角，方便用户快速返回页面顶部
  - 智能检测与页脚位置关系，自动调整样式
  - 平滑滚动效果，提升用户体验
  - 响应式设计，在不同屏幕尺寸下保持一致的外观和行为
  - 在认证页面自动隐藏，避免干扰用户登录/注册操作
  - 支持悬停和点击动画效果

### 10. 数据驱动型页面

项目实现了多个数据驱动型页面，通过JSON配置文件管理页面内容：

- **产品页面**：`/json/product/product.json`
- **网络服务页面**：`/json/service/networkService.json`
- **企业外包服务页面**：`/json/service/customService.json`
- **成功案例页面**：`/json/service/case.json`

所有这些页面都采用同样的数据处理流程：
1. JSON文件存储原始数据
2. 数据处理层负责导入和处理数据（如图像路径解析）
3. 视图层组件渲染处理后的数据

这种设计使得内容更新无需修改代码，只需编辑JSON文件即可，大大提高了维护效率。

## 状态管理设计

项目使用Pinia状态管理库，主要包括：

- **用户状态管理**：处理用户登录、注册、登出等状态（userStore）
  - 状态（state）：token、用户信息、加载状态、错误信息
  - 计算属性（getters）：登录状态、权限判断
  - 方法（actions）：登录、注册、发送验证码、解析Token等

- **令牌管理**：JWT令牌的存储、解析和更新
  - 支持本地存储（localStorage）和会话存储（sessionStorage）
  - 实现"记住我"功能，控制Token过期时间
  - 自动登录机制

- **权限控制**：基于用户角色的权限管控
  - 路由级别权限控制
  - 组件级别权限验证
  - 管理员特权控制

## 响应式设计

项目采用TailwindCSS的断点系统实现响应式布局，确保在不同屏幕尺寸下提供最佳用户体验：
- 移动设备：优化触摸交互和垂直布局
- 平板设备：混合布局，兼顾内容密度和易用性
- 桌面设备：充分利用大屏空间，提供丰富内容展示

常用断点配置：
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    }
  }
}
```

## 开发规范

- **组件开发**：采用Vue 3 Composition API，按功能模块组织代码
- **类型安全**：全面使用TypeScript强类型定义，提高代码可靠性
- **样式管理**：优先使用TailwindCSS原子类，特殊场景使用scoped CSS
- **命名规范**：使用驼峰命名法(camelCase)命名变量和方法，使用PascalCase命名组件
- **API封装**：统一使用services层进行业务逻辑处理，不直接在组件中调用API
- **模拟数据**：开发阶段可使用mock数据进行测试，通过配置文件控制是否启用
- **数据驱动**：页面内容尽可能通过JSON配置文件管理，便于后期维护和扩展

## 部署与维护

### 构建部署流程

1. **开发环境**：
   - 使用 `npm run serve` 启动开发服务器
   - 模拟数据系统自动启用
   - 热更新支持即时查看更改

2. **生产构建**：
   - 使用 `npm run build` 构建生产版本
   - 自动关闭模拟数据系统
   - 资源优化与压缩

3. **环境配置**：
   - 通过 `.env` 文件区分开发/生产环境
   - 可配置API基础URL和其他环境变量

### 常见问题排查

1. **API调用失败**：
   - 检查网络连接
   - 确认API地址配置正确
   - 验证token是否有效或过期
   - 查看后端服务是否正常运行

2. **组件渲染问题**：
   - 检查数据是否正确加载
   - 验证条件渲染逻辑
   - 排查CSS冲突问题

3. **模拟数据问题**：
   - 确认mockConfig.ts中模块开关状态
   - 检查模拟数据实现是否与实际API一致
   - 查看控制台错误信息

### 维护最佳实践

1. **数据驱动页面更新**：
   - 产品信息更新 → 修改 `product.json`
   - 网络服务更新 → 修改 `networkService.json`
   - 企业服务更新 → 修改 `customService.json`
   - 成功案例更新 → 修改 `case.json`

2. **代码更新注意事项**：
   - 确保TypeScript类型定义同步更新
   - 测试响应式布局在各种设备上的表现
   - 使用Vue DevTools验证组件状态
   - 保持代码风格一致性 