# Products页面维护方法

产品页面采用了数据驱动的方式展示产品信息，便于后期维护和扩展。产品数据已经从TypeScript文件迁移到JSON文件，使数据管理更加清晰。

## 文件结构

- `/src/views/products/types.ts` - 定义产品数据的类型
- `/src/json/product/product.json` - 存储产品配置数据
- `/src/views/products/productsData.ts` - 处理产品数据的逻辑层
- `/src/views/products/Products.vue` - 产品页面组件
- `/src/assets/images/products/` - 存放产品图片的目录

## 如何修改产品信息

所有产品信息都集中在 `product.json` 文件中，无需修改视图组件。按照以下步骤进行修改：

### 修改现有产品信息

1. 打开 `/src/json/product/product.json` 文件
2. 找到相应的产品对象，可以修改以下内容：
   - 产品标题 (`title`)
   - 产品描述 (`description`)
   - 产品功能列表 (`features`)
   - 产品价值点 (`values`)
   - 产品体验链接 (`demoUrl`)
   - 产品图片路径 (`imagePath`)
   - HTML格式的产品介绍 (`intro`)，目前仅用于"个人IP打造"产品

### 添加新产品

1. 打开 `/src/json/product/product.json` 文件
2. 在JSON数组中添加新的产品对象
3. 确保新产品遵循以下结构：

```json
{
  "id": "your_product_id", // 必须唯一，用作产品的标识符
  "title": "产品标题",
  "description": "产品简短描述",
  "demoUrl": "https://example.com", // 可选，产品体验链接
  "imagePath": "/images/products/product_image.png", // 可选，产品图片相对路径
  "features": [
    {
      "title": "功能标题",
      "icon": "fas fa-icon-name", // FontAwesome图标名称
      "iconBg": "bg-color-50", // 图标背景颜色
      "iconColor": "text-color-500", // 图标颜色
      "points": [
        "功能点1",
        "功能点2",
        "功能点3"
      ]
    },
    // 更多功能...
  ],
  "values": [ // 可选
    {
      "title": "价值点标题",
      "points": [
        "价值点描述1",
        "价值点描述2"
      ]
    },
    // 更多价值点...
  ],
  "intro": "HTML格式的产品介绍" // 可选
}
```

4. 在 `types.ts` 文件中更新 `ProductId` 类型，添加新产品的ID:

```typescript
export type ProductId =
    | 'assistant'
    | 'knowledge'
    | 'ip'
    | 'your_product_id'  // 新增产品ID
    | /* ... 其他产品ID */;
```

### 产品图片管理

产品图片应放置在 `/src/assets/images/products/` 目录下，并通过 `product.json` 中的 `imagePath` 字段引用：

1. 图片命名建议使用产品标识符，如 `smart_assistant_product.png`
2. 图片路径格式为相对路径，需要以 `/images` 开头，例如：`/images/products/product_image.png`
3. `productsData.ts` 文件将负责动态加载图片资源
4. 当未设置 `imagePath` 字段或该字段为空时，将显示占位图像
5. 推荐的图片尺寸为 400x300 像素，格式为PNG或JPG
6. 为保证最佳显示效果，建议使用透明背景的PNG图片
7. 图片大小应控制在200KB以内，以保证加载速度
8. 如果图片加载失败，系统会自动使用备选占位图像
9. 支持SVG格式的图像，但需确保SVG代码简洁且不含脚本

当前已配置图片的产品：
- 智能化助手 (`assistant`) - `smart_assistant_product.png`
- 智能知识库 (`knowledge`) - `knowledge_base_system.png`
- 个人IP打造 (`ip`) - `personal_brand_builder.png`

## 数据处理流程

产品数据的处理流程如下：

1. 数据源: `/src/json/product/product.json` 存储原始产品数据
2. 处理层: `/src/views/products/productsData.ts` 负责:
   - 导入JSON数据
   - 处理图片路径，将相对路径转换为实际资源
   - 导出处理后的产品列表
3. 视图层: `/src/views/products/Products.vue` 使用处理后的产品数据渲染界面

图片处理过程：
```typescript
// 处理图片路径，如果有imagePath则使用require动态导入
if (product.imagePath && product.imagePath.startsWith('/images/')) {
  try {
    processedProduct.image = require(`@/assets${product.imagePath}`);
  } catch (error) {
    console.warn(`Failed to load image for product ${product.id}:`, error);
    // 加载失败时使用默认占位图
    processedProduct.image = require('@/assets/images/products/product_placeholder.png');
  }
  // 移除不需要的imagePath字段
  delete processedProduct.imagePath;
} else {
  // 如果未设置图片路径，使用默认占位图
  processedProduct.image = require('@/assets/images/products/product_placeholder.png');
}
```

## 错误处理机制

为确保页面在数据缺失或错误情况下仍能正常工作，系统实现了以下错误处理机制：

