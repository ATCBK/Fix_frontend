import { LoginPayload, RegisterPayload } from '../store/userStore';
import { mockUsers, setCurrentUserId } from './userMock';

/**
 * 认证相关API的Mock数据
 */

// 模拟用户数据库的密码信息（真实用户信息存储在userMock.ts中）
const mockUserPasswords = [
    {
        id: "1",
        phone: "13800138000",
        password: "123456"
    },
    {
        id: "2",
        phone: "13900139000",
        password: "123456"
    },
    {
        id: "3",
        phone: "15287194420",
        password: "1111111a"
    },
    {
        id: "4",
        phone: "13566778899",
        password: "123456"
    },
    {
        id: "5",
        phone: "18912345678",
        password: "123456"
    },
    {
        id: "6",
        phone: "17698765432",
        password: "123456"
    }
];

// 模拟发送的验证码
const mockVerificationCodes = new Map<string, string>();

/**
 * 生成模拟token
 * 格式: mock_token_{用户ID}_{时间戳}
 */
const generateMockToken = (userId: string): string => {
    return `mock_token_${userId}_${Date.now()}`;
};

/**
 * 模拟登录API
 */
export const login = (loginData: LoginPayload) => {
    const { phone, password } = loginData;

    // 查找用户密码信息
    const userPassword = mockUserPasswords.find(user => user.phone === phone);

    // 用户不存在
    if (!userPassword) {
        return {
            code: 10004,
            msg: "用户不存在",
            data: null
        };
    }

    // 密码错误
    if (userPassword.password !== password) {
        return {
            code: 10003,
            msg: "用户名或密码错误",
            data: null
        };
    }

    // 查找用户详细信息
    const user = mockUsers.find(user => user.id === userPassword.id);
    if (!user) {
        return {
            code: 10005,
            msg: "用户数据异常",
            data: null
        };
    }

    // 设置当前用户ID
    setCurrentUserId(user.id);

    // 生成token
    const token = generateMockToken(user.id);

    // 登录成功，返回用户信息和token
    return {
        code: 0,
        msg: "登录成功",
        data: {
            id: user.id,
            token: token,
            username: user.username,
            phone: user.phone,
            avatar: user.avatar,
            role: user.role
        }
    };
};

/**
 * 模拟发送验证码API
 */
export const sendVerificationCode = (phone: string, isRegister: boolean = true) => {
    // 检查手机号格式
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        return {
            code: 10001,
            msg: "手机号格式错误",
            data: null
        };
    }

    // 如果是注册，检查手机号是否已注册
    if (isRegister) {
        const existingUser = mockUserPasswords.find(user => user.phone === phone);
        if (existingUser) {
            return {
                code: 10002,
                msg: "该手机号已注册",
                data: null
            };
        }
    } else {
        // 如果是重置密码，检查手机号是否存在
        const existingUser = mockUserPasswords.find(user => user.phone === phone);
        if (!existingUser) {
            return {
                code: 10004,
                msg: "该手机号未注册",
                data: null
            };
        }
    }

    // 模拟生成6位验证码
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // 存储验证码（实际应用中会有过期时间）
    mockVerificationCodes.set(phone, code);

    // 模拟控制台输出验证码，便于调试
    console.log(`【Mock】手机号 ${phone} 的验证码: ${code}`);

    return {
        code: 0,
        msg: "验证码已发送",
        data: null
    };
};

/**
 * 模拟注册API
 */
export const register = (registerData: RegisterPayload) => {
    const { username, phone, verificationCode, password } = registerData;

    // 检查手机号是否已注册
    const existingUserPhone = mockUserPasswords.find(user => user.phone === phone);
    if (existingUserPhone) {
        return {
            code: 10002,
            msg: "该手机号已注册",
            data: null
        };
    }

    // 检查用户名是否已存在
    const existingUsername = mockUsers.find(user => user.username === username);
    if (existingUsername) {
        return {
            code: 10008,
            msg: "用户名已存在",
            data: null
        };
    }

    // 验证验证码
    const storedCode = mockVerificationCodes.get(phone);
    if (!storedCode || storedCode !== verificationCode) {
        return {
            code: 10006,
            msg: "验证码错误或已过期",
            data: null
        };
    }

    // 创建新用户
    const newUserId = (mockUsers.length + 1).toString();

    // 添加用户密码信息
    mockUserPasswords.push({
        id: newUserId,
        phone,
        password
    });

    // 添加用户详细信息
    const newUser = {
        id: newUserId,
        username,
        phone,
        avatar: "https://example.com/avatars/default.png",
        role: "user"
    };
    mockUsers.push(newUser);

    // 清除验证码
    mockVerificationCodes.delete(phone);

    // 设置当前用户ID
    setCurrentUserId(newUserId);

    // 生成token
    const token = generateMockToken(newUserId);

    // 返回注册成功响应
    return {
        code: 0,
        msg: "注册成功",
        data: {
            id: newUserId,
            token: token,
            username,
            phone,
            role: "user"
        }
    };
};

/**
 * 模拟重置密码API
 */
export const resetPassword = (resetData: { phone: string; code: string; newPassword: string }) => {
    const { phone, code, newPassword } = resetData;

    // 检查手机号是否存在
    const userIndex = mockUserPasswords.findIndex(user => user.phone === phone);
    if (userIndex === -1) {
        return {
            code: 10004,
            msg: "该手机号未注册",
            data: null
        };
    }

    // 验证验证码
    const storedCode = mockVerificationCodes.get(phone);
    if (!storedCode || storedCode !== code) {
        return {
            code: 10006,
            msg: "验证码错误或已过期",
            data: null
        };
    }

    // 更新密码
    mockUserPasswords[userIndex].password = newPassword;

    // 清除验证码
    mockVerificationCodes.delete(phone);

    return {
        code: 0,
        msg: "密码重置成功",
        data: null
    };
};

/**
 * 模拟获取Coze OAuth Token API
 */
export const getCozeOAuthToken = (params: { sessionName: string }) => {
    const { sessionName } = params;

    // 检查会话名参数
    if (!sessionName || sessionName.trim() === '') {
        return {
            code: 10001,
            msg: "会话名不能为空",
            data: null
        };
    }

    // 生成模拟的OAuth Token
    const mockOAuthToken = `mock_coze_oauth_token_${sessionName}_${Date.now()}`;

    return {
        code: 0,
        msg: "success",
        data: {
            token: mockOAuthToken
        }
    };
};

export default {
    login,
    sendVerificationCode,
    register,
    resetPassword,
    getCozeOAuthToken
}; 