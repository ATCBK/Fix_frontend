/**
 * API请求工具封装
 */
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { ApiResponse } from './types';

// 创建axios实例
const request = axios.create({
    baseURL: 'http://zd298663.natappfree.cc', // 根据实际情况调整API基础路径
    timeout: 10000,  // 请求超时时间
});

// 请求拦截器
request.interceptors.request.use(
    (config) => {
        // 移除了JWT令牌校验部分
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
request.interceptors.response.use(
    (response: AxiosResponse) => {
        const res = response.data as ApiResponse;
        // 根据code判断是否成功
        if (res.code !== 0) {
            // 处理业务错误
            console.error(res.msg || '操作失败');
            return Promise.reject(new Error(res.msg || '操作失败'));
        }
        return Promise.resolve(res) as any;
    },
    (error) => {
        console.error('请求错误: ' + error.message);
        return Promise.reject(error);
    }
);

// 添加token到请求头的辅助函数
export function withToken(token: string | null | undefined, config: AxiosRequestConfig = {}): AxiosRequestConfig {
    if (!token) return config;

    return {
        ...config,
        headers: {
            ...config.headers,
            Authorization: `Bearer ${token}`
        }
    };
}

// 封装GET请求
export function get<T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return request.get(url, { params, ...config }) as unknown as Promise<ApiResponse<T>>;
}

// 封装POST请求
export function post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return request.post(url, data, config) as unknown as Promise<ApiResponse<T>>;
}

// 封装PUT请求
export function put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return request.put(url, data, config) as unknown as Promise<ApiResponse<T>>;
}

// 封装DELETE请求
export function del<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return request.delete(url, config) as unknown as Promise<ApiResponse<T>>;
}

export default request; 