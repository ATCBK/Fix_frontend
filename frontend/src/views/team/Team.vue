<template>
  <div class="team-container">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        class="text-4xl font-bold text-center mb-16 team-title md:text-4xl lg:text-4xl xl:text-5xl">
        创始团队
      </h1>

      <!-- 创始人部分 -->
      <section class="mb-20">
        <h2 class="text-3xl font-bold mb-8 text-center text-gradient sm:text-3xl md:text-3xl lg:text-3xl">创始人简介</h2>

        <div class="founder-card">
          <div class="flex flex-col lg:flex-row lg:items-start lg:gap-8">
            <!-- 照片区域 -->
            <div class="founder-photo-container w-full lg:w-auto lg:min-w-[300px] mb-10 lg:mb-0">
              <div class="avatar-bg founder-bg w-[180px] h-[230px] md:w-[200px] md:h-[260px] xl:w-[220px] xl:h-[280px]">
                <div class="avatar-img founder-img"></div>
                <div class="avatar-decoration"></div>
              </div>
              <h3 class="name text-2xl font-bold mt-4 md:text-2xl">何奕 He Yi</h3>
              <p class="role text-lg font-medium md:text-lg sm:text-base sm:mt-2">创始人/CEO/CTO - 新生代AI极客创业者，软件开发工程师</p>

              <!-- 徽标区域 -->
              <div class="badges mt-3 mb-6 md:mt-4 md:mb-6 lg:mb-4">
                <span class="badge text-xs md:text-sm p-1 md:p-2 sm:text-xs sm:p-1">中国新生代AI领域先锋创业者</span>
                <span class="badge text-xs md:text-sm p-1 md:p-2 sm:text-xs sm:p-1">云梦智联创始人兼CEO</span>

                <span class="badge text-xs md:text-sm p-1 md:p-2 sm:text-xs sm:p-1">AI算法与应用工程师</span>
              </div>
            </div>

            <!-- 简介内容 -->
            <div class="founder-intro-content p-0 lg:pl-8 lg:pt-2">
              <ul class="experience-list">
                <li
                  class="text-sm md:text-base lg:text-xl xl:text-[1.3rem] mb-4 md:mb-5 lg:mb-6 leading-relaxed lg:leading-8 xl:leading-[1.85]">
                  带领团队打造了如BatchMagic批量修图算法，DotLink点链知识索引算法，参与了Stable Diffusion知名LoRA majicMIX的训练微调等。</li>
                <li
                  class="text-sm md:text-base lg:text-xl xl:text-[1.3rem] mb-4 md:mb-5 lg:mb-6 leading-relaxed lg:leading-8 xl:leading-[1.85]">
                  曾与DayAI(知名海外AI原生CRM工具)实验室团队合作推荐算法开发，参与主导了云崽Bot、OneBot(双著名社区QQ机器人)，NewAPI(业内主流开源统一大模型API框架)，独自完成了智绘万象(云原生图片批量精修平台)、ChatXUE(早期跨平台AI
                  Agent通用平台)的开发、运营等工作。</li>
                <li
                  class="text-sm md:text-base lg:text-xl xl:text-[1.3rem] mb-4 md:mb-5 lg:mb-6 leading-relaxed lg:leading-8 xl:leading-[1.85]">
                  自建逆向站、企划独立站打标筛客，初步构建B端私域，进行工作流和软件开发定制，带领团队和奥克斯、湖南电商协会、武汉千际教育等多行业合作，做垂类细分Agent应用定制。</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 核心团队部分 -->
      <section>
        <h2 class="text-3xl font-bold mb-8 text-center text-gradient sm:text-3xl md:text-3xl">核心团队简介</h2>

        <div class="team-grid grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-2 xl:max-w-4xl xl:mx-auto">
          <!-- 成员1 - 钱炳辉 -->
          <div class="member-card">
            <div class="flex flex-col">
              <div class="photo-container mb-8 md:mb-8 lg:mb-0 lg:mx-auto lg:max-w-[280px]">
                <div
                  class="avatar-bg member2-bg w-[180px] h-[230px] md:w-[200px] md:h-[260px] xl:w-[220px] xl:h-[280px]">
                  <div class="avatar-img member2-img"></div>
                  <div class="avatar-decoration"></div>
                </div>
                <h3 class="name text-xl font-bold mt-4 sm:text-lg md:text-xl">钱炳辉 Qian Bing Hui</h3>
                <p class="role text-base font-medium sm:text-sm md:text-base">
                  技术骨干 - 前阿里云谷成员，字节跳动架构师，资深全栈工程师，云梦智联Agent架构师</p>

                <!-- 徽标区域 -->
                <div class="badges mt-3 mb-6 sm:mt-3 sm:mb-6 md:mt-4 md:mb-6">
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">云梦智联CTO兼Agent架构师</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">资深Agent应用技术专家</span>
                  <span class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">资深全栈工程师</span>


                </div>
              </div>

              <div class="intro-content p-0">
                <ul class="experience-list">
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    曾构建了微服务架构风险识别平台，高效完成供应商风险筛查预警，性能优化显著。独自完成了消息推送系统，开发分布式定时任务调度平台。</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    主导云梦智联云原生内网Agent架构，成功搭建基于分层决策架构的集群化智能体自迭代平台AnyCloud。</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 成员2 - 卢星龙 -->
          <div class="member-card">
            <div class="flex flex-col">
              <div class="photo-container mb-8 md:mb-8 lg:mb-0 lg:mx-auto lg:max-w-[280px]">
                <div
                  class="avatar-bg member3-bg w-[180px] h-[230px] md:w-[200px] md:h-[260px] xl:w-[220px] xl:h-[280px]">
                  <div class="avatar-img member3-img"></div>
                  <div class="avatar-decoration"></div>
                </div>
                <h3 class="name text-xl font-bold mt-4 sm:text-lg md:text-xl">卢星龙 Lu Xing Long</h3>
                <p class="role text-base font-medium sm:text-sm md:text-base">
                  COO - 上海大数据社研会青年理事会副理事长，周周黑客松上海主理人，华政AI协会会长</p>

                <!-- 徽标区域 -->
                <div class="badges mt-3 mb-6 sm:mt-3 sm:mb-6 md:mt-4 md:mb-6">
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">云梦智联"AI+法律"方向负责人</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">大数据社研会副理事长</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">周周黑客松上海主理人</span>

                </div>
              </div>

              <div class="intro-content p-0">
                <ul class="experience-list">
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    带领团队构建了AI法务一站式信息生产平台，"神笔"AI学习赋能工具，主攻"AI+法律"、"AI+教育"等垂类领域</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    主导云梦智联AnyCloud云原生自动化数字员工平台法律方向设计，基于华东政法法律团队做针对性AI法律幻觉处理研究。</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 技术顾问团队部分 -->
      <section class="mt-20">
        <h2 class="text-3xl font-bold mb-8 text-center text-gradient sm:text-3xl md:text-3xl">技术顾问团队</h2>

        <div class="team-grid grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-2 xl:max-w-4xl xl:mx-auto">
          <!-- 成员1 - 高奇琦 -->
          <div class="member-card">
            <div class="flex flex-col">
              <div class="photo-container mb-8 md:mb-8 lg:mb-0 lg:mx-auto lg:max-w-[280px]">
                <div
                  class="avatar-bg member1-bg w-[180px] h-[230px] md:w-[200px] md:h-[260px] xl:w-[220px] xl:h-[280px]">
                  <div class="avatar-img member1-img"></div>
                  <div class="avatar-decoration"></div>
                </div>
                <h3 class="name text-xl font-bold mt-4 sm:text-lg md:text-xl">高奇琦 Gao Qi Qi</h3>
                <p class="role text-base font-medium sm:text-sm md:text-base">
                  上海市大数据社会应用研究会副会长、秘书长，复旦大学国际关系学院教授，博士生导师</p>

                <!-- 徽标区域 -->
                <div class="badges mt-3 mb-6 sm:mt-3 sm:mb-6 md:mt-4 md:mb-6">
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">人工智能与大数据资深专家</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">AnyCloud技术与战略顾问</span>

                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">高校工科研究会副院长</span>

                </div>
              </div>

              <div class="intro-content p-0">
                <ul class="experience-list">
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    主持国家社科基金重点项目等多项国家级、省部级课题，并参与财政部与世界银行的指数对话项目。</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    出版人工智能领域专著3部，发表论文100余篇（含SSCI、CSSCI），部分成果获《人民日报》等权威引用。</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    2016年赴澳大利亚悉尼大学访学，并曾赴加拿大、俄罗斯、瑞典等多国高校进行学术交流。</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    研究领域聚焦人工智能与国家治理、大数据政治学，探索智能社会中的制度创新与全球治理。</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 成员2 - 张琳 -->
          <div class="member-card">
            <div class="flex flex-col">
              <div class="photo-container mb-8 md:mb-8 lg:mb-0 lg:mx-auto lg:max-w-[280px]">
                <div
                  class="avatar-bg member4-bg w-[180px] h-[230px] md:w-[200px] md:h-[260px] xl:w-[220px] xl:h-[280px]">
                  <div class="avatar-img member4-img"></div>
                  <div class="avatar-decoration"></div>
                </div>
                <h3 class="name text-xl font-bold mt-4 sm:text-lg md:text-xl">张琳 Zhang Lin</h3>
                <p class="role text-base font-medium sm:text-sm md:text-base">
                  上海海事大学信工副教授，资深海归人工智能科研人才，AnyCloud Agent微调设计指导</p>

                <!-- 徽标区域 -->
                <div class="badges mt-3 mb-6 sm:mt-3 sm:mb-6 md:mt-4 md:mb-6">
                  <span class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">AnyCloud
                    Agent微调设计指导</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">资深海归人工智能科研人才</span>
                  <span
                    class="badge text-xs p-1 sm:text-[0.7rem] sm:p-[0.2rem_0.6rem] md:text-sm md:p-2">上海海事大学信工副教授</span>


                </div>
              </div>

              <div class="intro-content p-0">
                <ul class="experience-list">
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    主持或参与国家级、省部级多项纵向课题研究，以及监控指挥平台内外网建设等多项横向科研项目。</li>
                  <li class="text-sm leading-6 mb-3 sm:text-[0.9rem] sm:mb-3 md:text-base md:mb-4 lg:text-[1.05rem]">
                    发表论文50余篇，授权发明专利5项，实用新型5项，软件著作权5项，聚焦于大数据信息化技术，人工智能（自然语言处理）应用。</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
