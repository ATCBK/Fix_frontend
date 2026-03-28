/**
 * 服务层统一导出
 */
import adminService from './adminService';
import authService from './authService';
import userService from './userService';

export {
    adminService,
    authService,
    userService
};

export default {
    admin: adminService,
    auth: authService,
    user: userService
}; 