<template>
    <div class="inline">
        <!-- 用户协议按钮 -->
        <span class="text-primary hover:underline cursor-pointer inline-flex items-center" @click="openAgreementModal"
            :class="{ 'font-semibold': hasRead }">
            <span>用户协议</span>
            <check-circle-outlined v-if="hasRead" class="text-green-500 ml-1" :style="{ fontSize: '14px' }" />
        </span>

        <!-- 用户协议弹窗 -->
        <teleport to="body">
            <div v-show="showAgreementModal" class="fixed inset-0 z-50 flex items-center justify-center">
                <!-- 背景遮罩 -->
                <div class="absolute inset-0 bg-black bg-opacity-50" @click="closeAgreementModal"></div>
                <!-- 协议内容容器 -->
                <div class="bg-white p-6 rounded-lg shadow-xl z-10 max-w-2xl w-full mx-4 transform transition-all duration-300 max-h-[90vh] overflow-y-auto"
                    :class="showAgreementModal ? 'scale-100 opacity-100' : 'scale-95 opacity-0'">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-gray-800">用户协议</h3>
                        <button @click="closeAgreementModal" class="text-gray-500 hover:text-gray-700">
                            <CloseOutlined :style="{ fontSize: '18px' }" />
                        </button>
                    </div>
                    <div class="agreement-content" ref="contentRef">
                        <h1 class="text-2xl font-bold mb-4">用户协议</h1>
                        <p class="mb-4"><i class="font-italic">云梦智联</i>（以下简称"我们"）依据本协议为用户（以下简称"你"）提供<i
                                class="font-italic">云梦智联官网</i>服务。本协议对你和我们均具有法律约束力。</p>

                        <h4 class="text-lg font-semibold mt-6 mb-2">一、本服务的功能</h4>
                        <p class="mb-4">你可以使用本服务介绍云梦智联。</p>

                        <h4 class="text-lg font-semibold mt-6 mb-2">二、责任范围及限制</h4>
                        <p class="mb-4">你使用本服务得到的结果仅供参考，实际情况以官方为准。</p>

                        <h4 class="text-lg font-semibold mt-6 mb-2">三、隐私保护</h4>
                        <p class="mb-4">我们重视对你隐私的保护，你的个人隐私信息将根据《隐私政策》受到保护与规范，详情请参阅《隐私政策》。</p>

                        <h4 class="text-lg font-semibold mt-6 mb-2">四、其他条款</h4>
                        <p class="mb-4">4.1 本协议所有条款的标题仅为阅读方便，本身并无实际涵义，不能作为本协议涵义解释的依据。</p>
                        <p class="mb-4">4.2 本协议条款无论因何种原因部分无效或不可执行，其余条款仍有效，对双方具有约束力。</p>
                    </div>

                    <div class="flex justify-center mt-6">
                        <a-button type="primary" @click="markAsRead">我已阅读并理解</a-button>
                    </div>
                </div>
            </div>
        </teleport>
    </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { CloseOutlined, CheckCircleOutlined } from '@ant-design/icons-vue';

// 定义事件
const emit = defineEmits(['update:hasRead']);

// 用户协议弹窗控制
const showAgreementModal = ref(false);
const hasRead = ref(false);
const contentRef = ref<HTMLElement | null>(null);
const hasScrolledToBottom = ref(false);

// 打开协议模态框
const openAgreementModal = () => {
    showAgreementModal.value = true;
    hasScrolledToBottom.value = false;
};

// 关闭协议模态框
const closeAgreementModal = () => {
    showAgreementModal.value = false;
};

// 标记为已读
const markAsRead = () => {
    hasRead.value = true;
    emit('update:hasRead', true);
    closeAgreementModal();
};

// 监听滚动事件，检查是否已滚动到底部
const handleScroll = () => {
    if (!contentRef.value) return;

    const element = contentRef.value;
    const isAtBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50; // 50px的容差

    if (isAtBottom) {
        hasScrolledToBottom.value = true;
    }
};

// 控制页面滚动
watch(showAgreementModal, (newValue) => {
    if (newValue) {
        // 弹窗打开时禁用滚动
        document.body.style.overflow = 'hidden';

        // 添加滚动监听
        setTimeout(() => {
            if (contentRef.value) {
                contentRef.value.addEventListener('scroll', handleScroll);
            }
        }, 100);
    } else {
        // 弹窗关闭时恢复滚动
        document.body.style.overflow = '';

        // 移除滚动监听
        if (contentRef.value) {
            contentRef.value.removeEventListener('scroll', handleScroll);
        }
    }
});

// 组件卸载时移除事件监听
onUnmounted(() => {
    if (contentRef.value) {
        contentRef.value.removeEventListener('scroll', handleScroll);
    }
});
</script>

<style scoped>
.agreement-content {
    line-height: 1.6;
    color: #333;
    max-height: 50vh;
    overflow-y: auto;
    padding-right: 10px;
}

.agreement-content h1 {
    color: #1890ff;
}

.agreement-content h4 {
    color: #333;
    border-bottom: 1px solid #eee;
    padding-bottom: 8px;
}

.agreement-content p {
    margin-bottom: 16px;
}

.font-italic {
    font-style: italic;
}

.text-primary {
    color: var(--primary-color);
}

/* 确保图标与文字垂直居中对齐 */
.inline-flex {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
}

/* 自定义滚动条样式 */
.agreement-content::-webkit-scrollbar {
    width: 6px;
}

.agreement-content::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
}

.agreement-content::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
}

.agreement-content::-webkit-scrollbar-thumb:hover {
    background: #555;
}
</style>