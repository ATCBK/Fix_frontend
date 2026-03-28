<template>
  <div class="login-form">
    <h2 class="text-2xl font-bold mb-2">欢迎回来</h2>
    <p class="text-gray-600 mb-6">登录您的账户，探索AI赋能解决方案</p>

    <a-form :model="formState" @finish="onFinish" layout="vertical" :validate-messages="validateMessages">
      <!-- 手机号 -->
      <a-form-item name="phone" label="手机号"
        :rules="[{ required: true, pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]">
        <a-input v-model:value="formState.phone" placeholder="请输入手机号" size="large" :prefix="h(UserOutlined)" />
      </a-form-item>

      <!-- 密码 -->
      <a-form-item name="password" label="密码" :rules="[
        { required: true, message: '请输入密码' },
        { validator: validatePassword }
      ]">
        <a-input-password v-model:value="formState.password" placeholder="请输入密码" size="large"
          :prefix="h(LockOutlined)" />
      </a-form-item>

      <!-- 记住我和忘记密码 -->
      <div class="flex justify-between mb-6">
        <a-checkbox v-model:checked="formState.remember">记住我</a-checkbox>
        <router-link to="/auth/forgot-password" class="text-primary hover:text-primary-dark transition-colors">
          忘记密码?
        </router-link>
      </div>

      <!-- 提交按钮 -->
      <a-form-item>
        <a-button type="primary" html-type="submit" class="w-full" size="large" :loading="loading">
          登录
        </a-button>
      </a-form-item>

      <!-- 注册链接 -->
      <div class="text-center mt-6">
        <p class="text-gray-600">
          还没有账户?
          <router-link to="/auth/register" class="text-primary font-medium hover:text-primary-dark transition-colors">
            立即注册
          </router-link>
        </p>
      </div>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, h, onMounted } from 'vue';
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import { useUserStore, Result } from '../../store/userStore';

// 表单状态
interface FormState {
  phone: string;
  password: string;
  remember: boolean;
}

const formState = reactive<FormState>({
  phone: '',
  password: '',
  remember: false
});

// 组件挂载时检查是否有保存的token
onMounted(() => {
  // 如果localStorage中有token，说明之前勾选过"记住我"
  formState.remember = !!localStorage.getItem('user-token');
});

// 表单验证消息
const validateMessages = {
  required: '${label}不能为空',
  string: {
    min: '${label}至少为${min}个字符',
  },
};

// 状态管理
const userStore = useUserStore();
const router = useRouter();
const loading = ref(false);

// 提交表单
const onFinish = async (values: FormState) => {
  loading.value = true;

  try {
    const result = await userStore.login({
      phone: formState.phone,
      password: formState.password,
      remember: formState.remember
    });

    if (result.success) {
      message.success('登录成功');
      // 登录成功后跳转到首页
      router.push({ path: '/' });
    } else {
      // 直接显示API返回的错误信息
      message.error(result.msg || userStore.error || '登录失败，请检查您的凭据');
    }
  } catch (error: any) {
    // 显示后端返回的错误信息，而不是HTTP状态码
    message.error(error.message || '登录过程中出现错误，请稍后再试');
    console.error('登录错误:', error);
  } finally {
    loading.value = false;
  }
};

// 密码验证
const validatePassword = async (_rule: any, value: string) => {
  if (value.length < 8 || value.length > 32) {
    return Promise.reject('密码长度必须为8-32位');
  }
  return Promise.resolve();
};
</script>

<style scoped>
.text-primary {
  color: var(--primary-color);
}

.hover\:text-primary-dark:hover {
  color: #0066cc;
}

.login-form {
  animation-duration: 0.2s;
}

</style>