<template>
  <div class="register-form">
    <h2 class="text-2xl font-bold mb-2">创建账户</h2>
    <p class="text-gray-600 mb-6">加入云梦智联，体验AI赋能解决方案的无限可能</p>

    <a-form :model="formState" @finish="onFinish" layout="vertical" :validate-messages="validateMessages" ref="formRef">
      <!-- 用户名 -->
      <a-form-item name="username" label="用户名" :rules="[
        { required: true, message: '请输入用户名' },
        { validator: validateUsername }
      ]">
        <a-input v-model:value="formState.username" placeholder="请输入用户名" size="large" :prefix="h(UserOutlined)" />
      </a-form-item>

      <!-- 手机号 -->
      <a-form-item name="phone" label="手机号"
        :rules="[{ required: true, pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]">
        <a-input-group compact>
          <a-input v-model:value="formState.phone" placeholder="请输入手机号" size="large" :prefix="h(PhoneOutlined)"
            style="width: calc(100% - 130px)" />
          <a-button size="large" type="primary" :disabled="cooldown > 0" @click="sendVerificationCode"
            :loading="sendingCode" style="width: 130px">
            {{ cooldown > 0 ? `${cooldown}秒后重试` : '获取验证码' }}
          </a-button>
        </a-input-group>
      </a-form-item>

      <!-- 验证码 -->
      <a-form-item name="verificationCode" label="验证码" :rules="[{ required: true, len: 6, message: '请输入6位验证码' }]">
        <a-input v-model:value="formState.verificationCode" placeholder="请输入手机验证码" size="large"
          :prefix="h(SafetyOutlined)" />
      </a-form-item>

      <!-- 密码 -->
      <a-form-item name="password" label="密码" :rules="[
        { required: true, message: '请输入密码' },
        { validator: validatePassword }
      ]">
        <a-input-password v-model:value="formState.password" placeholder="请输入密码" size="large"
          :prefix="h(LockOutlined)" />
      </a-form-item>

      <!-- 确认密码 -->
      <a-form-item name="confirmPassword" label="确认密码" :rules="[
        { required: true },
        { validator: validateConfirmPassword }
      ]">
        <a-input-password v-model:value="formState.confirmPassword" placeholder="请再次输入密码" size="large"
          :prefix="h(LockOutlined)" />
      </a-form-item>

      <!-- 用户协议 -->
      <a-form-item name="agreement" :rules="[{ validator: validateAgreement }]" class="agreement-item">
        <a-checkbox v-model:checked="formState.agreement" :disabled="!userAgreementRead || !privacyPolicyRead"
          class="agreement-checkbox">
          我已阅读并同意
          <user-agreement @update:hasRead="onUserAgreementRead" />
          和
          <privacy-policy @update:hasRead="onPrivacyPolicyRead" />
        </a-checkbox>
        <div v-if="!userAgreementRead || !privacyPolicyRead" class="text-orange-500 text-xs mt-1 flex items-center">
          <InfoCircleOutlined class="mr-1" />
          <span>请先阅读并理解用户协议和隐私政策</span>
        </div>
      </a-form-item>

      <!-- 提交按钮 -->
      <a-form-item>
        <a-button type="primary" html-type="submit" class="w-full" size="large" :loading="loading">
          注册
        </a-button>
      </a-form-item>

      <!-- 登录链接 -->
      <div class="text-center mt-6">
        <p class="text-gray-600">
          已有账户?
          <router-link to="/auth/login" class="text-primary font-medium hover:text-primary-dark transition-colors">
            立即登录
          </router-link>
        </p>
      </div>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, h } from 'vue';
