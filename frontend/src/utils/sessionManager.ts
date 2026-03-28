import { v4 as uuidv4 } from 'uuid';

/**
 * 会话ID本地存储的键名
 */
const SESSION_ID_KEY = 'coze_user_session_name';

/**
 * 生成或获取用户会话名称
 * 首次调用时会生成新的UUID并存储到localStorage
 * 后续调用会从localStorage中获取已存在的会话名称
 * 同时会将会话名称存入sessionStorage用于当前会话管理
 * 
 * @returns {string} 用户会话名称
 */
export const getSessionName = (): string => {
    // 首先尝试从sessionStorage获取(当前会话)
    let sessionName = sessionStorage.getItem(SESSION_ID_KEY);

    if (sessionName) {
        return sessionName;
    }

    // 如果sessionStorage中没有，则尝试从localStorage获取(跨会话持久化)
    sessionName = localStorage.getItem(SESSION_ID_KEY);

    // 如果localStorage中也没有，则生成新的UUID
    if (!sessionName) {
        sessionName = uuidv4();

        // 存储到localStorage用于持久化
        localStorage.setItem(SESSION_ID_KEY, sessionName);
    }

    // 同时存储到sessionStorage用于当前会话管理
    sessionStorage.setItem(SESSION_ID_KEY, sessionName);

    return sessionName;
};

/**
 * 重置用户会话名称
 * 清除localStorage和sessionStorage中的会话名称
 * 并生成一个新的会话名称
 * 
 * @returns {string} 新的用户会话名称
 */
export const resetSessionName = (): string => {
    localStorage.removeItem(SESSION_ID_KEY);
    sessionStorage.removeItem(SESSION_ID_KEY);
    return getSessionName();
};

/**
 * 检查是否已存在会话名称
 * 
 * @returns {boolean} 是否已存在会话名称
 */
export const hasSessionName = (): boolean => {
    return !!localStorage.getItem(SESSION_ID_KEY) || !!sessionStorage.getItem(SESSION_ID_KEY);
}; 