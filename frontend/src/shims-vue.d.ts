/* eslint-disable */
declare module '*.vue' {
    import type { DefineComponent } from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
}

declare module 'jwt-decode' {
    export function jwtDecode(token: string): any
    export default jwtDecode
} 