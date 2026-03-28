import { UserInfo } from '../store/userStore';

/**
 * 用户相关API的Mock数据
 */

// 模拟用户信息数据库
export const mockUsers: UserInfo[] = [
    {
        id: "1",
        username: "testuser1",
        phone: "13800138000",
        avatar: "https://example.com/avatars/default.png",
        role: "admin"
    },
    {
        id: "2",
        username: "testuser2",
        phone: "13900139000",
        avatar: "https://example.com/avatars/user2.png",
        role: "user"
    },
    {
        id: "3",
        username: "testuser3",
        phone: "15287194420",
        avatar: "https://ts3.tc.mm.bing.net/th/id/OIP-C.g5M-iZUiocFCi9YAzojtRAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
        role: "admin"
    },
    {
        id: "4",
        username: "zhangsan",
        phone: "13566778899",
        avatar: "https://example.com/avatars/zhangsan.png",
        role: "user"
    },
    {
        id: "5",
        username: "lisi",
        phone: "18912345678",
        avatar: "https://example.com/avatars/lisi.png",
        role: "user"
    },
    {
        id: "6",
        username: "wangwu",
        phone: "17698765432",
        avatar: "https://example.com/avatars/wangwu.png",
        role: "user"
    }
];

// 从token中提取用户ID
export const getUserIdFromToken = (token: string): string | null => {
    if (!token) return null;

    // token格式为 mock_token_用户ID_时间戳
    const parts = token.split('_');
    if (parts.length >= 3 && parts[0] === 'mock' && parts[1] === 'token') {
        return parts[2];
    }

    return null;
};

// 当前用户ID（默认为1号用户）
let currentUserId = "1";

/**
 * 设置当前用户ID
 */
export const setCurrentUserId = (userId: string) => {
    currentUserId = userId;
};

/**
 * 模拟获取用户信息API
 */
export const getUserInfo = (token?: string) => {
    let userId = currentUserId;

    if (token) {
        // 从token中提取用户ID
        const tokenUserId = getUserIdFromToken(token);
        if (tokenUserId) {
            userId = tokenUserId;
        }
    }

    const userInfo = mockUsers.find(user => user.id === userId);

    return {
        code: 0,
        msg: "获取用户信息成功",
        data: userInfo || mockUsers[0] // 如果找不到用户，返回第一个用户
    };
};

/**
 * 模拟更新用户信息API
 */
export const updateUserProfile = (data: { username?: string }, token?: string) => {
    let userId = currentUserId;

    if (token) {
        // 从token中提取用户ID
        const tokenUserId = getUserIdFromToken(token);
        if (tokenUserId) {
            userId = tokenUserId;
        }
    }

    const userIndex = mockUsers.findIndex(user => user.id === userId);

    if (userIndex !== -1 && data.username) {
        mockUsers[userIndex].username = data.username;
    }

    return {
        code: 0,
        msg: "更新用户信息成功",
        data: null
    };
};

/**
 * 模拟上传头像API
 */
export const uploadAvatar = (file: FormData, token?: string) => {
    let userId = currentUserId;

    if (token) {
        // 从token中提取用户ID
        const tokenUserId = getUserIdFromToken(token);
        if (tokenUserId) {
            userId = tokenUserId;
        }
    }

    const userIndex = mockUsers.findIndex(user => user.id === userId);

    // 模拟新的头像URL
    const avatarUrl = `https://example.com/avatars/user${userId}_${Date.now()}.png`;

    if (userIndex !== -1) {
        mockUsers[userIndex].avatar = avatarUrl;
    }

    return {
        code: 0,
        msg: "头像上传成功",
        data: {
            avatar: avatarUrl
        }
    };
};

/**
 * 模拟修改密码API
 */
export const updatePassword = (data: { oldPassword: string; newPassword: string }, token?: string) => {
    let userId = currentUserId;

    if (token) {
        // 从token中提取用户ID
        const tokenUserId = getUserIdFromToken(token);
        if (tokenUserId) {
            userId = tokenUserId;
        }
    }

    // 根据用户ID判断旧密码
    // 注意：这里简单处理，实际应该从mockUserPasswords获取密码
    const correctOldPassword = userId === "3" ? "1111111a" : "123456";

    if (data.oldPassword !== correctOldPassword) {
        return {
            code: 10001,
            msg: "原密码错误",
            data: null
        };
    }

    return {
        code: 0,
        msg: "密码修改成功",
        data: null
    };
};

export default {
    getUserInfo,
    updateUserProfile,
    uploadAvatar,
    updatePassword,
    setCurrentUserId,
    getUserIdFromToken
}; 