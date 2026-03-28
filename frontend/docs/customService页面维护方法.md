# CustomServices页面维护方法

本文档提供了关于如何维护和更新企业外包服务页面(`CustomServices.vue`)的详细指南，包括服务流程和成功案例数据的管理。

## 目录结构

```
frontend/
├── src/
│   ├── views/
│   │   └── services/
│   │       ├── CustomServices.vue     # 企业外包服务页面组件
│   │       └── serviceData.ts         # 服务数据处理逻辑
│   └── json/
│       └── service/
│           ├── case.json              # 成功案例数据源
│           ├── customService.json     # 企业外包服务数据源
│           └── networkService.json    # 网络服务数据源
└── docs/
    └── customService页面维护方法.md   # 本文档
```

## 企业外包服务数据管理

企业外包服务页面的服务流程等数据存储在 `frontend/src/json/service/customService.json` 文件中，采用JSON格式。

### 数据结构

customService.json文件结构如下：

```json
[
    {
        "section": "serviceProcess",
        "title": "外包服务流程",
        "steps": [
            {
                "id": "唯一标识符",
                "name": "步骤名称",
                "description": "步骤描述",
                "icon": {
                    "type": "svg",
                    "paths": [
                        "SVG路径1",
                        "SVG路径2"
                    ],
                    "bg": "背景色类",
                    "color": "图标颜色类",
                    "dotBg": "节点圆点背景色类"
                }
            }
        ]
    },
    {
        "section": "serviceGuarantee",
        "title": "服务保障",
        "description": "服务保障描述"
    }
]
```

### 修改服务流程

要修改服务流程部分：

1. 在 `customService.json` 文件中找到 `"section": "serviceProcess"` 部分
2. 在 `steps` 数组中添加、修改或删除步骤对象
3. 每个步骤对象包含 `id`、`name`、`description` 和 `icon` 字段
4. `icon.paths` 是一个数组，可以包含多个SVG路径定义

### 修改服务保障

要修改服务保障部分：

1. 在 `customService.json` 文件中找到 `"section": "serviceGuarantee"` 部分
2. 更新 `title` 和 `description` 字段

## 成功案例数据管理

成功案例数据存储在 `frontend/src/json/service/case.json` 文件中，采用JSON格式。

### 数据结构

每个案例包含以下字段：

```json
{
  "id": "案例唯一标识符",
  "title": "案例标题",
  "metrics": [
    {
      "label": "指标名称",
      "value": "指标值",
      "color": "颜色名称(green/blue/purple等)"
    }
  ],
  "background": {
    "title": "背景标题",
    "description": "背景描述",
    "challenges": ["挑战1", "挑战2", "..."]
  },
  "solution": {
    "description": "解决方案描述",
    "components": [
      {
        "title": "组件标题",
        "points": ["要点1", "要点2", "..."]
      }
    ]
  },
  "results": {
    "headers": ["表头1", "表头2", "表头3", "表头4"],
    "rows": [
      {
        "metric": "指标名称",
        "before": "实施前值",
        "after": "实施后值",
        "improvement": "提升幅度"
      }
    ]
  },
  "keyValues": [
    {
      "number": "序号",
      "title": "价值点标题",
      "description": "价值点描述"
    }
  ],
  "innovations": ["创新点1", "创新点2", "..."],
  "testimonial": {
    "content": "客户证言内容",
    "author": "证言人姓名",
    "position": "证言人职位"
  },
  "imagePath": "/images/home/案例图片路径.png"
}
```

### 添加新案例

要添加新的成功案例，请按照以下步骤操作：

1. 在 `frontend/src/json/service/case.json` 文件中添加新的案例数据对象
2. 确保为新案例分配一个唯一的 `id`
3. 如果案例包含图片，将图片文件添加到 `frontend/src/assets/images/home/` 目录下，并在案例数据中通过 `imagePath` 字段引用

示例：
```json
{
  "id": "new_case",
  "title": "新客户案例标题",
  ...
  "imagePath": "/images/home/new_case.png"
}
```

### 修改现有案例

要修改现有案例：

1. 在 `frontend/src/json/service/case.json` 文件中找到要修改的案例
2. 更新相应字段的值
3. 保存文件后，更改将自动反映在页面上

### 删除案例

要删除案例：

1. 从 `frontend/src/json/service/case.json` 文件中删除整个案例对象
2. 如果案例有关联的图片且不再需要，可以从 `frontend/src/assets/images/home/` 目录中删除

## 锚点链接

每个案例都有一个基于其 `id` 的锚点链接，可以通过以下URL直接访问特定案例：

```
/services/custom#案例id
```

例如：
- `/services/custom#auxgroup_resume` - 跳转到奥克斯集团案例
- `/services/custom#qianji_education` - 跳转到乾季教育案例
- `/services/custom#tianchen_hr` - 跳转到天辰人力案例

## 首页案例链接

首页的成功案例轮播图中的"了解更多"按钮已配置为链接到对应的案例详情。这些链接是根据案例标签(`tag`)自动映射到相应的案例ID。

如果需要修改首页案例与详情页案例的对应关系，请修改 `Home.vue` 文件中的以下代码：

