import { createApp } from 'vue';
import Antd from 'ant-design-vue';
import router from './router/index';
import { createPinia } from 'pinia';
import App from './App.vue';
import 'ant-design-vue/dist/reset.css';
import './index.css';
import './styles/global.css';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

// main.js 或入口文件
const ignoreErrors = [
    "ResizeObserver loop completed with undelivered notifications",
    "ResizeObserver loop limit exceeded"
];

window.addEventListener('error', e => {
    let errorMsg = e.message;
    ignoreErrors.forEach(m => {
        if (errorMsg.startsWith(m)) {
            console.error(errorMsg);
            if (e.error) {
                console.error(e.error.stack);
            }

            // 隐藏开发环境 overlay 报错界面
            const resizeObserverErrDiv = document.getElementById(
                'webpack-dev-server-client-overlay-div'
            );
            const resizeObserverErr = document.getElementById(
                'webpack-dev-server-client-overlay'
            );
            if (resizeObserverErr) {
                resizeObserverErr.setAttribute('style', 'display: none');
            }
            if (resizeObserverErrDiv) {
                resizeObserverErrDiv.setAttribute('style', 'display: none');
            }
        }
    });
});

const app = createApp(App);
const pinia = createPinia();

// 使用持久化插件
pinia.use(piniaPluginPersistedstate);

// 添加调试信息
app.use(Antd);
app.use(router);
app.use(pinia);

app.mount('#app'); 