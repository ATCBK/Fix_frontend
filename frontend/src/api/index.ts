/**
 * API模块统一导出
 */
import request from './request';
import authAPI from './auth';
import userAPI from './user';
import adminAPI from './admin';
import * as apiTypes from './types';

// 导出请求工具
export { request };

// 导出类型定义
export type {
    ApiResponse,
    UserInfo,
    PaginationData,
    RegisterParams,
    SendCodeParams,
    LoginParams,
    ResetPasswordParams,
    UpdateProfileParams,
    GetUsersParams,
    AdminUserParams
} from './types';

// 导出admin API类型
export type {
    UserBasic,
    UserListParams,
    UserListResponse,
    UserCreateRequest,
    UserUpdateRequest
} from './admin';

// 导出API模块
export { authAPI, userAPI, adminAPI };

// 默认导出所有API
export default {
    auth: authAPI,
    user: userAPI,
    admin: adminAPI
}; 