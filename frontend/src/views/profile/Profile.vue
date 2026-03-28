<template>
    <div class="profile-container container mx-auto px-4 py-8">
        <!-- 页面标题 -->
        <div class="mb-8">
            <h1 class="text-2xl font-bold mb-2">个人中心</h1>
            <div class="h-1 w-20 bg-primary"></div>
        </div>

        <a-spin :spinning="loading">
            <a-row :gutter="[24, 24]">
                <!-- 左侧：用户头像和基本信息卡片 -->
                <a-col :xs="24" :md="8">
                    <a-card class="profile-card shadow-sm">
                        <div class="flex flex-col items-center">
                            <!-- 头像显示 -->
                            <a-avatar :src="userInfo?.avatar" :size="120" class="mb-4">
                                {{ userInfo?.username?.charAt(0).toUpperCase() || 'U' }}
                            </a-avatar>

                            <!-- 头像上传按钮 -->
                            <a-upload v-model:file-list="fileList" :show-upload-list="false"
                                :customRequest="handleAvatarUpload" :before-upload="beforeAvatarUpload" name="avatar"
                                action="">
                                <a-button type="primary" size="small" class="mb-4 upload-btn">
                                    <camera-outlined class="align-middle mr-1" />
                                    <span class="align-middle">更换头像</span>
                                </a-button>
                            </a-upload>

                            <!-- 用户名 -->
                            <h2 class="text-xl font-semibold mb-1">{{ userInfo?.username }}</h2>

                            <!-- 用户角色 -->
                            <p class="text-gray-500 mb-4">
                                <a-tag :color="userInfo?.role === 'admin' ? 'blue' : 'green'">
                                    {{ userInfo?.role === 'admin' ? '管理员' : '普通用户' }}
                                </a-tag>
                            </p>

                            <!-- 用户基本信息 -->
                            <div class="w-full">
                                <div class="info-item flex justify-between py-2 border-b">
                                    <span class="text-gray-500">手机号</span>
                                    <span>{{ formatPhone(userInfo?.phone) }}</span>
                                </div>
                            </div>
                        </div>
                    </a-card>
                </a-col>

                <!-- 右侧：修改信息表单 -->
                <a-col :xs="24" :md="16">
                    <!-- 基本信息修改卡片 -->
                    <a-card class="mb-6 shadow-sm" title="基本信息">
                        <a-form :model="profileForm" :rules="profileRules" ref="profileFormRef" layout="vertical">
                            <a-form-item name="username" label="用户名">
                                <a-input v-model:value="profileForm.username" placeholder="请输入用户名" />
                            </a-form-item>

                            <a-form-item name="phone" label="手机号">
                                <a-input :value="userInfo?.phone" disabled />
                                <template #extra>
                                    <span class="text-gray-500">手机号不可修改</span>
                                </template>
                            </a-form-item>

                            <a-form-item>
                                <a-button type="primary" @click="updateProfileInfo" :loading="updating"
                                    :disabled="!isProfileChanged">
                                    保存基本信息
                                </a-button>
                            </a-form-item>
                        </a-form>
                    </a-card>

                    <!-- 修改密码卡片 -->
                    <a-card class="shadow-sm" title="修改密码">
                        <a-form :model="passwordForm" :rules="passwordRules" ref="passwordFormRef" layout="vertical">
                            <a-form-item name="oldPassword" label="当前密码">
                                <a-input-password v-model:value="passwordForm.oldPassword" placeholder="请输入当前密码" />
                            </a-form-item>

                            <a-form-item name="newPassword" label="新密码">
                                <a-input-password v-model:value="passwordForm.newPassword" placeholder="请输入新密码" />
                                <template #extra>
                                    <span class="text-gray-500 text-sm">密码长度8-32位，必须包含字母和数字</span>
                                </template>
                            </a-form-item>

                            <a-form-item name="confirmPassword" label="确认新密码">
                                <a-input-password v-model:value="passwordForm.confirmPassword" placeholder="请再次输入新密码" />
                            </a-form-item>

                            <a-form-item>
                                <a-button type="primary" @click="updatePassword" :loading="updatingPassword"
                                    :disabled="!isPasswordFormValid">
                                    修改密码
                                </a-button>
                            </a-form-item>
                        </a-form>
                    </a-card>
                </a-col>
            </a-row>
        </a-spin>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { useUserStore, UserInfo } from '../../store/userStore';
import { message } from 'ant-design-vue';
import { userAPI } from '../../api';
import { CameraOutlined, CheckOutlined, InfoCircleOutlined } from '@ant-design/icons-vue';
import type { FormInstance, UploadProps } from 'ant-design-vue';
import type { Rule } from 'ant-design-vue/es/form';
import { useRouter } from 'vue-router';

// 获取用户store
const userStore = useUserStore();
// 获取路由
const router = useRouter();

// 页面加载状态
const loading = ref(false);
const updating = ref(false);
const updatingPassword = ref(false);

// 用户信息
const userInfo = ref<UserInfo | null>(null);

// 文件上传相关
const fileList = ref<any[]>([]);

// 表单引用
const profileFormRef = ref<FormInstance>();
const passwordFormRef = ref<FormInstance>();

// 个人信息表单数据
const profileForm = reactive({
    username: '',
});