```javascript
@click="router.push(`/services/custom#${case_item.tag === '奥克斯集团' ? 'auxgroup_resume' : case_item.tag === '千际教育' ? 'qianji_education' : 'tianchen_hr'}`)"
```

## 图标定义

### SVG图标路径

在 `customService.json` 中，图标使用SVG路径定义。SVG路径是一系列命令，用于绘制图形。如果需要修改或添加新图标，可以使用以下资源：

1. [Feather Icons](https://feathericons.com/) - 一个简洁的开源图标库
2. [Heroicons](https://heroicons.com/) - Tailwind CSS的官方图标库

获取SVG路径的步骤：
1. 从上述网站选择一个图标
2. 查看其SVG代码
3. 提取`<path>`标签中的`d`属性值

### 样式类

图标使用以下样式类：
- `bg-{color}-50` - 图标背景色，如 `bg-blue-50`
- `text-{color}-600` - 图标颜色，如 `text-blue-600`
- `bg-{color}-600` - 节点圆点背景色，如 `bg-blue-600`

可用的颜色包括：blue、purple、green、yellow、indigo、red、pink等。

## 技术实现

数据的处理流程：

1. JSON文件存储原始数据（`customService.json`、`case.json`）
2. `serviceData.ts` 负责导入和处理所有服务相关数据
3. `CustomServices.vue` 组件导入处理后的数据并渲染到页面

如需修改数据处理逻辑，请查看 `frontend/src/views/services/serviceData.ts` 文件。

### 数据处理示例

`serviceData.ts` 文件中包含以下处理逻辑：

```typescript
// 处理案例图片路径
export const processedCases = cases.map(caseItem => {
  const processedCase = { ...caseItem };
  
  // 处理图片路径，将相对路径转换为实际资源
  if (caseItem.imagePath && caseItem.imagePath.startsWith('/images/')) {
    try {
      processedCase.image = require(`@/assets${caseItem.imagePath}`);
    } catch (error) {
      console.warn(`Failed to load image for case ${caseItem.id}:`, error);
      processedCase.image = ''; // 加载失败时使用空字符串
    }
    // 移除不需要的imagePath字段
    delete processedCase.imagePath;
  }
  
  return processedCase;
});

// 处理外包服务数据
export const customServiceData = customServices.reduce((acc, section) => {
  acc[section.section] = section;
  return acc;
}, {} as Record<string, any>);
```

## 页面导航与交互

### 回到顶部按钮

页面集成了全局回到顶部按钮组件(`BackToTop.vue`)，该按钮在页面滚动时会自动显示在左下角：

- 默认位置：固定在屏幕左下角（距底部和左侧各8px）
- 显示逻辑：在非认证页面下默认显示
- 交互效果：悬停时轻微上浮，点击时平滑滚动到页面顶部
- 样式适配：当按钮位于页脚上方时，会自动切换为主题色背景

按钮的具体实现请参考 `frontend/src/components/common/BackToTop.vue` 文件。

## AI客服集成

企业外包服务页面已集成全局AI客服功能，为用户提供即时的智能交互服务：

- 客服按钮位于页面右下角，使用云梦智联客服图标
- 点击图标可展开客服对话窗口
- 客服系统可以提供以下服务:
  - 解答关于企业外包服务的问题
  - 提供服务流程的详细说明
  - 解释成功案例中的技术实现
  - 帮助用户理解各项指标和价值点
  - 协助预约咨询或提交需求

客服系统由 `src/utils/coze.ts` 模块自动初始化和管理，无需在页面中添加额外代码。在开发环境下，可通过 `mockConfig.ts` 中的模拟数据配置测试客服功能。

## 错误处理

系统实现了完善的错误处理机制，确保数据异常不会影响页面正常显示：

1. **JSON文件加载错误**：
   - 如果无法加载JSON文件，系统会使用默认数据
   - 错误会被记录到控制台，但不会影响页面渲染

2. **图片加载失败**：
   - 当案例图片无法加载时，会显示占位图
   - 加载错误会被捕获并记录，不会导致页面崩溃

3. **锚点定位失败**：
   - 如果URL包含无效的案例ID，页面会默认显示第一个案例
   - 系统会尝试通过模糊匹配找到最相近的案例

4. **SVG路径错误**：
   - 如果图标SVG路径无效，会显示默认图标或跳过图标显示
   - 错误不会影响整体页面布局

错误处理示例代码：
```typescript
// 加载案例数据
let casesData = [];
try {
  casesData = require('@/json/service/case.json');
} catch (error) {
  console.warn('无法加载案例数据，使用默认数据:', error);
  casesData = DEFAULT_CASES;
}

// 图片加载错误处理
try {
  processedCase.image = require(`@/assets${caseItem.imagePath}`);
} catch (error) {
  console.warn(`无法加载案例图片 ${caseItem.id}:`, error);
  processedCase.image = DEFAULT_IMAGE;
}
```

## 注意事项

1. **JSON格式**: 确保JSON格式正确，特别是引号的使用。如果文本中包含引号，需要使用反斜杠进行转义，如 `\"文本\"`
2. **图片路径**: 图片路径应该以 `/images/` 开头，指向 `frontend/src/assets` 目录下的相对路径
3. **ID唯一性**: 每个元素的ID必须是唯一的
4. **HTML内容**: 在某些字段(如challenges、innovations等)中可以使用HTML标签来格式化文本，如 `<strong>加粗文本</strong>`
5. **SVG路径**: 确保SVG路径格式正确，否则可能导致图标显示异常
6. **响应式设计**: 页面已实现响应式设计，在修改内容时需考虑在不同设备上的显示效果
7. **案例ID与锚点**: 案例ID将直接用于URL锚点，应使用字母、数字和下划线组合
8. **首页联动**: 修改案例ID或添加新案例后，记得更新首页的案例链接映射
9. **数据大小**: 控制案例数据量，特别是文本内容，避免页面加载缓慢 