1. **JSON文件不存在或格式错误**：
   - 如果`product.json`文件不存在或格式错误，系统会使用内置的默认产品数据
   - 控制台会输出警告信息，但不会阻止页面渲染
   - 默认数据包含基本产品信息，确保页面可正常显示

2. **图片加载失败**：
   - 当产品图片路径无效或图片加载失败时，会自动使用备选占位图像
   - 错误会被捕获并记录到控制台，不会导致页面崩溃
   - 备选占位图像包含产品类型识别特征，便于区分不同类型产品

3. **字段缺失处理**：
   - 所有可选字段都有默认值或空值处理
   - 例如，缺少`features`数组时会显示为空列表，缺少`description`时会显示默认文本
   - 针对关键字段设置了合理默认值，确保UI不会出现异常

4. **数据类型错误处理**：
   - 对导入的JSON数据进行类型验证和转换
   - 非数组类型字段被传入数组时，会自动转换为适当格式
   - 无效URL自动处理为空链接，防止页面跳转错误

错误处理代码示例：
```typescript
// 导入产品数据，包含错误处理
let productData: Product[] = [];
try {
  productData = require('@/json/product/product.json');
  
  // 验证产品数据格式
  if (!Array.isArray(productData)) {
    console.error('产品数据格式错误，应为数组格式');
    productData = DEFAULT_PRODUCTS;
  }
  
  // 验证每个产品对象的必要字段
  productData = productData.filter(product => {
    if (!product.id || !product.title) {
      console.warn(`产品数据缺少必要字段 (id或title)，已忽略此项`, product);
      return false;
    }
    return true;
  });
  
} catch (error) {
  console.warn('无法加载product.json，使用默认数据:', error);
  productData = DEFAULT_PRODUCTS; // 使用默认产品数据
}

// 处理产品数据
export const productsList = processProductData(productData);
```

## 样式定制

大部分样式已经通过TailwindCSS类进行配置，常用颜色：

- 蓝色系：`blue-50` / `text-primary` (主色)
- 绿色系：`green-50` / `text-green-500`
- 紫色系：`purple-50` / `text-purple-500`
- 琥珀色系：`amber-50` / `text-amber-500`

如需定制卡片形状、动画效果等，请修改 `Products.vue` 文件中的样式部分。

### 自定义卡片样式

如需为特定产品定制独特样式，可以在 `product.json` 中添加特殊样式标识字段：

```json
{
  "id": "premium_product",
  "title": "高端产品",
  "customStyle": "premium", // 自定义样式标识
  // 其他字段...
}
```

然后在 `Products.vue` 中添加对应样式处理：

```html
<div class="product-card" :class="{'premium-card': product.customStyle === 'premium'}">
  <!-- 产品内容 -->
</div>
```

```css
.premium-card {
  border: 2px solid #FFD700;
  box-shadow: 0 8px 20px rgba(255, 215, 0, 0.15);
}
```

## 页面导航与交互

### 回到顶部按钮

页面集成了全局回到顶部按钮组件(`BackToTop.vue`)，该按钮在页面滚动时会自动显示在左下角：

- 默认位置：固定在屏幕左下角（距底部和左侧各8px）
- 显示逻辑：在非认证页面下默认显示
- 交互效果：悬停时轻微上浮，点击时平滑滚动到页面顶部
- 样式适配：当按钮位于页脚上方时，会自动切换为主题色背景

按钮的具体实现请参考 `frontend/src/components/common/BackToTop.vue` 文件。

### 产品卡片交互

产品卡片具有以下交互功能：

1. **卡片点击展开**：
   - 点击卡片后，选中的卡片会展开显示详细信息
   - 桌面端：选中的卡片会居中放大展示，其他卡片向下收缩
   - 移动端：卡片在原位展开，没有移动效果

2. **卡片动画效果**：
   - 卡片悬停时有轻微上浮效果
   - 选中卡片时有平滑过渡动画
   - 展开/收起时有内容淡入淡出效果

3. **体验链接按钮**：
   - 当产品配置了 `demoUrl` 时，会显示"立即体验"按钮
   - 按钮点击会在新标签页打开链接
   - 如未配置链接，按钮不会显示

## AI客服集成

产品页面已集成了全局AI客服功能，用户可在浏览产品时随时获取智能客服支持：

- 客服按钮位于页面右下角，使用云梦智联客服图标
- 点击按钮可展开AI客服聊天窗口
- 客服系统可以回答与产品相关的问题，提供详细信息
- 支持自动引导用户到对应产品体验链接

客服系统的集成由 `src/utils/coze.ts` 模块负责，产品页面无需额外添加客服相关代码。

### AI客服产品信息交互

用户可通过AI客服了解产品详情：
- 询问"智能化助手是什么？" - 获取智能化助手产品详情
- 询问"我想了解智能知识库" - 获取智能知识库产品信息
- 询问"如何体验你们的产品？" - 获取产品体验方式说明