</script>

<style scoped>
.team-container {
  background: linear-gradient(to bottom, #f9fafb, #f0f2f5);
  min-height: calc(100vh - 64px);
  overflow-x: hidden;
  position: relative;
}

.team-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 400px;
  background: radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.08), transparent 70%);
  z-index: 0;
}

.team-title {
  background: linear-gradient(120deg, #2c3e50, #4a6fa5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-top: 2rem;
  position: relative;
}

.text-gradient {
  background: linear-gradient(90deg, #2563eb, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.founder-card,
.member-card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.founder-card::after,
.member-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 150px;
  height: 150px;
  background: radial-gradient(circle at 100% 0%, rgba(59, 130, 246, 0.1), transparent 70%);
  z-index: -1;
}

.avatar-bg {
  border-radius: 16px;
  margin: 0 auto;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  z-index: 2;
  background: white;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.avatar-bg:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 16px 30px rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.4);
}

.avatar-bg:hover .avatar-decoration {
  opacity: 0.9;
  transform: scale(1.1);
}

/* 不同人物的背景装饰 - 改为顶部和底部的装饰条 */
.founder-bg::before,
.member1-bg::before,
.member2-bg::before,
.member3-bg::before,
.member4-bg::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 0px;
  z-index: 4;
}

.founder-bg::after,
.member1-bg::after,
.member2-bg::after,
.member3-bg::after,
.member4-bg::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 0px;
  z-index: 4;
}