import { UserOutlined, LockOutlined, PhoneOutlined, SafetyOutlined, InfoCircleOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import type { FormInstance } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import { useUserStore, Result } from '../../store/userStore';
import UserAgreement from '@/components/common/UserAgreement.vue';
import PrivacyPolicy from '@/components/common/PrivacyPolicy.vue';

// 表单状态
interface FormState {
  username: string;
  phone: string;
  verificationCode: string;
  password: string;
  confirmPassword: string;
  agreement: boolean;
}

const formState = reactive<FormState>({
  username: '',
  phone: '',
  verificationCode: '',
  password: '',
  confirmPassword: '',
  agreement: false
});

// 协议阅读状态
const userAgreementRead = ref(false);
const privacyPolicyRead = ref(false);

const formRef = ref<FormInstance>();
const loading = ref(false);
const sendingCode = ref(false);
const cooldown = ref(0);

// 确认密码验证
const validateConfirmPassword = async (_rule: any, value: string) => {
  if (value !== formState.password) {
    return Promise.reject('两次输入的密码不一致');
  }
  return Promise.resolve();
};

// 用户协议验证
const validateAgreement = async (_rule: any, value: boolean) => {
  if (!value) {
    return Promise.reject('请阅读并同意用户协议和隐私政策');
  }
  return Promise.resolve();
};

// 发送验证码
const sendVerificationCode = async () => {
  // 验证手机号格式
  if (!formState.phone) {
    message.error('请先输入手机号');
    return;
  }

  const phoneRegex = /^1[3-9]\d{9}$/;
  if (!phoneRegex.test(formState.phone)) {
    message.error('请输入有效的手机号');
    return;
  }

  sendingCode.value = true;

  try {
    // 调用store中的发送验证码方法
    const result = await userStore.sendVerificationCode(formState.phone);

    if (result.success) {
      message.success('验证码已发送，请注意查收');

      // 开始倒计时
      cooldown.value = 60;
      const timer = setInterval(() => {
        cooldown.value--;
        if (cooldown.value <= 0) {
          clearInterval(timer);
        }
      }, 1000);
    } else {
      message.error(result.msg || userStore.error || '发送验证码失败，请稍后再试');
    }
  } catch (error: any) {
    // 显示后端返回的错误信息，而不是HTTP状态码
    message.error(error.message || '发送验证码失败，请稍后再试');
    console.error('发送验证码错误:', error);
  } finally {
    sendingCode.value = false;
  }
};

// 表单验证消息
const validateMessages = {
  required: '${label}不能为空',
  string: {
    min: '${label}至少为${min}个字符',
    max: '${label}最多为${max}个字符',
    len: '${label}必须是${len}位字符',
  },
};

// 状态管理
const userStore = useUserStore();
const router = useRouter();

// 用户名验证
const validateUsername = async (_rule: any, value: string) => {
  const usernameRegex = /^[a-zA-Z0-9_]{2,20}$/;
  if (!usernameRegex.test(value)) {
    return Promise.reject('用户名必须为2-20位字母、数字或下划线');
  }
  return Promise.resolve();
};

// 密码验证
const validatePassword = async (_rule: any, value: string) => {
  if (value.length < 8 || value.length > 32) {
    return Promise.reject('密码长度必须为8-32位');
  }

  // 检查是否同时包含字母和数字
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasNumber = /[0-9]/.test(value);

  if (!hasLetter || !hasNumber) {
    return Promise.reject('密码必须同时包含字母和数字');
  }

  return Promise.resolve();
};

// 用户协议已读状态更新
const onUserAgreementRead = () => {
  userAgreementRead.value = true;
};

// 隐私政策已读状态更新
const onPrivacyPolicyRead = () => {
  privacyPolicyRead.value = true;
};

// 提交表单
const onFinish = async (values: FormState) => {
  loading.value = true;

  try {
    const result = await userStore.register({
      username: values.username,
      phone: values.phone,
      verificationCode: values.verificationCode,
      password: values.password,
      confirmPassword: values.confirmPassword
    });

    if (result.success) {
      message.success('注册成功，请登录');
      router.push({ path: '/auth/login' });
    } else {
      message.error(result.msg || userStore.error || '注册失败，请稍后再试');
    }
  } catch (error: any) {
    // 显示后端返回的错误信息，而不是HTTP状态码
    message.error(error.message || '注册过程中出现错误，请稍后再试');
    console.error('注册错误:', error);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.text-primary {
  color: var(--primary-color);
}

.hover\:text-primary-dark:hover {
  color: #0066cc;
}

.register-form {
  animation-duration: 0.2s;
}

/* 用户协议复选框样式调整 */
.agreement-checkbox {
  display: flex;
  align-items: center;
  line-height: 1.5;
}

.agreement-checkbox :deep(.ant-checkbox) {
  top: 0;
}

.agreement-checkbox :deep(.ant-checkbox)+span {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding-inline-start: 8px;
}

/* 修复警告信息图标对齐问题 */
.text-orange-500.flex.items-center {
  line-height: 1;
}
</style>