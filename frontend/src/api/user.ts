/**
 * 用户相关API封装
 */
import { get, post, put, withToken } from './request';
import { ApiResponse, UpdateProfileParams, UserInfo } from './types';

const USER_API = {
    /**
     * 用户上传头像（需要token）
     * @param formData 包含头像文件的FormData
     * @param token JWT令牌
     * @returns 上传结果
     */
    uploadAvatar: (formData: FormData, token: string | null): Promise<ApiResponse<{ avatar: string }>> => {
        return post<{ avatar: string }>('/user/avatar', formData, withToken(token, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }));
    },

    /**
     * 用户修改个人信息（需要token）
     * 可以修改用户名和密码，如果修改密码则需要提供oldPassword和newPassword
     * @param params 修改参数(username, oldPassword?, newPassword?)
     * @param token JWT令牌
     * @returns 修改结果
     */
    updateProfile: (params: UpdateProfileParams, token: string | null): Promise<ApiResponse<UpdateProfileParams>> => {
        return put<UpdateProfileParams>('/user/profile', params, withToken(token));
    },

    /**
     * 获取个人信息（需要token）
     * @param token JWT令牌
     * @returns 个人信息
     */
    getProfile: (token: string | null): Promise<ApiResponse<UserInfo>> => {
        return get<UserInfo>('/user/profile', undefined, withToken(token));
    }
};

export default USER_API; 