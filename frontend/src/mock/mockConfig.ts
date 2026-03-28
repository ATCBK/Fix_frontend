/**
 * Mock配置
 */

// 是否启用mock
// 可以通过环境变量或其他配置方式控制
export const ENABLE_MOCK = process.env.NODE_ENV === 'development';

// 按模块配置mock开关
export const MODULE_MOCK_CONFIG = {
    admin: false,
    auth: false,
    user: false
};

// 判断某个模块是否启用mock
export function isMockEnabled(module: keyof typeof MODULE_MOCK_CONFIG): boolean {
    return ENABLE_MOCK && MODULE_MOCK_CONFIG[module];
} 