/* 图片样式定义 */
.avatar-img {
  width: 95%;
  height: 100%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
  border-radius: 0;
}

/* 各成员的照片 */
.founder-img {
  background-image: url('@/assets/images/team/HeYi.png');
  background-position: center;
  background-size: cover;
}

.member1-img {
  background-image: url('@/assets/images/team/GaoQiQi.png');
  background-position: center;
  background-size: cover;
}

.member2-img {
  background-image: url('@/assets/images/team/QianBingHui.png');
  background-position: center;
  background-size: cover;
}

.member3-img {
  background-image: url('@/assets/images/team/LuXingLong.png');
  background-position: center;
  background-size: cover;
}

.member4-img {
  background-image: url('@/assets/images/team/ZhangLin.png');
  background-position: center;
  background-size: cover;
}

.avatar-bg:hover .avatar-img {
  filter: brightness(1.05);
}

/* 装饰性元素 - 简化装饰元素 */
.avatar-decoration {
  position: absolute;
  z-index: 1;
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  opacity: 0.5;
  pointer-events: none;
}

.founder-bg .avatar-decoration {
  background: radial-gradient(circle at 50% 50%, rgba(165, 180, 252, 0.3), transparent 70%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.member1-bg .avatar-decoration {
  background: radial-gradient(circle at 50% 50%, rgba(147, 197, 253, 0.3), transparent 70%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.member2-bg .avatar-decoration {
  background: radial-gradient(circle at 50% 50%, rgba(147, 197, 253, 0.3), transparent 70%);
  width: 100%;
  height: 100%;
}

.member3-bg .avatar-decoration {
  background: radial-gradient(circle at 50% 50%, rgba(165, 180, 252, 0.3), transparent 70%);
  width: 100%;
  height: 100%;
}

.member4-bg .avatar-decoration {
  background: radial-gradient(circle at 50% 50%, rgba(196, 181, 253, 0.3), transparent 70%);
  width: 100%;
  height: 100%;
}

.photo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
}

.name {
  margin-top: 1.5rem;
  color: #1e40af;
  position: relative;
  display: inline-block;
}

.name::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, transparent);
  border-radius: 2px;
}

.role {
  color: #4b5563;
  margin-top: 0.75rem;
  max-width: 300px;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}

.badge {
  background: linear-gradient(135deg, #3b82f6, #1e40af);
  color: white;
  border-radius: 9999px;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
  transition: all 0.2s ease;
}

.badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
}

.experience-list {
  list-style-type: none;
  padding-left: 0;
}

.experience-list li {
  position: relative;
  padding-left: 1.5rem;
  color: #4b5563;
}

.experience-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5rem;
  width: 0.5rem;
  height: 0.5rem;
  background-color: #3b82f6;
  border-radius: 50%;
}
</style>