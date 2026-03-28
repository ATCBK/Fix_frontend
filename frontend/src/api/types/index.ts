/**
 * API响应和请求类型定义
 */

// 统一响应结构
export interface ApiResponse<T = any> {
    code: number;
    msg: string;
    data: T;
}

// 用户相关类型
export interface UserInfo {
    id: string;
    token: string;
    username: string;
    phone: string;
    role: string;
    avatar?: string;
    is_active?: number;
    created_at?: string;
    updated_at?: string;
}

// 分页数据结构
export interface PaginationData<T = any> {
    list: T[];
    total: number;
    page: number;
    pageSize: number;
}

// 注册参数
export interface RegisterParams {
    username: string;
    password: string;
    phone: string;
    code: string;
    role?: string;
}

// 发送验证码参数
export interface SendCodeParams {
    phone: string;
}

// 登录参数
export interface LoginParams {
    phone: string;
    password: string;
}

// 重置密码参数
export interface ResetPasswordParams {
    phone: string;
    code: string;
    newPassword: string;
}

// 修改用户信息参数
export interface UpdateProfileParams {
    username?: string;
    oldPassword?: string;
    newPassword?: string;
}

// 管理员查询用户列表参数
export interface GetUsersParams {
    page?: number;
    pageSize?: number;
    keyword?: string;
}

// 管理员创建/修改用户参数
export interface AdminUserParams {
    username?: string;
    password?: string;
    phone?: string;
    role?: string;
}

// Coze OAuth Token 参数
export interface CozeOAuthParams {
    sessionName: string;
}

// Coze OAuth Token 响应
export interface CozeOAuthResponse {
    token: string;
} 