/**
 * 认证相关服务
 * 负责决定使用真实API还是mock数据
 */
import authAPI from '../api/auth';
import { authMock, isMockEnabled } from '../mock';
import { LoginPayload, RegisterPayload, Result } from '../store/userStore';
import { CozeOAuthParams } from '../api/types';

/**
 * 登录
 */
export async function login(loginData: LoginPayload): Promise<Result<any>> {
    try {
        let response;

        if (isMockEnabled('auth')) {
            response = authMock.login(loginData);
        } else {
            response = await authAPI.login({
                phone: loginData.phone,
                password: loginData.password
            });
        }

        if (response.code === 0 && response.data && response.data.token) {
            return {
                success: true,
                code: response.code,
                msg: response.msg,
                data: response.data
            };
        }

        return {
            success: false,
            code: response.code,
            msg: response.msg
        };
    } catch (err: any) {
        console.error('登录失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '登录失败'
        };
    }
}

/**
 * 发送验证码
 */
export async function sendVerificationCode(phone: string, isRegister: boolean = true): Promise<Result<null>> {
    try {
        let response;

        if (isMockEnabled('auth')) {
            response = authMock.sendVerificationCode(phone, isRegister);
        } else {
            if (isRegister) {
                response = await authAPI.sendRegisterCode({ phone });
            } else {
                response = await authAPI.sendVerifyCode({ phone });
            }
        }

        if (response.code === 0) {
            return {
                success: true,
                code: response.code,
                msg: response.msg
            };
        } else {
            return {
                success: false,
                code: response.code,
                msg: response.msg || '发送验证码失败'
            };
        }
    } catch (err: any) {
        console.error('发送验证码失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '发送验证码失败'
        };
    }
}

/**
 * 注册
 */
export async function register(registerData: RegisterPayload): Promise<Result<any>> {
    try {
        let response;

        if (isMockEnabled('auth')) {
            response = authMock.register(registerData);
        } else {
            response = await authAPI.register({
                username: registerData.username,
                password: registerData.password,
                phone: registerData.phone,
                code: registerData.verificationCode
            });
        }

        if (response.code === 0) {
            return {
                success: true,
                code: response.code,
                msg: response.msg,
                data: response.data
            };
        } else {
            return {
                success: false,
                code: response.code,
                msg: response.msg || '注册失败'
            };
        }
    } catch (err: any) {
        console.error('注册失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '注册失败'
        };
    }
}

/**
 * 重置密码
 */
export async function resetPassword(resetData: { phone: string; code: string; newPassword: string }): Promise<Result<null>> {
    try {
        let response;

        if (isMockEnabled('auth')) {
            response = authMock.resetPassword(resetData);
        } else {
            response = await authAPI.resetPassword({
                phone: resetData.phone,
                code: resetData.code,
                newPassword: resetData.newPassword
            });
        }

        if (response.code === 0) {
            return {
                success: true,
                code: response.code,
                msg: response.msg
            };
        } else {
            return {
                success: false,
                code: response.code,
                msg: response.msg || '重置密码失败'
            };
        }
    } catch (err: any) {
        console.error('重置密码失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '重置密码失败'
        };
    }
}

/**
 * 获取Coze OAuth Token
 */
export async function getCozeOAuthToken(params: CozeOAuthParams): Promise<Result<{ token: string }>> {
    try {
        let response;

        if (isMockEnabled('auth')) {
            response = authMock.getCozeOAuthToken(params);
        } else {
            response = await authAPI.getCozeOAuthToken(params);
        }

        if (response.code === 0 && response.data && response.data.token) {
            return {
                success: true,
                code: response.code,
                msg: response.msg,
                data: response.data
            };
        } else {
            return {
                success: false,
                code: response.code,
                msg: response.msg || '获取Coze OAuth Token失败'
            };
        }
    } catch (err: any) {
        console.error('获取Coze OAuth Token失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '获取Coze OAuth Token失败'
        };
    }
}

export default {
    login,
    sendVerificationCode,
    register,
    resetPassword,
    getCozeOAuthToken
}; 