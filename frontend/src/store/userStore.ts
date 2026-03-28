import { defineStore } from 'pinia';
import { authService, userService } from '../services';

export interface UserInfo {
    id: string;
    username: string;
    phone: string;
    avatar?: string;
    role: string;
}

export interface Result<T = any> {
    success: boolean;
    code: number;
    msg: string;
    data?: T;
}

export interface LoginPayload {
    phone: string;
    password: string;
    remember?: boolean;
}

export interface RegisterPayload {
    username: string;
    phone: string;
    verificationCode: string;
    password: string;
    confirmPassword: string;
}

// 为Pinia添加持久化类型支持
declare module 'pinia' {
    export interface DefineStoreOptionsBase<S, Store> {
        persist?: boolean | object;
    }
}

export const useUserStore = defineStore('user', {
    // 状态
    state: () => ({
        token: null as string | null,
        loading: false,
        error: null as string | null
    }),

    // getters
    getters: {
        isLoggedIn: (state) => !!state.token,
    },

    // actions
    actions: {
        // 设置Token并保存到本地存储
        setToken(token: string, remember: boolean = false) {
            this.token = token;

            // 如果选择记住我，则将token和过期时间保存到localStorage
            if (remember) {
                localStorage.setItem('user-token', token);
                // 设置过期时间为90天
                const expiryDate = new Date();
                expiryDate.setDate(expiryDate.getDate() + 90);
                localStorage.setItem('user-token-expiry', expiryDate.toISOString());
            }
        },

        // 获取用户信息
        async getUserInfo(): Promise<UserInfo | null> {
            this.loading = true;
            this.error = null;
            try {
                // 使用userService获取用户信息
                const userInfo = await userService.getUserInfo();
                return userInfo;
            } catch (err: any) {
                this.error = err.message || '获取用户信息失败';
                return null;
            } finally {
                this.loading = false;
            }
        },

        // 检查用户是否是管理员
        async isUserAdmin(): Promise<boolean> {
            return await userService.isUserAdmin();
        },

        // 登录
        async login(loginData: LoginPayload): Promise<Result> {
            this.loading = true;
            this.error = null;
            try {
                // 使用authService进行登录
                const result = await authService.login(loginData);

                // 如果登录成功，保存token
                if (result.success && result.data && result.data.token) {
                    this.setToken(result.data.token, !!loginData.remember);
                } else if (result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '登录失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '登录失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 发送验证码
        async sendVerificationCode(phone: string, isRegister: boolean = true): Promise<Result> {
            this.loading = true;
            this.error = null;
            try {
                // 使用authService发送验证码
                const result = await authService.sendVerificationCode(phone, isRegister);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '发送验证码失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '发送验证码失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 注册
        async register(registerData: RegisterPayload): Promise<Result> {
            this.loading = true;
            this.error = null;
            try {
                // 使用authService注册
                const result = await authService.register(registerData);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '注册失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '注册失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 更新用户信息
        async updateUserProfile(data: { username?: string }): Promise<boolean> {
            this.loading = true;
            this.error = null;
            try {
                // 使用userService更新用户信息
                const result = await userService.updateUserProfile(data);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result.success;
            } catch (err: any) {
                this.error = err.message || '更新用户信息失败';
                return false;
            } finally {
                this.loading = false;
            }
        },

        // 上传头像
        async uploadAvatar(file: File): Promise<Result<string>> {
            this.loading = true;
            this.error = null;
            try {
                // 使用userService上传头像
                const result = await userService.uploadAvatar(file);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '头像上传失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '头像上传失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 修改密码
        async updatePassword(data: { oldPassword: string; newPassword: string }): Promise<Result> {
            this.loading = true;
            this.error = null;
            try {
                // 使用userService修改密码
                const result = await userService.updatePassword(data);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '密码修改失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '密码修改失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 退出登录
        logout() {
            this.token = null;

            // 清除所有存储
            localStorage.removeItem('user-token');
            localStorage.removeItem('user-token-expiry');
            sessionStorage.removeItem('user-store');
        },

        // 重置密码
        async resetPassword(resetData: { phone: string; code: string; newPassword: string }): Promise<Result> {
            this.loading = true;
            this.error = null;
            try {
                // 使用authService重置密码
                const result = await authService.resetPassword(resetData);

                if (!result.success && result.msg) {
                    this.error = result.msg;
                }

                return result;
            } catch (err: any) {
                this.error = err.message || '重置密码失败';
                return {
                    success: false,
                    code: 10005, // 服务器异常
                    msg: err.message || '重置密码失败'
                };
            } finally {
                this.loading = false;
            }
        },

        // 尝试自动登录方法
        async tryAutoLogin() {
            // 获取localStorage中存储的token
            const token = localStorage.getItem('user-token');
            if (!token) return false;

            // 检查token是否过期
            const expiryStr = localStorage.getItem('user-token-expiry');
            if (expiryStr) {
                const expiry = new Date(expiryStr);
                const now = new Date();

                // 如果token已过期，清除登录状态并返回失败
                if (now >= expiry) {
                    this.logout();
                    return false;
                }
            }

            // 先设置token到store中，这样getUserInfo才能正常工作
            this.token = token;

            // 尝试获取用户信息
            this.loading = true;
            this.error = null;
            try {
                const userInfo = await this.getUserInfo();
                if (!userInfo) {
                    // 如果获取用户信息失败，清除登录状态
                    this.logout();
                    return false;
                }
                return true;
            } catch (err: any) {
                this.error = err.message || '自动登录失败';
                this.logout();
                return false;
            } finally {
                this.loading = false;
            }
        },

        // 初始化
        init() {
            // 从localStorage中恢复token（如果存在）
            const token = localStorage.getItem('user-token');
            if (!token) return;

            // 检查token是否过期
            const expiryStr = localStorage.getItem('user-token-expiry');
            if (expiryStr) {
                const expiry = new Date(expiryStr);
                const now = new Date();

                // 如果token未过期，设置token
                if (now < expiry) {
                    this.token = token;
                    // 初始化时不主动获取用户信息，由App.vue中的tryAutoLogin处理
                } else {
                    // 如果token已过期，清除存储
                    this.logout();
                }
            }
        }
    },
    persist: {
        // 配置持久化
        key: 'user-store',
        paths: ['token'], // 只持久化token
        storage: sessionStorage // 使用sessionStorage作为默认存储
    }
});

// 初始化
setTimeout(() => {
    const store = useUserStore();
    store.init();
}, 0);

