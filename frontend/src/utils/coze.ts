/**
 * Coze SDK 服务
 * 提供 Coze SDK 初始化和相关功能
 */

import authService from '../services/authService';
import { getSessionName } from './sessionManager';
import { isMockEnabled } from '../mock';
/**
 * Coze SDK 配置
 */
const COZE_CONFIG = {
    BOT_ID: '7522081713120591914',
    TITLE: 'Coze',
    OAUTH_API_URL: 'https://api.coze.cn/api/permission/oauth2/token'
};

/**
 * 初始化 Coze SDK
 * 获取 OAuth token 并初始化 Coze Web SDK
 * 
 * @param {Object} options 可选配置参数
 * @param {string} options.botId 机器人ID，默认使用配置中的BOT_ID
 * @param {string} options.title 聊天窗口标题，默认使用配置中的TITLE
 * @returns {Promise<boolean>} 初始化是否成功
 */
export const initCozeSdk = async (options?: { botId?: string; title?: string }): Promise<boolean> => {
    try {
        if (typeof window === 'undefined' || !window.CozeWebSDK) {
            console.error('CozeWebSDK 未加载，请确认相关脚本已正确引入');
            return false;
        }
        let tokenInfo = null;
        if (isMockEnabled('auth')) {
            //使用mock数据测试
            tokenInfo = {
                accessToken: '',
                expiresIn: 10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
            }
        } else {
            //获取 Coze OAuth Access Token
            tokenInfo = await getCozeOAuthAccessToken();

            if (!tokenInfo || !tokenInfo.accessToken) {
                console.error('获取 Coze OAuth Access Token 失败');
                return false;
            }
        }


        // 初始化 Coze Web SDK
        new window.CozeWebSDK.WebChatClient({
            config: {
                bot_id: options?.botId || COZE_CONFIG.BOT_ID,
            },
            componentProps: {
                title: options?.title || COZE_CONFIG.TITLE,
            },
            auth: {
                type: 'token',
                token: tokenInfo.accessToken,
                // 刷新 token 的回调函数
                onRefreshToken: async function () {
                    // 当 token 需要刷新时重新获取
                    const refreshTokenInfo = await getCozeOAuthAccessToken();
                    return refreshTokenInfo ? refreshTokenInfo.accessToken : '';
                }
            },
            ui: {
                base: {
                    icon: require('../assets/images/home/customer_service.png'),
                    zIndex: 9999
                },
                header: {
                    isShow: false
                },
                footer: {
                    isShow: true,
                    expressionText: 'Powered by 云梦智联',
                }
            },
            chatbot: {
                title: "云梦智联AI客服",
                uploadable: false,
                isNeedAudio: false,
                isNeedFunctionCallMessage: false,
            }

        });

        console.log('Coze SDK 初始化成功');
        return true;
    } catch (error) {
        console.error('初始化 Coze SDK 失败:', error);
        return false;
    }
};

/**
 * 获取Coze OAuth Access Token
 * 根据JWT Token获取OAuth Access Token
 * 参考文档: https://www.coze.cn/open/docs/developer_guides/oauth_jwt#a458f4b1
 * 
 * @returns {Promise<{accessToken: string; expiresIn: number} | null>} 返回访问令牌和过期时间，失败返回null
 */
export const getCozeOAuthAccessToken = async (): Promise<{ accessToken: string; expiresIn: number } | null> => {
    try {
        // 获取会话名称
        const sessionName = getSessionName();

        // 从后端获取JWT令牌
        const result = await authService.getCozeOAuthToken({ sessionName });

        if (!result.success || !result.data?.token) {
            console.error('获取Coze JWT Token失败:', result.msg);
            return null;
        }

        // 根据JWT令牌获取OAuth Access Token
        const response = await fetch(COZE_CONFIG.OAUTH_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${result.data.token}`
            },
            body: JSON.stringify({
                grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer'
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('获取Coze OAuth Access Token失败:', errorData);
            return null;
        }

        const data = await response.json();

        // 返回访问令牌和过期时间
        return {
            accessToken: data.access_token,
            expiresIn: data.expires_in
        };
    } catch (error) {
        console.error('获取Coze OAuth Access Token过程中出错:', error);
        return null;
    }
};

/**
 * 声明 CozeWebSDK 全局变量
 */
declare global {
    interface Window {
        CozeWebSDK: {
            WebChatClient: new (options: any) => any;
        };
    }
}

export default {
    initCozeSdk,
    getCozeOAuthAccessToken
}; 