<template>
    <div v-if="isAuthorized" class="user-management-container container mx-auto px-4 py-8">
        <!-- 页面标题 -->
        <div class="mb-8">
            <h1 class="text-2xl font-bold mb-2">用户管理</h1>
            <div class="h-1 w-20 bg-primary"></div>
        </div>

        <!-- 搜索表单 -->
        <a-card class="mb-6 shadow-sm">
            <a-form :model="searchForm" layout="vertical">
                <a-row :gutter="[16, 16]">
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">
                        <a-form-item label="用户名">
                            <a-input v-model:value="searchForm.username" placeholder="请输入用户名" allow-clear />
                        </a-form-item>
                    </a-col>
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">
                        <a-form-item label="手机号">
                            <a-input v-model:value="searchForm.phone" placeholder="请输入手机号" allow-clear />
                        </a-form-item>
                    </a-col>
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">
                        <a-form-item label="角色">
                            <a-select v-model:value="searchForm.role" placeholder="请选择角色" allow-clear>
                                <a-select-option value="admin">管理员</a-select-option>
                                <a-select-option value="user">普通用户</a-select-option>
                            </a-select>
                        </a-form-item>
                    </a-col>
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">
                        <a-form-item label="状态">
                            <a-select v-model:value="searchForm.is_active" placeholder="请选择状态" allow-clear>
                                <a-select-option :value="1">正常</a-select-option>
                                <a-select-option :value="0">禁用</a-select-option>
                            </a-select>
                        </a-form-item>
                    </a-col>
                    <a-col :xs="24" :sm="24" :md="24" :lg="24" class="flex justify-end">
                        <a-space>
                            <a-button @click="resetSearch">重置</a-button>
                            <a-button type="primary" @click="handleSearch">搜索</a-button>
                            <a-button type="primary" @click="showAddUserModal">添加用户</a-button>
                        </a-space>
                    </a-col>
                </a-row>
            </a-form>
        </a-card>

        <!-- 用户列表 -->
        <a-card class="shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
                <a-table :columns="columns" :data-source="userList" :pagination="pagination" :loading="loading"
                    :row-key="(record: UserBasic) => record.id" @change="handleTableChange" :scroll="{ x: '100%' }"
                    :bordered="false">
                    <!-- 用户名列 -->
                    <template #bodyCell="{ column, record }: { column: Record<string, any>; record: UserBasic }">
                        <template v-if="column.dataIndex === 'username'">
                            <div class="truncate max-w-[120px]" :title="record.username">
                                {{ record.username }}
                            </div>
                        </template>

                        <!-- 手机号列 -->
                        <template v-if="column.dataIndex === 'phone'">
                            <div class="truncate max-w-[120px]" :title="record.phone">
                                {{ record.phone }}
                            </div>
                        </template>

                        <!-- 角色列 -->
                        <template v-if="column.dataIndex === 'role'">
                            <a-tag :color="record.role === 'admin' ? 'blue' : 'green'">
                                {{ record.role === 'admin' ? '管理员' : '普通用户' }}
                            </a-tag>
                        </template>

                        <!-- 状态列 -->
                        <template v-if="column.dataIndex === 'is_active'">
                            <a-tag :color="record.is_active === 1 ? 'success' : 'error'">
                                {{ record.is_active === 1 ? '正常' : '禁用' }}
                            </a-tag>
                        </template>

                        <!-- 操作列 -->
                        <template v-if="column.dataIndex === 'action'">
                            <a-space>
                                <a-button type="link" @click="showEditUserModal(record)">编辑</a-button>
                                <a-popconfirm title="确定要删除此用户吗？" ok-text="确定" cancel-text="取消"
                                    @confirm="handleDeleteUser(record.id)">
                                    <a-button type="link" danger>删除</a-button>
                                </a-popconfirm>
                            </a-space>
                        </template>
                    </template>
                </a-table>
            </div>
        </a-card>

        <!-- 添加/编辑用户弹窗 -->
        <user-form v-model:open="formModalVisible" :form-mode="formMode" :user-data="selectedUser"
            @success="handleFormSuccess"></user-form>
    </div>
    <div v-else-if="authChecking" class="container mx-auto px-4 py-8 flex flex-col items-center justify-center"
        style="min-height: calc(100vh - 64px - 64px);">
        <!-- 权限检查中的加载状态 -->
        <a-spin size="large" />
        <p class="mt-4 text-gray-600">正在验证访问权限...</p>
    </div>
    <div v-else class="container mx-auto px-4 py-8 flex flex-col items-center justify-center"
        style="min-height: calc(100vh - 64px - 64px);">
        <!-- 无权限访问的提示 -->
        <a-result status="403" title="无权访问" sub-title="抱歉，您没有权限访问此页面。">
            <template #extra>
                <a-button type="primary" @click="goToHome">返回首页</a-button>
            </template>
        </a-result>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, computed, onUnmounted } from 'vue';
import { message } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import type { TablePaginationConfig } from 'ant-design-vue';
import type { ColumnsType } from 'ant-design-vue/es/table';
import UserForm from './components/UserForm.vue';
import { useUserStore } from '../../store/userStore';
import { adminService } from '../../services';
import type { UserBasic, UserListParams } from '../../api/admin';

// 获取用户store和路由
const userStore = useUserStore();
const router = useRouter();

// 权限状态
const isAuthorized = ref(false);
const authChecking = ref(true);

// 页面状态
const loading = ref(false);
const userList = ref<UserBasic[]>([]);
const formModalVisible = ref(false);
const formMode = ref<'add' | 'edit'>('add');
const selectedUser = ref<UserBasic | null>(null);

