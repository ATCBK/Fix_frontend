/**
 * 用户相关服务
 * 负责决定使用真实API还是mock数据
 */
import userAPI from '../api/user';
import { userMock, isMockEnabled } from '../mock';
import { Result, UserInfo } from '../store/userStore';
import { useUserStore } from '../store/userStore';

/**
 * 获取用户信息
 */
export async function getUserInfo(): Promise<UserInfo | null> {
    // 获取userStore中的token
    const userStore = useUserStore();
    const token = userStore.token;

    if (!token) return null;

    try {
        let response;

        if (isMockEnabled('user')) {
            response = userMock.getUserInfo(token);
        } else {
            response = await userAPI.getProfile(token);
        }

        if (response.code === 0 && response.data) {
            return {
                id: response.data.id,
                username: response.data.username,
                phone: response.data.phone,
                avatar: response.data.avatar,
                role: response.data.role
            };
        }

        return null;
    } catch (err: any) {
        console.error('获取用户信息失败:', err.message);
        return null;
    }
}

/**
 * 更新用户信息
 */
export async function updateUserProfile(data: { username?: string }): Promise<Result<null>> {
    // 获取userStore中的token
    const userStore = useUserStore();
    const token = userStore.token;

    if (!token) return { success: false, code: 401, msg: '未登录或登录已过期' };

    try {
        let response;

        if (isMockEnabled('user')) {
            response = userMock.updateUserProfile(data, token);
        } else {
            response = await userAPI.updateProfile(data, token);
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
                msg: response.msg || '更新用户信息失败'
            };
        }
    } catch (err: any) {
        console.error('更新用户信息失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '更新用户信息失败'
        };
    }
}

/**
 * 上传头像
 */
export async function uploadAvatar(file: File): Promise<Result<string>> {
    // 获取userStore中的token
    const userStore = useUserStore();
    const token = userStore.token;

    if (!token) return { success: false, code: 401, msg: '未登录或登录已过期' };

    try {
        const formData = new FormData();
        formData.append('file', file);

        let response;

        if (isMockEnabled('user')) {
            response = userMock.uploadAvatar(formData, token);
        } else {
            response = await userAPI.uploadAvatar(formData, token);
        }

        if (response.code === 0 && response.data) {
            return {
                success: true,
                code: response.code,
                msg: response.msg,
                data: response.data.avatar
            };
        } else {
            return {
                success: false,
                code: response.code,
                msg: response.msg || '头像上传失败'
            };
        }
    } catch (err: any) {
        console.error('头像上传失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '头像上传失败'
        };
    }
}

/**
 * 修改密码
 */
export async function updatePassword(data: { oldPassword: string; newPassword: string }): Promise<Result<null>> {
    // 获取userStore中的token
    const userStore = useUserStore();
    const token = userStore.token;

    if (!token) return { success: false, code: 401, msg: '未登录或登录已过期' };

    try {
        let response;

        if (isMockEnabled('user')) {
            response = userMock.updatePassword(data, token);
        } else {
            response = await userAPI.updateProfile(data, token);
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
                msg: response.msg || '密码修改失败'
            };
        }
    } catch (err: any) {
        console.error('密码修改失败:', err.message);
        return {
            success: false,
            code: 10005, // 服务器异常
            msg: err.message || '密码修改失败'
        };
    }
}

/**
 * 判断用户是否是管理员
 */
export async function isUserAdmin(): Promise<boolean> {
    const userInfo = await getUserInfo();
    return userInfo?.role === 'admin';
}

export default {
    getUserInfo,
    updateUserProfile,
    uploadAvatar,
    updatePassword,
    isUserAdmin
}; 