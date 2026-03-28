/** 案例页面类型定义 */

/** 量化成效指标 */
export interface CaseResult {
  label: string;
  value: string;
}

/** 系统截图 */
export interface CaseScreenshot {
  src: string;
  alt: string;
  caption: string;
}

/** 案例项 */
export interface CaseItem {
  id: string;
  productName: string;       // 产品名称（一句话定位）
  industry: string;          // 行业标签
  badge: string;             // 角标，如"标杆案例"
  summary: string;           // 摘要
  painPoints: string;        // 行业痛点
  solution: string;          // 解决方案
  results: CaseResult[];     // 量化成效
  features: string[];        // 核心功能
  gradient: string;          // TailwindCSS 渐变类
  icon: string;              // SVG path
  logo: string;              // Logo 图片路径（可为空，兜底用渐变色）
  screenshots: CaseScreenshot[];
  tags: string[];            // 技术标签
}

/** 案例分类 */
export interface CaseCategory {
  id: string;
  name: string;
  enName: string;
  desc: string;
  cases: CaseItem[];
}
