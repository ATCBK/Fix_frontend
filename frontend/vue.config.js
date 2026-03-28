const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
    publicPath: '/',
    css: {
        loaderOptions: {
            postcss: {
                postcssOptions: require('./postcss.config')
            }
        }
    },
    devServer: {
        open: true,
        port: 3001,
        historyApiFallback: true,
        // 配置客户端覆盖层
        client: {
            webSocketURL: 'auto://0.0.0.0:0/ws',
            overlay: {
                // 定义错误过滤函数
                runtimeErrors: (error) => {
                    // 忽略ResizeObserver错误
                    if (error.message && error.message.includes('ResizeObserver loop')) {
                        return false;
                    }
                    // 显示其他运行时错误
                    return true;
                },
            },
        },
    },
    // 指定TypeScript入口文件
    configureWebpack: {
        entry: {
            app: './src/main.ts'
        },
        resolve: {
            extensions: ['.ts', '.tsx', '.js', '.jsx', '.vue', '.json']
        }
    }
});