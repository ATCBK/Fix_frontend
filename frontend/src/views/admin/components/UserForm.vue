<template>
    <a-modal :open="isOpen" :title="formMode === 'add' ? '添加用户' : '编辑用户'" @cancel="handleCancel" :maskClosable="false"
        :destroyOnClose="true" :confirmLoading="loading" :width="modalWidth">
        <a-form :model="formState" :rules="rules" ref="formRef" layout="vertical" :validate-messages="validateMessages">
            <!-- 用户名 -->
            <a-form-item name="username" label="用户名">
                <a-input v-model:value="formState.username" placeholder="请输入用户名" :maxLength="20" />
            </a-form-item>

            <!-- 手机号 -->
            <a-form-item name="phone" label="手机号">
                <a-input v-model:value="formState.phone" placeholder="请输入手机号" :maxLength="11" />
            </a-form-item>

            <!-- 密码 (新增时必填，编辑时选填) -->
            <a-form-item name="password" label="密码" :rules="[
                { required: formMode === 'add', message: '请输入密码' },
                { validator: validatePassword }
            ]">
                <a-input-password v-model:value="formState.password" placeholder="请输入密码" :maxLength="32" />
                <template #extra>
                    <span class="text-gray-500 text-sm">
                        {{ formMode === 'add' ? '密码长度8-32位，必须包含字母和数字' : '不修改请留空' }}
                    </span>
                </template>
            </a-form-item>

            <!-- 角色 -->
            <a-form-item name="role" label="角色">
                <a-select v-model:value="formState.role" placeholder="请选择角色" :dropdownMatchSelectWidth="false">
                    <a-select-option value="admin">管理员</a-select-option>
                    <a-select-option value="user">普通用户</a-select-option>
                </a-select>
            </a-form-item>

            <!-- 状态 -->
            <a-form-item name="is_active" label="状态">
                <a-select v-model:value="formState.is_active" placeholder="请选择状态" :dropdownMatchSelectWidth="false">
                    <a-select-option :value="1">正常</a-select-option>
                    <a-select-option :value="0">禁用</a-select-option>
                </a-select>
            </a-form-item>
        </a-form>

        <template #footer>
            <a-button @click="handleCancel">取消</a-button>
            <a-button type="primary" :loading="loading" @click="handleOk">确定</a-button>
        </template>
    </a-modal>
</template>

<script lang="ts" setup>
import { ref, reactive, watch, defineProps, defineEmits, computed, onMounted, onUnmounted } from 'vue';
import { message } from 'ant-design-vue';
import type { FormInstance } from 'ant-design-vue';
import { UserBasic, UserCreateRequest, UserUpdateRequest } from '../../../api/admin';
import { adminService } from '../../../services';

// 组件属性
const props = defineProps({
    visible: {
        type: Boolean,
        default: false
    },
    open: {
        type: Boolean,
        default: false
    },
    formMode: {
        type: String as () => 'add' | 'edit',
        default: 'add'
    },
    userData: {
        type: Object as () => UserBasic | null,
        default: null
    }
});

// 计算实际的打开状态（兼容visible和open）
const isOpen = computed(() => props.open || props.visible);

// 组件事件
const emit = defineEmits(['update:visible', 'update:open', 'success']);

// 表单状态
const loading = ref(false);
const formRef = ref<FormInstance>();

// 响应式设置模态框宽度，使用ref而非computed减少不必要的重新计算
const modalWidth = ref('520px');

// 更新模态框宽度的函数
const updateModalWidth = () => {
    const width = window.innerWidth;
    if (width < 576) {
        modalWidth.value = '95%';
    } else if (width < 992) {
        modalWidth.value = '80%';
    } else {
        modalWidth.value = '520px';
    }
};

// 防抖函数，用于优化窗口resize事件处理
const debounce = (fn: Function, delay: number) => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    return (...args: any[]) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
};

// 创建防抖版本的updateModalWidth函数
const debouncedUpdateModalWidth = debounce(updateModalWidth, 200);

// 表单数据
const formState = reactive({
    username: '',
    phone: '',
    password: '',
    role: 'user',
    is_active: 1
});

// 表单验证消息
const validateMessages = {
    required: '${label}不能为空',
    string: {
        min: '${label}至少为${min}个字符',
        max: '${label}最多为${max}个字符'
    },
    pattern: {
        mismatch: '${label}格式不正确'
    }
};

// 表单验证规则
const rules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 2, max: 20, message: '用户名长度应为2-20个字符', trigger: 'blur' }
    ],
    phone: [
        { required: true, message: '请输入手机号', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号', trigger: 'blur' }
    ],
    role: [
        { required: true, message: '请选择用户角色', trigger: 'change' }
    ],
    is_active: [
        { required: true, message: '请选择用户状态', trigger: 'change' }
    ]
};

// 密码验证
const validatePassword = (_rule: any, value: string) => {
    // 编辑模式下，密码可以为空
    if (props.formMode === 'edit' && (!value || value.length === 0)) {
        return Promise.resolve();
    }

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

// 监听userData变化，设置表单初始值
watch(
    () => props.userData,
    (userData) => {
        if (userData) {
            // 编辑模式，填充表单数据
            formState.username = userData.username || '';
            formState.phone = userData.phone || '';
            formState.role = userData.role || 'user';
            formState.is_active = userData.is_active !== undefined ? userData.is_active : 1;
            // 密码字段在编辑时默认为空
            formState.password = '';
        } else {
            // 添加模式，重置表单
            formState.username = '';
            formState.phone = '';
            formState.password = '';
            formState.role = 'user';
            formState.is_active = 1;
        }
    },
    { immediate: true }
);

// 取消按钮
const handleCancel = () => {
    // 同时触发两个事件以保证兼容性
    emit('update:visible', false);
    emit('update:open', false);
    formRef.value?.resetFields();
};

// 确定按钮
const handleOk = async () => {
    try {
        // 表单验证
        await formRef.value?.validate();

        loading.value = true;

        // 构建提交数据
        const submitData: UserCreateRequest | UserUpdateRequest = {
            username: formState.username,
            phone: formState.phone,
            role: formState.role,
            is_active: formState.is_active
        };

        // 密码字段在有值时才提交
        if (formState.password) {
            submitData.password = formState.password;
        }

        let response;

        if (props.formMode === 'add') {
            // 添加用户
            response = await adminService.createUser(submitData as UserCreateRequest);
        } else {
            // 编辑用户
            response = await adminService.updateUser(props.userData?.id as string, submitData);
        }

        if (response.code === 0) {
            message.success(props.formMode === 'add' ? '添加用户成功' : '编辑用户成功');
            // 更新两个v-model值
            emit('update:visible', false);
            emit('update:open', false);
            emit('success');
        } else {
            message.error(response.msg || (props.formMode === 'add' ? '添加用户失败' : '编辑用户失败'));
        }
    } catch (error: any) {
        console.error('表单提交错误:', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || (props.formMode === 'add' ? '添加用户失败' : '编辑用户失败'));
    } finally {
        loading.value = false;
    }
};

// 组件挂载和卸载生命周期钩子
onMounted(() => {
    // 初始计算模态框宽度
    updateModalWidth();
    // 添加resize事件监听
    window.addEventListener('resize', debouncedUpdateModalWidth);
});

onUnmounted(() => {
    // 移除resize事件监听
    window.removeEventListener('resize', debouncedUpdateModalWidth);
});
</script>

<style scoped>
.ant-form-item-extra {
    font-size: 0.75rem;
}
</style>