/**
 * 管理员相关服务
 * 负责决定使用真实API还是mock数据
 */
import adminAPI from '../api/admin';
import { adminMock, isMockEnabled } from '../mock';
import { useUserStore } from '../store/userStore';
import type { UserListParams, UserBasic, UserCreateRequest, UserUpdateRequest } from '../api/admin';
import type { ApiResponse } from '../api/types';

/**
 * 通用API调用函数，处理mock和真实API的选择
 * @param apiFunc 真实API函数
 * @param mockFunc mock函数
 * @param params 参数
 * @param errorMsg 错误消息
 */
async function callApi<T, P>(
    apiFunc: (params: P, token?: string | null) => Promise<ApiResponse<T>>,
    mockFunc: (params: P) => ApiResponse<T>,
    params: P,
    errorMsg: string
): Promise<ApiResponse<T>> {
    // 获取userStore中的token
    const userStore = useUserStore();
    const token = userStore.token;

    try {
        let response;
        if (isMockEnabled('admin')) {
            response = mockFunc(params);
        } else {
            try {
                response = await apiFunc(params, token);
            } catch (apiError: any) {
                console.error(`API调用错误:`, apiError.message);
                // 返回更具体的错误信息
                return {
                    code: apiError.code || 10005,
                    msg: apiError.message || errorMsg,
                    data: null as any
                };
            }
        }

        // 确保响应数据格式一致，避免引起渲染问题
        if (response.data && typeof response.data === 'object') {
            // 针对用户列表数据进行标准化处理
            if ('list' in response.data && Array.isArray(response.data.list)) {
                response.data.list = response.data.list.map((item: any) => {
                    // 确保每个记录都有必要的字段，防止渲染错误
                    return {
                        id: item.id || '',
                        username: item.username || '',
                        phone: item.phone || '',
                        role: item.role || 'user',
                        is_active: item.is_active !== undefined ? item.is_active : 1,
                        created_at: item.created_at || '',
                        updated_at: item.updated_at || '',
                        ...item
                    };
                });
            }
        }

        return response;
    } catch (err: any) {
        console.error(`${errorMsg}:`, err.message);
        return {
            code: 10005,
            msg: err.message || errorMsg,
            data: null as any
        };
    }
}

/**
 * 获取用户列表
 */
export async function getUserList(params: UserListParams): Promise<ApiResponse<any>> {
    return callApi(
        adminAPI.getUserList,
        adminMock.getUserList,
        params,
        '获取用户列表失败'
    );
}

/**
 * 获取用户详情
 */
export async function getUserDetail(id: string): Promise<ApiResponse<any>> {
    return callApi(
        adminAPI.getUserDetail,
        adminMock.getUserDetail,
        id,
        '获取用户详情失败'
    );
}

/**
 * 创建用户
 */
export async function createUser(data: UserCreateRequest): Promise<ApiResponse<any>> {
    const response = await callApi(
        adminAPI.createUser,
        adminMock.createUser,
        data,
        '创建用户失败'
    );

    // 如果创建成功，重新获取用户列表
    if (response.code === 0) {
        // 这里不需要等待列表刷新完成
        getUserList({ page: 1, pageSize: 10 });
    }

    return response;
}

/**
 * 更新用户
 */
export async function updateUser(id: string, data: UserUpdateRequest): Promise<ApiResponse<any>> {
    const response = await callApi(
        (data, token) => adminAPI.updateUser(id, data, token),
        (data) => adminMock.updateUser(id, data),
        data,
        '更新用户失败'
    );

    // 如果更新成功，重新获取用户列表
    if (response.code === 0) {
        // 这里不需要等待列表刷新完成
        getUserList({ page: 1, pageSize: 10 });
    }

    return response;
}

/**
 * 删除用户
 */
export async function deleteUser(id: string): Promise<ApiResponse<any>> {
    const response = await callApi(
        (_, token) => adminAPI.deleteUser(id, token),
        () => adminMock.deleteUser(id),
        {} as any,
        '删除用户失败'
    );

    // 如果删除成功，重新获取用户列表
    if (response.code === 0) {
        // 这里不需要等待列表刷新完成
        getUserList({ page: 1, pageSize: 10 });
    }

    return response;
}

export default {
    getUserList,
    getUserDetail,
    createUser,
    updateUser,
    deleteUser
}; 