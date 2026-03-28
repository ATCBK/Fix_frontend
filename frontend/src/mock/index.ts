/**
 * Mock数据统一导出
 */
import adminMock from './adminMock';
import authMock from './authMock';
import userMock from './userMock';
import { isMockEnabled } from './mockConfig';

export {
    adminMock,
    authMock,
    userMock,
    isMockEnabled
};

export default {
    admin: adminMock,
    auth: authMock,
    user: userMock
}; 