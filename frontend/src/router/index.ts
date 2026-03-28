import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useUserStore } from '../store/userStore';

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Layout',
        component: () => import('../views/Layout.vue'),
        children: [
            {
                path: '',
                name: 'Home',
                component: () => import('../views/home/Home.vue'),
                meta: { title: '首页 - 云梦智联' }
            },
            {
                path: 'cases',
                name: 'Cases',
                component: () => import('../views/cases/Cases.vue'),
                meta: { title: '案例 - 云梦智联' }
            },
            {
                path: 'history',
                name: 'History',
                component: () => import('../views/history/History.vue'),
                meta: { title: '公司历程 - 云梦智联' }
            },
            {
                path: 'team',
                name: 'Team',
                component: () => import('../views/team/Team.vue'),
                meta: { title: '创始团队 - 云梦智联' }
            },
            {
                path: 'profile',
                name: 'Profile',
                component: () => import('../views/profile/Profile.vue'),
                meta: {
                    title: '个人中心 - 云梦智联',
                    requiresAuth: true
                }
            },
            {
                path: 'admin/users',
                name: 'UserManagement',
                component: () => import('../views/admin/UserManagement.vue'),
                meta: {
                    title: '用户管理 - 云梦智联',
                    requiresAuth: true,
                    requiresAdmin: true
                }
            }
        ]
    },
    {
        path: '/auth',
        name: 'Auth',
        component: () => import('../views/auth/AuthLayout.vue'),
        children: [
            {
                path: 'login',
                name: 'Login',
                component: () => import('../views/auth/Login.vue'),
                meta: { title: '登录 - 云梦智联' }
            },
            {
                path: 'register',
                name: 'Register',
                component: () => import('../views/auth/Register.vue'),
                meta: { title: '注册 - 云梦智联' }
            },
            {
                path: 'forgot-password',
                name: 'ForgotPassword',
                component: () => import('../views/auth/ForgotPassword.vue'),
                meta: { title: '忘记密码 - 云梦智联' }
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('../views/NotFound.vue'),
        meta: { title: '页面未找到 - 云梦智联' }
    }
];

// 使用HTML5的history模式创建路由
const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        el: to.hash,
                        top: 80,
                        behavior: 'smooth'
                    });
                }, 500);
            });
        } else if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    }
});

// 全局前置守卫，设置页面标题和检查登录状态
router.beforeEach(async (to, from, next) => {
    // 设置页面标题
    document.title = to.meta.title as string || '云梦智联';

    // 获取用户store
    const userStore = useUserStore();

    // 检查路由是否需要认证
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

    // 检查路由是否需要管理员权限
    const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin);

    // 如果路由需要认证且用户未登录，则重定向到登录页
    if (requiresAuth && !userStore.isLoggedIn) {
        next({
            path: '/auth/login',
            query: { redirect: to.fullPath }
        });
    }
    // 如果路由需要管理员权限，检查用户是否是管理员
    else if (requiresAdmin && userStore.isLoggedIn) {
        // 调用API获取最新的管理员状态
        const isAdmin = await userStore.isUserAdmin();
        if (!isAdmin) {
            // 如果不是管理员，重定向到首页
            next({ path: '/' });
        } else {
            next();
        }
    }
    // 如果用户已登录且尝试访问登录/注册页面，则重定向到首页
    else if (userStore.isLoggedIn && to.path.startsWith('/auth')) {
        next({ path: '/' });
    }
    // 其他情况正常导航
    else {
        next();
    }
});

// 全局后置钩子，用于调试
router.afterEach((to, from) => {
    console.log(`路由完成: ${to.path}`);
});

export default router; 