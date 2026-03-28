/**
 * 管理员相关API封装
 */
import { get, post, put, del, withToken } from './request';
import { ApiResponse } from './types';

// 用户列表参数类型
export interface UserListParams {
    page?: number;
    pageSize?: number;
    username?: string;
    phone?: string;
    role?: string;
    is_active?: number;
}

// 用户基本信息类型
export interface UserBasic {
    id: string;
    username: string;
    phone: string;
    role: string;
    is_active: number;
    created_at: string;
    updated_at?: string;
    avatar?: string;
}

// 用户列表响应类型
export interface UserListResponse {
    list: UserBasic[];
    total: number;
    page: number;
    pageSize: number;
}

// 用户创建请求类型
export interface UserCreateRequest {
    username: string;
    password: string;
    phone: string;
    role?: string;
    is_active?: number;
}

// 用户更新请求类型
export interface UserUpdateRequest {
    username?: string;
    password?: string;
    phone?: string;
    role?: string;
    is_active?: number;
}

/**
 * 管理员API服务
 */
const adminAPI = {
    /**
     * 获取用户列表
     * @param params 查询参数
     * @param token 认证令牌
     * @returns 用户列表响应
     */
    getUserList: async (params: UserListParams, token?: string | null): Promise<ApiResponse<UserListResponse>> => {
        return get<UserListResponse>('/admin/users', params, withToken(token));
    },

    /**
     * 获取单个用户详情
     * @param id 用户ID
     * @param token 认证令牌
     * @returns 用户详情响应
     */
    getUserDetail: async (id: string, token?: string | null): Promise<ApiResponse<UserBasic>> => {
        return get<UserBasic>(`/admin/user/${id}`, undefined, withToken(token));
    },

    /**
     * 创建用户
     * @param data 用户创建数据
     * @param token 认证令牌
     * @returns 创建结果
     */
    createUser: async (data: UserCreateRequest, token?: string | null): Promise<ApiResponse<UserBasic>> => {
        return post<UserBasic>('/admin/user', data, withToken(token));
    },

    /**
     * 更新用户
     * @param id 用户ID
     * @param data 用户更新数据
     * @param token 认证令牌
     * @returns 更新结果
     */
    updateUser: async (id: string, data: UserUpdateRequest, token?: string | null): Promise<ApiResponse<UserBasic>> => {
        return put<UserBasic>(`/admin/user/${id}`, data, withToken(token));
    },

    /**
     * 删除用户
     * @param id 用户ID
     * @param token 认证令牌
     * @returns 删除结果
     */
    deleteUser: async (id: string, token?: string | null): Promise<ApiResponse<null>> => {
        return del<null>(`/admin/user/${id}`, withToken(token));
    }
};

export default adminAPI; 