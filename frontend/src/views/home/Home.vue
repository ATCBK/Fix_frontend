<template>
  <div class="home-page">
    <!-- 英雄区 -->
    <section class="hero-section bg-gradient-to-r from-primary to-secondary py-16 md:py-24 text-white">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row items-center">
          <div class="md:w-1/2 mb-10 md:mb-0 animate__animated animate__fadeInLeft">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-yellow-300">
              智能AI解决方案<br>
              <span class="text-yellow-300">连接无限可能</span>
            </h1>
            <p class="text-lg md:text-xl mb-8 text-gray-700 max-w-xl">
              云梦智联为企业提供全方位的人工智能解决方案，助力企业数字化转型，释放创新潜力。
            </p>
            <div class="flex flex-wrap gap-4">
              <a-button type="primary" size="large" class="hero-btn" @click="router.push('/cases')">
                查看案例
              </a-button>
              <a-button size="large" class="hero-btn-outline" @click="scrollToSection('contact')">
                联系我们
              </a-button>
            </div>
          </div>
          <div class="md:w-1/2 animate__animated animate__fadeInRight">
            <img src="@/assets/images/home/hero_banner.jpg" alt="云梦智联AI解决方案" class="w-full h-auto rounded shadow-lg">
          </div>
        </div>
      </div>
    </section>

    <!-- 统计数据 -->
    <section class="stats-section py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div class="stat-item animate-on-scroll">
            <div class="text-4xl md:text-5xl font-bold text-primary mb-2">
              <counter :end-value="1000" :duration="2000" />+
            </div>
            <div class="text-lg text-gray-600">企业客户</div>
          </div>
          <div class="stat-item animate-on-scroll" data-delay="200">
            <div class="text-4xl md:text-5xl font-bold text-primary mb-2">
              <counter :end-value="50" :duration="2000" />+
            </div>
            <div class="text-lg text-gray-600">合作伙伴</div>
          </div>
          <div class="stat-item animate-on-scroll" data-delay="400">
            <div class="text-4xl md:text-5xl font-bold text-primary mb-2">
              <counter :end-value="95" :duration="2000" />%
            </div>
            <div class="text-lg text-gray-600">客户满意度</div>
          </div>
          <div class="stat-item animate-on-scroll" data-delay="600">
            <div class="text-4xl md:text-5xl font-bold text-primary mb-2">
              <counter :end-value="24" :duration="2000" />/7
            </div>
            <div class="text-lg text-gray-600">全天候支持</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 为什么选择我们 -->
    <section class="why-us-section py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="section-header text-center mb-16">
          <h2 class="section-title inline-block relative mb-4">为什么选择我们</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">云梦智联凭借先进的技术、专业的团队和优质的服务，成为您值得信赖的AI解决方案伙伴</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            class="feature-card text-center p-6 rounded-lg border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow animate-on-scroll">
            <div
              class="feature-icon mx-auto mb-5 w-16 h-16 flex items-center justify-center rounded-full bg-blue-50 text-blue-500">
              <RobotOutlined :style="{ fontSize: '28px' }" />
            </div>
            <h3 class="text-lg font-bold mb-3">领先技术</h3>
            <p class="text-gray-600">
              我们拥有业界领先的AI技术和算法，不断突破创新，为客户提供最前沿的解决方案。
            </p>
          </div>

          <div
            class="feature-card text-center p-6 rounded-lg border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow animate-on-scroll"
            data-delay="200">
            <div
              class="feature-icon mx-auto mb-5 w-16 h-16 flex items-center justify-center rounded-full bg-green-50 text-green-500">
              <TeamOutlined :style="{ fontSize: '28px' }" />
            </div>
            <h3 class="text-lg font-bold mb-3">专业团队</h3>
            <p class="text-gray-600">
              由AI领域顶尖专家组成的研发团队，拥有丰富的行业经验和技术积累，为您提供专业支持。
            </p>
          </div>

          <div
            class="feature-card text-center p-6 rounded-lg border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow animate-on-scroll"
            data-delay="400">
            <div
              class="feature-icon mx-auto mb-5 w-16 h-16 flex items-center justify-center rounded-full bg-purple-50 text-purple-500">
              <SafetyCertificateOutlined :style="{ fontSize: '28px' }" />
            </div>
            <h3 class="text-lg font-bold mb-3">安全可靠</h3>
            <p class="text-gray-600">
              严格的数据安全保障和隐私保护机制，确保客户数据安全，合规运营是我们的基本承诺。
            </p>
          </div>

          <div
            class="feature-card text-center p-6 rounded-lg border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow animate-on-scroll"
            data-delay="600">
            <div
              class="feature-icon mx-auto mb-5 w-16 h-16 flex items-center justify-center rounded-full bg-red-50 text-red-500">
              <CustomerServiceOutlined :style="{ fontSize: '28px' }" />
            </div>
            <h3 class="text-lg font-bold mb-3">贴心服务</h3>
            <p class="text-gray-600">
              提供7x24小时技术支持和售后服务，专属客户经理一对一跟进，确保您的需求得到及时响应。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 客户案例 -->
    <section class="case-studies-section py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="section-header text-center mb-16">
          <h2 class="section-title inline-block relative mb-4">成功案例</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">看看我们如何帮助不同行业的客户解决实际问题，提升业务价值</p>
        </div>

        <a-carousel autoplay class="case-carousel animate-on-scroll">
          <div class="case-slide" v-for="(case_item, index) in caseStudies" :key="index">
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
              <div class="grid grid-cols-1 md:grid-cols-2">
                <div class="case-image h-[250px] md:h-[400px]">
                  <img v-if="case_item.image" :src="case_item.image" :alt="case_item.title" class="w-full h-full object-cover">
                  <div v-else :class="['w-full h-full flex items-center justify-center', case_item.gradient || 'bg-gradient-to-br from-blue-400/80 to-blue-500/80']">
                    <svg class="w-24 h-24 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                    </svg>
                  </div>
                </div>
                <div class="case-content p-8 flex flex-col justify-center">
                  <div class="case-tag text-xs font-semibold text-white py-1 px-3 rounded-full inline-block mb-4"
                    :class="case_item.tagColor">
                    {{ case_item.tag }}
                  </div>
                  <h3 class="text-2xl font-bold mb-4">{{ case_item.title }}</h3>
                  <p class="text-gray-600 mb-6">{{ case_item.description }}</p>
                  <div class="case-results mb-6">
                    <div class="grid grid-cols-2 gap-4">
                      <div class="result-item">
                        <div class="text-2xl font-bold text-primary">{{ case_item.results[0].value }}</div>
                        <div class="text-sm text-gray-500">{{ case_item.results[0].label }}</div>
                      </div>
                      <div class="result-item">
                        <div class="text-2xl font-bold text-primary">{{ case_item.results[1].value }}</div>
                        <div class="text-sm text-gray-500">{{ case_item.results[1].label }}</div>
                      </div>
                    </div>
                  </div>
                  <a-button type="link"
                    class="text-primary font-medium p-0 hover:underline flex items-center self-start"
                    @click="router.push('/cases')">
                    了解更多 <i class="fas fa-arrow-right ml-1"></i>
                  </a-button>
                </div>
              </div>
            </div>
          </div>
        </a-carousel>
      </div>
    </section>

    <!-- 合作伙伴 -->
    <section class="partners-section py-20 bg-white border-y border-gray-100 overflow-hidden">
      <div class="container mx-auto px-4">
        <div class="section-header text-center mb-12">
          <h2 class="section-title inline-block relative mb-4">合作伙伴 &amp; 客户</h2>
          <p class="text-gray-600">携手行业伙伴，共建AI智能生态</p>
        </div>
        <div class="space-y-16">
          <div v-for="tier in partnerTiers" :key="tier.title" class="mb-12">
            <div class="text-center mb-8">
              <h3 class="text-xl font-bold text-gray-800 mb-1">{{ tier.title }}</h3>
              <div class="h-1 w-16 bg-primary mx-auto rounded-full"></div>
            </div>
            <div class="relative overflow-hidden">
              <div class="partner-scroll-container">
                <div :class="['partner-scroll flex gap-12 md:gap-20 items-center', tier.direction]">
                  <!-- 重复两次实现无缝滚动 -->
                  <template v-for="(_, repeatIdx) in 2" :key="repeatIdx">
                    <div
                      v-for="partner in tier.logos"
                      :key="`${repeatIdx}-${partner.name}`"
                      class="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                    >
                      <img :alt="partner.name" class="h-12 md:h-16 w-auto object-contain" :src="partner.url" />
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section id="contact" class="contact-section py-20 bg-gray-100 text-gray-800">
      <div class="container mx-auto px-4">
        <div class="section-header text-center mb-16">
          <h2 class="section-title inline-block relative mb-4">联系我们</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">无论您有任何问题或需求，我们都随时准备为您提供专业的解答和支持</p>
        </div>

        <div class="max-w-3xl mx-auto">
          <div class="contact-info bg-white p-8 rounded-lg shadow-md animate-on-scroll">
            <h3 class="text-2xl font-bold mb-6 text-gray-800 border-b border-gray-200 pb-3">我们的联系方式</h3>

            <div class="contact-items space-y-6 mb-8">
              <div class="contact-item flex items-start hover:bg-gray-50 p-3 rounded-lg transition-all">
                <div
                  class="contact-icon mr-4 mt-1 w-12 h-12 flex items-center justify-center rounded-full bg-primary bg-opacity-20 text-primary">
                  <EnvironmentOutlined :style="{ fontSize: '26px', zIndex: 10 }" />
                </div>
                <div>
                  <h4 class="text-xl font-semibold mb-2">公司地址</h4>
                  <p class="text-gray-600">北京市海淀区中关村科技园区</p>
                  <p class="text-gray-600">云创大厦B座15层1506室</p>
                </div>
              </div>

              <div class="contact-item flex items-start hover:bg-gray-50 p-3 rounded-lg transition-all">
                <div
                  class="contact-icon mr-4 mt-1 w-12 h-12 flex items-center justify-center rounded-full bg-primary bg-opacity-20 text-primary">
                  <PhoneOutlined :style="{ fontSize: '26px', zIndex: 10 }" />
                </div>
                <div>
                  <h4 class="text-xl font-semibold mb-2">电话咨询</h4>
                  <p class="text-gray-600">咨询热线：+86 010-12345678</p>
                  <p class="text-gray-600">商务合作：+86 010-87654321</p>
                </div>
              </div>

              <div class="contact-item flex items-start hover:bg-gray-50 p-3 rounded-lg transition-all">
                <div
                  class="contact-icon mr-4 mt-1 w-12 h-12 flex items-center justify-center rounded-full bg-primary bg-opacity-20 text-primary">
                  <MailOutlined :style="{ fontSize: '26px', zIndex: 10 }" />
                </div>
                <div>
                  <h4 class="text-xl font-semibold mb-2">电子邮箱</h4>
                  <p class="text-gray-600">客户服务：tangxue@clouddreamai.com</p>
                  <p class="text-gray-600">技术支持：support@clouddreamai.com</p>
                </div>
              </div>

            </div>

            <h3 class="text-xl font-bold mb-4 text-gray-800 border-b border-gray-200 pb-3">关注我们</h3>
            <div class="social-links flex flex-wrap gap-4 justify-center">
              <a href="#"
                class="social-link flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:bg-opacity-10 transition-all">
                <div
                  class="w-12 h-12 flex items-center justify-center rounded-full bg-primary bg-opacity-20 text-primary mb-2">
                  <WechatOutlined :style="{ fontSize: '26px', zIndex: 10 }" />
                </div>
                <span class="text-sm text-gray-600">企业微信</span>
              </a>

              <a href="#"
                class="social-link flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:bg-opacity-10 transition-all">
                <div
                  class="w-12 h-12 flex items-center justify-center rounded-full bg-primary bg-opacity-20 text-primary mb-2">
                  <ReadOutlined :style="{ fontSize: '26px', zIndex: 10 }" />
                </div>
                <span class="text-sm text-gray-600">微信公众号</span>
              </a>

            </div>
          </div>
        </div>

        <div class="text-center mt-12">
          <a-button type="primary" size="large" @click="router.push('/cases')">
            了解我们的案例
          </a-button>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, h, defineComponent } from 'vue';
