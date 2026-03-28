import { UserBasic, UserListResponse } from '../api/admin';
import { mockUsers } from './userMock';

/**
 * 管理员相关API的Mock数据
 */

// 扩展用户基本信息
const extendedUserInfo = (user: any): UserBasic => {
    return {
        ...user,
        is_active: user.is_active !== undefined ? user.is_active : 1,
        created_at: user.created_at || "2025-06-20 10:00:00",
        updated_at: user.updated_at || user.created_at || "2025-06-20 10:00:00"
    };
};

// 获取管理员视图下的用户列表
const getAdminUserList = (): UserBasic[] => {
    return mockUsers.map(user => {
        // 为每个用户添加管理员视图所需的额外字段
        return extendedUserInfo({
            id: user.id,
            username: user.username,
            phone: user.phone,
            role: user.role,
            avatar: user.avatar,
            // 根据ID生成不同的创建时间，使得列表看起来更加真实
            created_at: `2025-06-${Math.min(20 + parseInt(user.id), 30)} ${10 + parseInt(user.id) % 10}:${parseInt(user.id) * 5 % 60}:00`,
            updated_at: user.id === "1" ? "2025-06-25 15:30:22" : undefined,
            is_active: user.id === "3" ? 0 : 1 // 假设ID为3的用户被停用
        });
    });
};

/**
 * 模拟获取用户列表API
 */
export const getUserList = (params: any) => {
    const { page = 1, pageSize = 10, username, phone, role, is_active } = params;

    // 获取管理员视图下的用户列表
    let filteredUsers = getAdminUserList();

    // 根据查询参数过滤数据
    if (username) {
        filteredUsers = filteredUsers.filter(user =>
            user.username.toLowerCase().includes(username.toLowerCase())
        );
    }

    if (phone) {
        filteredUsers = filteredUsers.filter(user =>
            user.phone.includes(phone)
        );
    }

    if (role !== undefined) {
        filteredUsers = filteredUsers.filter(user =>
            user.role === role
        );
    }

    if (is_active !== undefined) {
        filteredUsers = filteredUsers.filter(user =>
            user.is_active === is_active
        );
    }

    // 计算分页数据
    const total = filteredUsers.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, total);
    const pagedUsers = filteredUsers.slice(startIndex, endIndex);

    // 返回符合API格式的响应
    return {
        code: 0,
        msg: "获取用户列表成功",
        data: {
            list: pagedUsers,
            total,
            page,
            pageSize
        } as UserListResponse
    };
};

/**
 * 模拟获取单个用户详情API
 */
export const getUserDetail = (id: string) => {
    const user = mockUsers.find(user => user.id === id);

    if (!user) {
        return {
            code: 10004,
            msg: "用户不存在",
            data: null
        };
    }

    return {
        code: 0,
        msg: "获取用户详情成功",
        data: extendedUserInfo(user)
    };
};

/**
 * 模拟创建用户API
 */
export const createUser = (data: any) => {
    const { username, phone } = data;

    // 检查用户名是否已存在
    const isUsernameExist = mockUsers.some(user => user.username === username);
    if (isUsernameExist) {
        return {
            code: 10008,
            msg: "用户名已存在",
            data: null
        };
    }

    // 检查手机号是否已存在
    const isPhoneExist = mockUsers.some(user => user.phone === phone);
    if (isPhoneExist) {
        return {
            code: 10002,
            msg: "手机号已被注册",
            data: null
        };
    }

    // 创建新用户ID
    const newUserId = String(mockUsers.length + 1);

    // 创建新用户基本信息
    const newUser = {
        id: newUserId,
        username: data.username,
        phone: data.phone,
        role: data.role || "user",
        avatar: "https://example.com/avatars/default.png"
    };

    // 添加到模拟用户数据库
    mockUsers.push(newUser);

    // 添加管理员视图所需的额外字段
    const newUserWithExtra = extendedUserInfo({
        ...newUser,
        is_active: data.is_active !== undefined ? data.is_active : 1,
        created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    });

    return {
        code: 0,
        msg: "用户创建成功",
        data: newUserWithExtra
    };
};

/**
 * 模拟更新用户API
 */
export const updateUser = (id: string, data: any) => {
    const userIndex = mockUsers.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return {
            code: 10004,
            msg: "用户不存在",
            data: null
        };
    }

    const { username, phone } = data;

    // 检查用户名是否与其他用户重复
    if (username) {
        const isUsernameExist = mockUsers.some(user =>
            user.username === username && user.id !== id
        );
        if (isUsernameExist) {
            return {
                code: 10008,
                msg: "用户名已存在",
                data: null
            };
        }
    }

    // 检查手机号是否与其他用户重复
    if (phone) {
        const isPhoneExist = mockUsers.some(user =>
            user.phone === phone && user.id !== id
        );
        if (isPhoneExist) {
            return {
                code: 10002,
                msg: "手机号已被注册",
                data: null
            };
        }
    }

    // 更新模拟用户数据库中的用户信息
    mockUsers[userIndex] = {
        ...mockUsers[userIndex],
        ...data
    };

    // 添加管理员视图所需的额外字段
    const updatedUser = extendedUserInfo({
        ...mockUsers[userIndex],
        updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    });

    return {
        code: 0,
        msg: "用户信息更新成功",
        data: updatedUser
    };
};

/**
 * 模拟删除用户API
 */
export const deleteUser = (id: string) => {
    const userIndex = mockUsers.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return {
            code: 10004,
            msg: "用户不存在",
            data: null
        };
    }

    // 从模拟用户数据库中移除用户
    mockUsers.splice(userIndex, 1);

    return {
        code: 0,
        msg: "用户已删除",
        data: null
    };
};

export default {
    getUserList,
    getUserDetail,
    createUser,
    updateUser,
    deleteUser
}; 