/**
 * 案例数据文件
 * 定义8个企业级解决方案案例的完整数据
 *
 * 图片约定：
 * - 已存在的截图直接 require 导入
 * - 待AI生成的图片（logo/部分截图）设为空字符串
 * - 组件中使用 v-if 判断，空字符串时展示渐变色兜底
 */
import type { CaseCategory } from './types';

/* ========== 安全加载图片的辅助函数 ========== */
const tryRequire = (path: string): string => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require(`@/assets/images/cases/${path}`);
  } catch {
    return '';
  }
};

/* ========== SVG 图标 path ========== */
const ICONS = {
  // 供应链/链条
  supplyChain: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  // 客户/用户组
  customers: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  // 云/SaaS
  cloud: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
  // 工厂/制造
  factory: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
  // 地球/全球化
  globe: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  // 代码/低代码
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  // 目标/营销
  target: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  // 航线/跨境
  airplane: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
};

/* ========== 案例分类数据 ========== */
export const categories: CaseCategory[] = [
  {
    id: 'supply-chain',
    name: '智能供应链',
    enName: 'Supply Chain Intelligence',
    desc: '以数据驱动供应链全链路优化，实现采购、库存、销售的智能协同管理',
    cases: [
      {
        id: 'supply-chain-erp',
        productName: '智能供应链进销存管理平台',
        industry: '供应链管理',
        badge: '标杆案例',
        summary: '覆盖采购、销售、库存、结算全流程的数字化闭环管理系统，支持多租户和多仓库协同',
        painPoints: '传统ERP系统无法支撑多仓库、多租户的复杂业务场景，采购审批流程冗长导致交期延误，库存数据更新滞后造成频繁缺货或积压',
        solution: 'AI驱动的智能供应链管理系统，整合采购、销售、库存、结算管理核心模块，引入智能审批流和实时数据看板，多租户架构满足集团化管控需求',
        results: [
          { label: '采购效率提升', value: '75%' },
          { label: '库存周转率', value: '+40%' },
          { label: '数据实时性', value: '99.9%' },
        ],
        features: ['多租户架构', '智能采购审批', '实时库存看板', '多仓库协同'],
        gradient: 'bg-gradient-to-br from-cyan-400/80 to-blue-500/80',
        icon: ICONS.supplyChain,
        logo: tryRequire('supply-chain-erp/logo.png'),
        screenshots: [
          { src: tryRequire('supply-chain-erp/screenshot-dashboard.png'), alt: '系统仪表板', caption: '智能数据仪表板，实时展示采购、销售、库存关键指标' },
        ],
        tags: ['多租户', '云原生', '实时数据'],
      },
      {
        id: 'crm-platform',
        productName: '全渠道客户关系管理平台',
        industry: '客户管理',
        badge: '成功案例',
        summary: '以客户为中心串联销售、采购、财务全链路，实现客户360度视图和跨区域业务协同',
        painPoints: '客户信息分散在各分支机构的Excel中，无法统一管理客户生命周期，跨区域业务协同困难，销售线索转化率低下',
        solution: 'CRM+ERP深度融合系统，客户360度视图串联全链路，多分支协同，财务自动核算',
        results: [
          { label: '客户转化率', value: '+55%' },
          { label: '管理成本降低', value: '30%' },
          { label: '协同效率', value: '+60%' },
        ],
        features: ['客户360视图', '进销存一体化', '财务自动核算', '多分支协同'],
        gradient: 'bg-gradient-to-br from-emerald-400/80 to-teal-500/80',
        icon: ICONS.customers,
        logo: tryRequire('crm-platform/logo.png'),
        screenshots: [
          { src: tryRequire('crm-platform/screenshot-home.png'), alt: '系统首页', caption: '一站式工作台，汇聚客户、订单、审批全景视图' },
        ],
        tags: ['CRM+ERP', '多分支', '客户管理'],
      },
    ],
  },
  {
    id: 'enterprise-digital',
    name: '企业数字化',
    enName: 'Enterprise Digitalization',
    desc: '以低代码和SaaS模式加速企业数字化转型，降低IT建设成本与门槛',
    cases: [
      {
        id: 'saas-platform',
        productName: 'SaaS多租户进销存云平台',
        industry: '中小企业SaaS',
        badge: 'SaaS方案',
        summary: '支持数千家中小企业零部署即用的云端进销存平台，覆盖全球73种语言',
        painPoints: '传统进销存需本地部署、运维成本高，中小商户缺IT能力，各门店数据孤岛',
        solution: 'SaaS多租户进销存云平台，从注册到使用仅需10分钟，零售+批发双模式，移动端全适配',
        results: [
          { label: '上线速度', value: '10分钟' },
          { label: '月活用户', value: '2000+' },
          { label: '运维成本降低', value: '80%' },
        ],
        features: ['SaaS多租户', '零售+批发双模式', '多语言国际化', '移动端全适配'],
        gradient: 'bg-gradient-to-br from-blue-400/80 to-indigo-500/80',
        icon: ICONS.cloud,
        logo: tryRequire('saas-platform/logo.png'),
        screenshots: [
          { src: tryRequire('saas-platform/screenshot-saas.png'), alt: 'SaaS管理', caption: '多租户管理面板，统一管控所有商户' },
        ],
        tags: ['SaaS', '多租户', '国际化'],
      },
      {
        id: 'low-code',
        productName: 'AI低代码应用开发平台',
        industry: '政企信创',
        badge: '国企方案',
        summary: '内置工作流引擎、在线表单设计器、代码生成器和数据可视化，全面支持信创国产化',
        painPoints: '大型企业信息化系统多且散，传统开发周期长、成本高，面临信创国产化改造的严格合规要求',
        solution: 'AI低代码平台，内置工作流引擎、在线表单设计器、代码生成器和数据可视化模块',
        results: [
          { label: '开发周期缩短', value: '70%' },
          { label: '信创达标率', value: '100%' },
          { label: 'IT成本节省', value: '40%' },
        ],
        features: ['AI低代码平台', '信创国产化', '工作流引擎', '数据可视化'],
        gradient: 'bg-gradient-to-br from-rose-400/80 to-red-500/80',
        icon: ICONS.code,
        logo: tryRequire('low-code/logo.png'),
        screenshots: [
          { src: tryRequire('low-code/screenshot.png'), alt: '表单设计器', caption: '拖拽式表单设计器，零代码构建业务表单' },
        ],
        tags: ['低代码', '信创', '国企'],
      },
    ],
  },
  {
    id: 'intelligent-manufacturing',
    name: '智能制造',
    enName: 'Intelligent Manufacturing',
    desc: '以AI技术赋能制造业全链路管理，实现生产排程智能化和销售精准化',
    cases: [
      {
        id: 'smart-manufacturing',
        productName: '制造业财务业务一体化系统',
        industry: '制造业',
        badge: '制造业标杆',
        summary: 'AI赋能的全链路制造管理系统，实现采购-委外-生产-销售-财务闭环，AI优化排程与成本核算',
        painPoints: 'BOM、MRP、生产排程等复杂流程，财务系统与生产系统割裂，多法人财务合并耗时，成本核算不精确',
        solution: 'AI+ERP一体化，采购-委外-生产-销售-财务全链路闭环，AI优化生产排程和成本核算，多公司多法人架构',
        results: [
          { label: '计划准确率', value: '92%' },
          { label: '结算周期缩短', value: '60%' },
          { label: '核算精度提升', value: '+35%' },
        ],
        features: ['财务业务一体化', 'AI生产排程', 'BOM/MRP管理', '多法人架构'],
        gradient: 'bg-gradient-to-br from-amber-400/80 to-orange-500/80',
        icon: ICONS.factory,
        logo: tryRequire('smart-manufacturing/logo.png'),
        screenshots: [
          { src: tryRequire('smart-manufacturing/screenshot-dashboard.png'), alt: '仪表板', caption: '生产数据实时监控仪表板' },
        ],
        tags: ['制造业', 'AI+ERP', '财务一体化'],
      },
      {
        id: 'sales-crm',
        productName: '智能销售与商机管理系统',
        industry: '销售管理',
        badge: 'CRM方案',
        summary: '整合客户画像、商机漏斗、智能报表、自定义审批流程，AI自动评估商机优先级',
        painPoints: '销售团队依赖个人经验跟进客户，商机管理混乱，缺少数据驱动的销售决策',
        solution: '智能CRM系统，整合客户画像、商机漏斗、智能报表、自定义审批流程',
        results: [
          { label: '销售转化率', value: '+45%' },
          { label: '客户留存率', value: '88%' },
          { label: '响应时间缩短', value: '65%' },
        ],
        features: ['客户画像', '商机漏斗', '智能数据分析', '自定义审批流'],
        gradient: 'bg-gradient-to-br from-sky-400/80 to-cyan-500/80',
        icon: ICONS.target,
        logo: tryRequire('sales-crm/logo.png'),
        screenshots: [
          { src: tryRequire('sales-crm/screenshot.png'), alt: '客户管理', caption: '智能客户列表，一键洞察客户全貌' },
        ],
        tags: ['CRM', '销售管理', '数据分析'],
      },
    ],
  },
  {
    id: 'cross-border',
    name: '跨境与全球化',
    enName: 'Cross-Border & Globalization',
    desc: '助力企业出海与全球化运营，提供跨境电商和多国合规管理能力',
    cases: [
      {
        id: 'cross-border',
        productName: '跨境电商智能运营平台',
        industry: '跨境电商',
        badge: '跨境方案',
        summary: '打通主流电商平台数据链路，整合FBA管理、智能利润分析、广告效果优化',
        painPoints: '多平台运营数据分散，FBA库存不透明，跨境物流跟踪困难，利润计算涉及汇率、关税等复杂因素',
        solution: '整合多平台数据、FBA货件管理、智能利润分析、广告效果优化的一站式跨境ERP',
        results: [
          { label: '运营效率', value: '+80%' },
          { label: '利润可视化', value: '100%' },
          { label: '广告ROI', value: '+45%' },
        ],
        features: ['多平台对接', 'FBA货件管理', '智能利润分析', '广告效果优化'],
        gradient: 'bg-gradient-to-br from-purple-400/80 to-pink-500/80',
        icon: ICONS.airplane,
        logo: tryRequire('cross-border/logo.png'),
        screenshots: [
          { src: tryRequire('cross-border/screenshot.png'), alt: '运营面板', caption: '跨境电商运营数据实时概览' },
        ],
        tags: ['跨境电商', '多平台', '数据分析'],
      },
      {
        id: 'global-erp',
        productName: '全球化企业资源管理系统',
        industry: '跨国企业',
        badge: '全球化方案',
        summary: '统一全球工厂和办事处业务系统，支持实时汇率多币种结算、跨国财务合并',
        painPoints: '跨国企业各地工厂使用不同本地系统，财务无法统一合并，多币种结算和跨国合规管理复杂',
        solution: '全球化ERP方案，多语言界面、实时汇率多币种结算、跨国财务合并、各国合规',
        results: [
          { label: '协同效率', value: '+65%' },
          { label: '合并周期缩短', value: '50%' },
          { label: '合规达标率', value: '100%' },
        ],
        features: ['多语言支持', '多币种结算', '跨国财务合并', '全球合规管理'],
        gradient: 'bg-gradient-to-br from-violet-400/80 to-purple-500/80',
        icon: ICONS.globe,
        logo: tryRequire('global-erp/logo.png'),
        screenshots: [
          { src: tryRequire('global-erp/screenshot.png'), alt: '全球协同', caption: '全球工厂协同管理与实时产能监控' },
        ],
        tags: ['国际化', '多币种', '跨国合规'],
      },
    ],
  },
];

/** 获取所有案例的扁平列表 */
export const getAllCases = (): import('./types').CaseItem[] => {
  return categories.flatMap(c => c.cases);
};

/** 根据ID获取案例 */
export const getCaseById = (id: string): import('./types').CaseItem | undefined => {
  return getAllCases().find(c => c.id === id);
};