import { useRouter } from 'vue-router';
import {
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined,
  WechatOutlined,
  ReadOutlined,
  RobotOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  CustomerServiceOutlined
} from '@ant-design/icons-vue';

const router = useRouter();

// 滚动到指定区域
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// 安全加载图片
const tryRequireImage = (path: string): string => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require(`@/assets/images/cases/${path}`);
  } catch {
    return '';
  }
};

// 案例研究数据
const caseStudies = [
  {
    title: '智能供应链进销存管理平台',
    tag: '标杆案例',
    tagColor: 'bg-blue-500',
    image: tryRequireImage('supply-chain-erp/screenshot-dashboard.png'),
    gradient: 'bg-gradient-to-br from-cyan-400/80 to-blue-500/80',
    description: '覆盖采购、销售、库存、结算全流程的数字化闭环管理系统，AI驱动的智能审批流和实时数据看板，多租户架构满足集团化管控需求。',
    results: [
      { label: '采购效率提升', value: '75%' },
      { label: '库存周转率', value: '+40%' }
    ]
  },
  {
    title: '制造业财务业务一体化系统',
    tag: '制造业标杆',
    tagColor: 'bg-amber-500',
    image: tryRequireImage('smart-manufacturing/screenshot-dashboard.png'),
    gradient: 'bg-gradient-to-br from-amber-400/80 to-orange-500/80',
    description: 'AI赋能的全链路制造管理系统，实现采购-委外-生产-销售-财务闭环，AI优化生产排程与成本核算，支持多公司多法人架构。',
    results: [
      { label: '计划准确率', value: '92%' },
      { label: '结算周期缩短', value: '60%' }
    ]
  },
  {
    title: '跨境电商智能运营平台',
    tag: '跨境方案',
    tagColor: 'bg-purple-500',
    image: tryRequireImage('cross-border/screenshot.png'),
    gradient: 'bg-gradient-to-br from-purple-400/80 to-pink-500/80',
    description: '打通主流电商平台数据链路，整合FBA货件管理、智能利润分析、广告效果优化，实现跨境电商一站式智能运营。',
    results: [
      { label: '运营效率提升', value: '80%' },
      { label: '广告ROI', value: '+45%' }
    ]
  }
];