客服系统会基于最新产品数据回答问题，确保信息的准确性和一致性。

## 维护最佳实践

### 文本内容优化

1. **产品标题**：
   - 保持简短明确，建议在5-10个字之间
   - 使用具有辨识度的关键词
   - 避免使用生僻字或难以理解的术语

2. **产品描述**：
   - 控制在100字以内
   - 围绕产品核心价值展开
   - 使用简洁明了的语言
   - 避免过多专业术语
   - 包含关键词以提高可检索性

3. **功能点和价值点**：
   - 每个功能点控制在30字以内
   - 采用动词开头的叙述方式
   - 突出具体收益而非技术特性
   - 使用正面积极的表述方式

### 图片优化

1. **图片格式选择**：
   - 照片类图片优先使用JPG格式
   - 图标和UI元素优先使用PNG格式(支持透明背景)
   - 简单图形可考虑使用SVG格式以获得更清晰的显示效果

2. **图片尺寸优化**：
   - 遵循400x300像素的推荐尺寸
   - 确保图片分辨率足够清晰但不过大
   - 使用图片压缩工具减小文件大小

3. **图片命名规范**：
   - 使用产品ID作为前缀
   - 全部小写字母
   - 使用下划线分隔单词
   - 示例: `assistant_overview.png`, `knowledge_feature.png`

4. **响应式图片考虑**：
   - 为不同尺寸设备准备不同分辨率图片
   - 可在同一目录下提供多个尺寸版本，如：
     - `product_desktop.png` (大屏设备)
     - `product_mobile.png` (小屏设备)

### JSON数据维护

1. **备份原则**：
   - 在大规模修改前备份原有JSON文件
   - 使用版本注释标记重要更改

2. **增量修改**：
   - 一次只修改一个产品的数据
   - 修改后立即测试效果
   - 避免同时修改多个产品信息

3. **格式验证**：
   - 使用JSON验证工具检查格式是否正确
   - 确保没有多余的逗号或引号错误
   - 修改后验证产品页是否正常加载

## 注意事项

1. JSON格式需要严格遵循，确保没有多余的逗号或缺少引号
2. 产品ID必须唯一，并且在types.ts中定义
3. 图片路径必须正确，以`/images`开头
4. 功能图标使用FontAwesome图标，确保图标名称正确
5. 产品描述建议保持在100字以内，以确保良好的显示效果
6. 功能点描述建议保持在30字以内
7. 修改JSON文件后无需重启开发服务器，页面会自动更新
8. 如遇到产品数据无法加载的问题，请检查JSON文件格式是否正确
9. 如果需要添加新的产品图片，确保图片已放置在正确的目录下并使用正确的路径引用
10. 不要在JSON文件中添加注释，JSON格式不支持注释

## 故障排除

如果在维护产品页面时遇到问题，可以参考以下故障排除步骤：

1. **产品不显示**：
   - 检查`product.json`文件是否存在且格式正确
   - 确认产品ID是否在`types.ts`中正确定义
   - 查看浏览器控制台是否有相关错误信息
   - 检查产品数据是否包含必要字段(id, title)

2. **产品图片不显示**：
   - 确认图片文件是否存在于`/src/assets/images/products/`目录中
   - 检查`imagePath`字段是否正确（应以`/images/products/`开头）
   - 确认图片格式是否受支持（推荐PNG或JPG）
   - 验证图片文件名是否与路径一致(区分大小写)
   - 尝试清除浏览器缓存后重新加载

3. **样式异常**：
   - 检查TailwindCSS类名是否正确
   - 确认是否有自定义样式覆盖了默认样式
   - 在不同设备和浏览器上测试以确保响应式布局正常工作
   - 检查是否有冲突的样式规则

4. **AI客服相关问题**：
   - 检查浏览器控制台是否有Coze SDK相关错误
   - 确认网络连接是否正常
   - 如使用模拟数据进行测试，确认mockConfig.ts中的auth模块mock是否启用
   - 验证coze.ts中的初始化配置是否正确

5. **卡片展开/收起异常**：
   - 清除浏览器缓存和本地存储
   - 检查Vue DevTools中的组件状态
   - 验证点击事件是否正确触发
   - 检查是否有JavaScript错误阻止了交互功能

## 未来优化方向

1. **产品过滤和搜索功能**：计划添加按类别过滤和关键词搜索产品的功能
2. **产品详情页**：为每个产品创建独立的详情页，提供更丰富的内容展示
3. **产品对比功能**：允许用户选择多个产品进行功能和价格对比
4. **国际化支持**：计划增加多语言支持，便于国际市场拓展
5. **产品视频演示**：集成产品视频演示，提供更直观的产品展示
6. **用户反馈集成**：在产品页面添加用户评价和反馈功能