// 密码表单数据
const passwordForm = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
});

// 个人信息表单校验规则
const profileRules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 2, max: 20, message: '用户名长度应为2-20个字符', trigger: 'blur' }
    ]
};

// 密码表单校验规则
const passwordRules = {
    oldPassword: [
        { required: true, message: '请输入当前密码', trigger: 'blur' }
    ],
    newPassword: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        {
            validator: (rule: Rule, value: string) => {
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
            },
            trigger: 'blur'
        }
    ],
    confirmPassword: [
        { required: true, message: '请确认新密码', trigger: 'blur' },
        {
            validator: (rule: Rule, value: string) => {
                if (value !== passwordForm.newPassword) {
                    return Promise.reject('两次输入的密码不一致');
                }
                return Promise.resolve();
            },
            trigger: 'blur'
        }
    ]
};

// 格式化手机号为 138****8000
const formatPhone = (phone?: string) => {
    if (!phone) return '';
    return phone;
};

// 判断个人信息是否已修改
const isProfileChanged = computed(() => {
    if (!userInfo.value) return false;
    return profileForm.username !== userInfo.value.username;
});

// 判断密码表单是否有效
const isPasswordFormValid = computed(() => {
    // 检查所有字段是否已填写且符合要求
    const { oldPassword, newPassword, confirmPassword } = passwordForm;

    // 当前密码不能为空
    const isOldPasswordValid = oldPassword.length > 0;

    // 新密码验证：长度8-32位，且同时包含字母和数字
    const isNewPasswordLengthValid = newPassword.length >= 8 && newPassword.length <= 32;
    const hasLetter = /[a-zA-Z]/.test(newPassword);
    const hasNumber = /[0-9]/.test(newPassword);
    const isNewPasswordValid = isNewPasswordLengthValid && hasLetter && hasNumber;

    // 确认密码必须与新密码一致
    const isPasswordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;

    // 新密码不能与当前密码相同
    const isPasswordChanged = newPassword !== oldPassword;

    // 所有条件都满足时表单有效
    return isOldPasswordValid && isNewPasswordValid && isPasswordsMatch && isPasswordChanged;
});

// 获取用户信息
const fetchUserInfo = async () => {
    loading.value = true;
    try {
        const userInfoData = await userStore.getUserInfo();
        if (userInfoData) {
            userInfo.value = userInfoData;
            // 初始化表单数据
            profileForm.username = userInfoData.username;
        }
    } catch (error: any) {
        console.error('获取用户信息失败', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '获取用户信息失败');
    } finally {
        loading.value = false;
    }
};

// 上传头像前的验证
const beforeAvatarUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
        message.error('只能上传 JPG/PNG 格式的图片!');
        return false;
    }

    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
        message.error('图片大小不能超过 2MB!');
        return false;
    }

    return true;
};

// 处理头像上传
const handleAvatarUpload = async (options: any) => {
    const { file } = options;
    updating.value = true;

    try {
        // 使用userStore上传头像
        const result = await userStore.uploadAvatar(file);

        if (result.success) {
            message.success('头像上传成功');
            // 刷新整个页面
            window.location.reload();
        } else {
            message.error(result.msg || '头像上传失败');
            // 头像上传失败时仍然需要刷新用户信息
            await fetchUserInfo();
        }
    } catch (error: any) {
        console.error('头像上传失败', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '头像上传失败，请稍后重试');
        // 发生错误时仍然需要刷新用户信息
        await fetchUserInfo();
    } finally {
        updating.value = false;
    }
};

// 更新个人信息
const updateProfileInfo = async () => {
    try {
        await profileFormRef.value?.validate();

        updating.value = true;
        const success = await userStore.updateUserProfile({
            username: profileForm.username
        });

        if (success) {
            message.success('个人信息更新成功');
        } else {
            message.error('个人信息更新失败');
        }
    } catch (error: any) {
        console.error('表单验证失败', error);
        // 表单验证失败时显示错误消息
        message.error(error.message || '表单验证失败');
    } finally {
        updating.value = false;
        // 无论成功失败都重新获取用户信息
        await fetchUserInfo();
    }
};

// 更新密码
const updatePassword = async () => {
    try {
        await passwordFormRef.value?.validate();

        updatingPassword.value = true;

        // 使用userStore修改密码
        const result = await userStore.updatePassword({
            oldPassword: passwordForm.oldPassword,
            newPassword: passwordForm.newPassword
        });

        if (result.success) {
            message.success('密码修改成功，请重新登录');
            // 清空表单
            passwordForm.oldPassword = '';
            passwordForm.newPassword = '';
            passwordForm.confirmPassword = '';

            // 设置短暂延时，让用户看到成功提示
            setTimeout(() => {
                // 退出登录
                userStore.logout();
                // 跳转到登录页面
                router.push('/auth/login');
            }, 1500);
        } else {
            message.error(result.msg || '密码修改失败，请检查当前密码是否正确');
        }
    } catch (error: any) {
        console.error('表单验证失败', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '密码修改失败');
    } finally {
        updatingPassword.value = false;
    }
};

// 页面初始化
onMounted(async () => {
    await fetchUserInfo();
});
</script>

<style scoped>
.profile-card {
    overflow: hidden;
}

.upload-btn {
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>