// 响应式判断是否为移动端
const isMobile = computed(() => window.innerWidth < 768);
// 基于设备类型动态设置每页条数
const pageSize = computed(() => isMobile.value ? 5 : 10);

// 搜索表单
const searchForm = reactive<UserListParams>({
    username: '',
    phone: '',
    role: undefined,
    is_active: undefined
});

// 表格分页配置
const pagination = reactive<TablePaginationConfig>({
    total: 0,
    current: 1,
    pageSize: pageSize.value,
    showSizeChanger: true,
    showTotal: (total) => `共 ${total} 条记录`
});

// 表格列配置
const columns: ColumnsType = [
    {
        title: '用户名',
        dataIndex: 'username',
        key: 'username',
        ellipsis: true,
        width: 150
    },
    {
        title: '手机号',
        dataIndex: 'phone',
        key: 'phone',
        ellipsis: true,
        width: 150
    },
    {
        title: '角色',
        dataIndex: 'role',
        key: 'role',
        width: 100
    },
    {
        title: '状态',
        dataIndex: 'is_active',
        key: 'is_active',
        width: 100
    },
    {
        title: '操作',
        dataIndex: 'action',
        key: 'action',
        fixed: 'right',
        width: 150,
    },
];

// 处理窗口大小变化的函数
const handleResize = () => {
    pagination.pageSize = pageSize.value;
};

// 检查用户权限
const checkUserPermission = async () => {
    authChecking.value = true;

    try {
        // 检查用户是否已登录
        if (!userStore.isLoggedIn) {
            isAuthorized.value = false;
            // 重定向到登录页
            router.push({
                path: '/auth/login',
                query: { redirect: router.currentRoute.value.fullPath }
            });
            return;
        }

        // 获取用户信息
        const userInfo = await userStore.getUserInfo();

        // 检查用户是否是管理员
        if (userInfo && userInfo.role === 'admin') {
            isAuthorized.value = true;
            // 权限验证通过后加载数据
            fetchUserList();
        } else {
            isAuthorized.value = false;
            message.error('您没有权限访问此页面');
        }
    } catch (error: any) {
        console.error('权限检查错误:', error);
        isAuthorized.value = false;
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '权限验证失败');
    } finally {
        authChecking.value = false;
    }
};

// 返回首页
const goToHome = () => {
    router.push('/');
};

// 获取用户列表
const fetchUserList = async () => {
    if (!isAuthorized.value) return;

    loading.value = true;
    try {
        // 构建查询参数
        const params: UserListParams = {
            page: pagination.current,
            pageSize: pagination.pageSize,
        };

        // 添加搜索条件（如果有值才添加）
        if (searchForm.username) params.username = searchForm.username;
        if (searchForm.phone) params.phone = searchForm.phone;
        if (searchForm.role !== undefined) params.role = searchForm.role;
        if (searchForm.is_active !== undefined) params.is_active = searchForm.is_active;

        // 在Vue的下一个更新周期执行API调用，减少连续重排
        setTimeout(async () => {
            try {
                // 调用服务层获取用户列表
                const response = await adminService.getUserList(params);

                if (response.code === 0 && response.data) {
                    // 避免直接替换整个数组，减少重排
                    userList.value = [...response.data.list];
                    pagination.total = response.data.total;
                } else {
                    message.error(response.msg || '获取用户列表失败');
                }
            } catch (error: any) {
                console.error('获取用户列表错误:', error);
                // 显示后端返回的错误信息，而不是HTTP状态码
                message.error(error.message || '获取用户列表失败');
            } finally {
                loading.value = false;
            }
        }, 0);
    } catch (error: any) {
        console.error('准备获取用户列表错误:', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '获取用户列表失败');
        loading.value = false;
    }
};

// 表格变化事件（分页、排序等）
const handleTableChange = (pag: TablePaginationConfig) => {
    pagination.current = pag.current || 1;
    pagination.pageSize = pag.pageSize || 10;
    fetchUserList();
};

// 搜索
const handleSearch = () => {
    pagination.current = 1; // 重置到第一页
    fetchUserList();
};

// 重置搜索
const resetSearch = () => {
    searchForm.username = '';
    searchForm.phone = '';
    searchForm.role = undefined;
    searchForm.is_active = undefined;
    pagination.current = 1;
    fetchUserList();
};

// 显示添加用户弹窗
const showAddUserModal = () => {
    formMode.value = 'add';
    selectedUser.value = null;
    formModalVisible.value = true;
};

// 显示编辑用户弹窗
const showEditUserModal = (user: UserBasic) => {
    formMode.value = 'edit';
    selectedUser.value = { ...user };
    formModalVisible.value = true;
};

// 处理删除用户
const handleDeleteUser = async (userId: string) => {
    try {
        // 调用服务层删除用户
        const response = await adminService.deleteUser(userId);

        if (response.code === 0) {
            message.success('用户删除成功');
            fetchUserList(); // 重新加载列表
        } else {
            message.error(response.msg || '删除用户失败');
        }
    } catch (error: any) {
        console.error('删除用户错误:', error);
        // 显示后端返回的错误信息，而不是HTTP状态码
        message.error(error.message || '删除用户失败');
    }
};

// 表单提交成功回调
const handleFormSuccess = () => {
    formModalVisible.value = false;
    fetchUserList(); // 重新加载列表
};

// 页面初始化
onMounted(() => {
    checkUserPermission();
    // 添加窗口大小变化监听器
    window.addEventListener('resize', handleResize);
});

// 组件卸载时清理监听器
onUnmounted(() => {
    // 移除窗口大小变化监听器
    window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.user-management-container {
    min-height: calc(100vh - 64px - 64px);
    /* 考虑header和footer高度 */
}
</style>