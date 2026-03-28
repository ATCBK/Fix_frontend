/**
 * 认证相关API封装
 */
import { get, post } from './request';
import { ApiResponse, UserInfo, RegisterParams, SendCodeParams, LoginParams, ResetPasswordParams, CozeOAuthParams, CozeOAuthResponse } from './types';

const AUTH_API = {
    /**
     * 用户注册
     * @param params 注册参数
     * @returns 注册结果
     */
    register: (params: RegisterParams): Promise<ApiResponse<UserInfo>> => {
        return post<UserInfo>('/auth/register', params);
    },

    /**
     * 发送注册验证码
     * @param params 发送验证码参数
     * @returns 发送结果
     */
    sendRegisterCode: (params: SendCodeParams): Promise<ApiResponse<null>> => {
        return post<null>('/auth/send-register-code', params);
    },

    /**
     * 用户登录
     * @param params 登录参数
     * @returns 登录结果
     */
    login: (params: LoginParams): Promise<ApiResponse<UserInfo>> => {
        return post<UserInfo>('/auth/login', params);
    },

    /**
     * 发送重置密码验证码
     * @param params 发送验证码参数
     * @returns 发送结果
     */
    sendVerifyCode: (params: SendCodeParams): Promise<ApiResponse<null>> => {
        return post<null>('/auth/send-verify-code', params);
    },

    /**
     * 校验验证码并重置密码
     * @param params 重置密码参数
     * @returns 重置结果
     */
    resetPassword: (params: ResetPasswordParams): Promise<ApiResponse<null>> => {
        return post<null>('/auth/verify-code-reset-password', params);
    },

    /**
     * 获取Coze OAuth Token
     * @param params 会话参数
     * @returns OAuth Token
     */
    getCozeOAuthToken: (params: CozeOAuthParams): Promise<ApiResponse<CozeOAuthResponse>> => {
        return post<CozeOAuthResponse>('/auth/coze-oauth-token', params);
    }
};

export default AUTH_API; 