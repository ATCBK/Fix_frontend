# 云梦智联企业官网前端API模块

这个目录包含了对云梦智联企业官网后端API的封装，用于前端统一管理API请求。

## 目录结构

```
api/
├── index.ts          # API模块统一导出
├── request.ts        # 网络请求工具封装
├── types/            # API相关类型定义
│   └── index.ts      # 类型定义导出
├── auth.ts           # 认证相关API
├── user.ts           # 用户相关API
└── admin.ts          # 管理员相关API
```

## 类型定义

在 `types/index.ts` 文件中定义了以下主要类型：

- `ApiResponse<T>`: API统一响应结构
- `UserInfo`: 用户信息类型
- `PaginationData<T>`: 分页数据结构
- `RegisterParams`: 注册参数
- `SendCodeParams`: 发送验证码参数
- `LoginParams`: 登录参数
- `ResetPasswordParams`: 重置密码参数
- `UpdateProfileParams`: 修改用户信息参数
- `GetUsersParams`: 管理员查询用户列表参数
- `AdminUserParams`: 管理员创建/修改用户参数

在 `admin.ts` 中定义了管理员API专用类型：

- `UserBasic`: 用户基本信息类型
- `UserListParams`: 用户列表查询参数类型
- `UserListResponse`: 用户列表响应类型
- `UserCreateRequest`: 用户创建请求类型
- `UserUpdateRequest`: 用户更新请求类型

## 使用方法

### 导入API

```typescript
// 导入整个API模块
import api from '@/api';

// 或者按需导入特定模块
import { authAPI, userAPI, adminAPI } from '@/api';

// 导入类型
import type { UserInfo, ApiResponse } from '@/api';
```

### 认证API示例

```typescript
// 登录
const handleLogin = async () => {
  try {
    const response = await authAPI.login({
      phone: '12345678910',
      password: '123456'
    });
    console.log('登录成功:', response.data);
  } catch (error) {
    console.error('登录失败:', error);
  }
};

// 发送验证码
const handleSendCode = async () => {
  try {
    await authAPI.sendRegisterCode({ phone: '12345678910' });
    console.log('验证码已发送');
  } catch (error) {
    console.error('发送失败:', error);
  }
};

// 注册
const handleRegister = async () => {
  try {
    const response = await authAPI.register({
      username: '新用户',
      password: '123456',
      phone: '12345678910',
      code: '123456'
    });
    console.log('注册成功:', response.data);
  } catch (error) {
    console.error('注册失败:', error);
  }
};
```

### 用户API示例

```typescript
// 获取用户信息（需要token）
const getUserInfo = async (token: string) => {
  try {
    const response = await userAPI.getProfile(token);
    console.log('用户信息:', response.data);
  } catch (error) {
    console.error('获取失败:', error);
  }
};

// 修改个人信息（需要token）
const updateUserInfo = async (token: string) => {
  try {
    const response = await userAPI.updateProfile({ username: '新用户名' }, token);
    console.log('更新成功:', response.data);
  } catch (error) {
    console.error('更新失败:', error);
  }
};

// 修改密码（需要token）
const changePassword = async (token: string) => {
  try {
    const response = await userAPI.updateProfile({
      oldPassword: '旧密码',
      newPassword: '新密码'
    }, token);
    console.log('密码修改成功:', response.data);
  } catch (error) {
    console.error('密码修改失败:', error);
  }
};

// 上传头像（需要token）
const uploadUserAvatar = async (file: File, token: string) => {
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    const response = await userAPI.uploadAvatar(formData, token);
    console.log('上传成功:', response.data.avatar);
  } catch (error) {
    console.error('上传失败:', error);
  }
};
```

### 管理员API示例

```typescript
// 获取用户列表（需要token）
const getUserList = async (token: string) => {
  try {
    const response = await adminAPI.getUserList({
      page: 1,
      pageSize: 10,
      username: '关键词',  // 可选
      phone: '手机号',    // 可选
      role: 'admin',     // 可选
      is_active: 1       // 可选
    }, token);
    console.log('用户列表:', response.data.list);
    console.log('总数:', response.data.total);
  } catch (error) {
    console.error('获取失败:', error);
  }
};

// 获取单个用户详情
const getUserDetail = async (userId: string, token: string) => {
  try {
    const response = await adminAPI.getUserDetail(userId, token);
    console.log('用户详情:', response.data);
  } catch (error) {
    console.error('获取用户详情失败:', error);
  }
};

// 创建用户
const createUser = async (token: string) => {
  try {
    const response = await adminAPI.createUser({
      username: '新用户',
      password: '123456',
      phone: '12345678910',
      role: 'user'
    }, token);
    console.log('创建成功:', response.data);
  } catch (error) {
    console.error('创建失败:', error);
  }
};

// 更新用户
const updateUser = async (userId: string, token: string) => {
  try {
    const response = await adminAPI.updateUser(userId, {
      username: '更新用户名',
      role: 'admin'
    }, token);
    console.log('更新成功:', response.data);
  } catch (error) {
    console.error('更新失败:', error);
  }
};

// 删除用户
const deleteUser = async (userId: string, token: string) => {
  try {
    await adminAPI.deleteUser(userId, token);
    console.log('删除成功');
  } catch (error) {
    console.error('删除失败:', error);
  }
};
```

## 统一响应处理

所有API请求的响应都会经过统一的响应拦截器处理:

1. 如果响应状态码不为0，会抛出异常，可以在catch中捕获
2. 成功的响应会返回原始的API响应对象，格式为:

```typescript
{
  code: 0,              // 0表示成功
  msg: "操作成功",       // 成功或失败的消息
  data: { ... }        // 业务数据
}
```

## 请求配置

API请求基于 axios 实现，主要配置如下:

- 基础URL: `/api`
- 超时时间: 10000ms (10秒)
- 请求拦截器: 可以在请求发出前进行处理
- 响应拦截器: 统一处理API响应，提取业务数据或抛出业务错误
- Token处理: 通过 `withToken` 函数添加认证令牌到请求头

我们封装了以下HTTP方法:

```typescript
// GET请求
get<T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>

// POST请求
post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>

// PUT请求
put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>

// DELETE请求
del<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
```

## 需要token的API

以下API需要在请求头中添加token：

1. 用户上传头像 - `POST /user/avatar`
2. 用户修改个人信息 - `PUT /user/profile` 
3. 获取个人信息 - `GET /user/profile`
4. 管理员获取用户列表 - `GET /admin/users`
5. 管理员获取单个用户详情 - `GET /admin/user/:id`
6. 管理员新增用户 - `POST /admin/user`
7. 管理员修改用户 - `PUT /admin/user/:id`
8. 管理员删除用户 - `DELETE /admin/user/:id`