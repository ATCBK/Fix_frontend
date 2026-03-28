<template>
  <div class="forgot-password-form">
    <h2 class="text-2xl font-bold mb-2">找回密码</h2>
    <p class="text-gray-600 mb-6">请填写以下信息来重设您的密码</p>

    <a-form :model="formState" @finish="handleResetPassword" layout="vertical" :validate-messages="validateMessages"
      ref="formRef">
      <!-- 手机号 -->
      <a-form-item name="phone" label="手机号"
        :rules="[{ required: true, pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]">
        <a-input-group compact>
          <a-input v-model:value="formState.phone" placeholder="请输入手机号" size="large" :prefix="h(PhoneOutlined)"
            style="width: calc(100% - 130px)" />
          <a-button size="large" type="primary" :disabled="countdown > 0" @click="sendVerificationCode"
            :loading="sendingCode" style="width: 130px">
            {{ countdown > 0 ? `${countdown}秒后重试` : '获取验证码' }}
          </a-button>
        </a-input-group>
      </a-form-item>

      <!-- 验证码 -->
      <a-form-item name="verificationCode" label="验证码" :rules="[{ required: true, len: 6, message: '请输入6位验证码' }]">
        <a-input v-model:value="formState.verificationCode" placeholder="请输入手机验证码" size="large"
          :prefix="h(SafetyOutlined)" />
      </a-form-item>

      <!-- 新密码 -->
      <a-form-item name="newPassword" label="新密码" :rules="[
        { required: true, message: '请输入新密码' },
        { validator: validatePassword }
      ]">
        <a-input-password v-model:value="formState.newPassword" placeholder="请输入新密码" size="large"
          :prefix="h(LockOutlined)" />
      </a-form-item>

      <!-- 确认密码 -->
      <a-form-item name="confirmPassword" label="确认密码" :rules="[
        { required: true },
        { validator: validateConfirmPassword }
      ]">
        <a-input-password v-model:value="formState.confirmPassword" placeholder="请再次输入新密码" size="large"
          :prefix="h(LockOutlined)" />
      </a-form-item>

      <!-- 提交按钮 -->
      <a-form-item>
        <a-button type="primary" html-type="submit" class="w-full" size="large" :loading="loading">
          重置密码
        </a-button>
      </a-form-item>

      <!-- 返回登录 -->
      <div class="text-center mt-6">
        <p class="text-gray-600">
          记起密码了?
          <router-link to="/auth/login" class="text-primary font-medium hover:text-primary-dark transition-colors">
            返回登录
          </router-link>
        </p>
      </div>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, h, onUnmounted } from 'vue';
import { PhoneOutlined, LockOutlined, SafetyOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import type { FormInstance } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import { useUserStore, Result } from '../../store/userStore';

// 表单状态
interface FormState {
  phone: string;
  verificationCode: string;
  newPassword: string;
  confirmPassword: string;
}

const formState = reactive<FormState>({
  phone: '',
  verificationCode: '',
  newPassword: '',
  confirmPassword: ''
});

// 状态控制
const loading = ref(false);
const sendingCode = ref(false);
const countdown = ref(0);
const router = useRouter();
const userStore = useUserStore();
const formRef = ref<FormInstance>();
let countdownTimer: NodeJS.Timeout | null = null;

// 表单验证消息
const validateMessages = {
  required: '${label}不能为空',
  string: {
    min: '${label}至少为${min}个字符',
    max: '${label}最多为${max}个字符',
    len: '${label}必须是${len}位字符',
  },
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

// 确认密码验证
const validateConfirmPassword = async (_rule: any, value: string) => {
  if (value !== formState.newPassword) {
    return Promise.reject('两次输入的密码不一致');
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
    // 调用store方法发送验证码
    const result = await userStore.sendVerificationCode(formState.phone, false);

    if (result.success) {
      message.success('验证码已发送到您的手机');
      startCountdown();
    } else {
      message.error(result.msg || userStore.error || '发送验证码失败，请稍后再试');
    }
  } catch (error: any) {
    // 显示后端返回的错误信息，而不是HTTP状态码
    message.error(error.message || '发送验证码失败，请稍后再试');
  } finally {
    sendingCode.value = false;
  }
};

// 开始倒计时
const startCountdown = () => {
  countdown.value = 60;

  if (countdownTimer) {
    clearInterval(countdownTimer);
  }

  countdownTimer = setInterval(() => {
    countdown.value--;

    if (countdown.value <= 0) {
      clearInterval(countdownTimer as NodeJS.Timeout);
      countdownTimer = null;
    }
  }, 1000);
};

// 重置密码
const handleResetPassword = async () => {
  loading.value = true;

  try {
    // 调用userStore的重置密码方法
    const result = await userStore.resetPassword({
      phone: formState.phone,
      code: formState.verificationCode,
      newPassword: formState.newPassword
    });

    // 检查业务逻辑是否成功
    if (result.success) {
      message.success('密码重置成功，请使用新密码登录');

      // 重置成功，跳转回登录页
      setTimeout(() => {
        router.push({ path: '/auth/login' });
      }, 1500);
    } else {
      message.error(result.msg || userStore.error || '重置密码失败，请重试');
    }
  } catch (error: any) {
    // 显示后端返回的错误信息，而不是HTTP状态码
    message.error(error.message || '重置密码失败，请稍后再试');
  } finally {
    loading.value = false;
  }
};

// 组件销毁时清除定时器
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
});
</script>

<style scoped>
.text-primary {
  color: var(--primary-color);
}

.hover\:text-primary:hover {
  color: var(--primary-color);
}

.forgot-password-form {
  animation-duration: 0.2s;
}

</style>