// 合作伙伴数据
interface PartnerLogo {
  name: string;
  url: string;
}

interface PartnerTier {
  title: string;
  direction: string;
  logos: PartnerLogo[];
}

const partnerTiers: PartnerTier[] = [
  {
    title: '战略合作伙伴',
    direction: 'scroll-left',
    logos: [
      { name: 'NVIDIA', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305686584_5aca90b7.png' },
      { name: '周周黑客松', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305546459_1e8c4d8f.png' },
    ],
  },
  {
    title: '技术合作伙伴',
    direction: 'scroll-right',
    logos: [
      { name: 'SeeAI', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305768582_f236ff38.png' },
      { name: 'DataWhale', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305406334_d31b3076.png' },
      { name: 'CloudDreamAI', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305362629_1c8e41b4.png' },
    ],
  },
  {
    title: '合作高校',
    direction: 'scroll-left',
    logos: [
      { name: '浙江大学', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766778413308_f3112e1e.png' },
      { name: '上海创智学院', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305567728_926a185d.jpg' },
      { name: '同济大学', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/1766305254112_76b3e191.jpg' },
      { name: '复旦大学', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/复旦.png' },
      { name: '华东师范大学', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/华师大.png' },
      { name: '上海海事大学', url: 'https://clouddreamai.oss-cn-shanghai.aliyuncs.com/ultradimension_official_website/assets/cooperation-logos/海事.png' },
    ],
  },
];

// 数字计数器组件
const Counter = defineComponent({
  props: {
    endValue: {
      type: Number,
      required: true
    },
    duration: {
      type: Number,
      default: 2000
    }
  },
  setup(props) {
    const count = ref(0);

    onMounted(() => {
      const startTime = Date.now();
      const endTime = startTime + props.duration;

      const updateCount = () => {
        const now = Date.now();
        const progress = Math.min(1, (now - startTime) / props.duration);

        count.value = Math.floor(progress * props.endValue);

        if (now < endTime) {
          requestAnimationFrame(updateCount);
        } else {
          count.value = props.endValue;
        }
      };

      requestAnimationFrame(updateCount);
    });

    return { count };
  },
  render() {
    return h('span', this.count);
  }
});

// 页面滚动动画
onMounted(() => {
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
</script>

<style scoped>
/* 主色调 */
.bg-primary {
  background-color: var(--primary-color);
}

.bg-secondary {
  background-color: var(--secondary-color);
}

.text-primary {
  color: var(--primary-color);
}

/* 英雄区按钮 */
.hero-btn {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  transition: all 0.3s;
}

.hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.hero-btn-outline {
  border-color: white;
  color: white;
  transition: all 0.3s;
}

.hero-btn-outline:hover {
  background-color: white;
  color: var(--primary-color);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

/* 案例轮播 */
.case-image {
  height: 400px;
}

/* 渐入动画 */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate-on-scroll.animated {
  opacity: 1;
  transform: translateY(0);
}

/* 部分标题样式 */
.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--heading-color);
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
  padding-bottom: 10px;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 80px;
  height: 3px;
  background-color: var(--primary-color);
}

/* 轮播图切换按钮样式 */
:deep(.ant-carousel .slick-dots li button) {
  background: #333;
  opacity: 0.4;
}

:deep(.ant-carousel .slick-dots li.slick-active button) {
  background: #333;
  opacity: 0.8;
}

:deep(.ant-carousel .slick-dots-bottom) {
  bottom: -30px;
}

/* 图标样式 */
.contact-icon,
.social-links .w-12 {
  position: relative;
}

.contact-icon .anticon,
.social-links .anticon {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #FFFFFF;
}

/* 确保图标颜色正确显示 */
:deep(.anticon) {
  color: #FFFFFF;
  fill: currentColor;
  display: inline-flex;
}

/* 为什么选择我们区块的图标样式 */
.feature-icon .anticon {
  color: currentColor;
  display: inline-flex;
  justify-content: center;
  align-items: center;
}

.feature-icon.bg-blue-50 .anticon {
  color: var(--primary-color);
}

.feature-icon.bg-green-50 .anticon {
  color: var(--success-color);
}

.feature-icon.bg-purple-50 .anticon {
  color: #722ed1;
}

.feature-icon.bg-red-50 .anticon {
  color: var(--error-color);
}

/* 合作伙伴无缝滚动 */
.partner-scroll-container {
  overflow: hidden;
}

.partner-scroll {
  width: max-content;
}

.partner-scroll.scroll-left {
  animation: scrollLeft 30s linear infinite;
}

.partner-scroll.scroll-right {
  animation: scrollRight 35s linear infinite;
}

@keyframes scrollLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes scrollRight {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

.partner-scroll:hover {
  animation-play-state: paused;
}
</style>
