# CLAUDE.md 项目约束

## 项目特定指令

- **重要**：当遇到问题时，优先考虑编译错误而不是缓存问题。TypeScript 编译错误必须立即修复。

### 🎯 核心开发原则（实战总结）

#### 🔧 代码修改七原则

1. **单一职责原则** - 每个服务、方法只负责一个明确的职责域，避免职责混乱
2. **最简代码原则** - 不做向后兼容，宁愿破坏性更新也要保证代码最简化，删除所有冗余代码
3. **类型严格原则** - 所有 TypeScript 类型必须正确，不使用 any，编译错误必须立即修复
4. **KISS 原则** - 保持简单直接，如果需要解释就是太复杂了
5. **文档置信度原则** - 绝不基于推测写代码，必须基于真实可验证的技术文档。特别是涉及支付、数据库、API 等关键功能时，如果文档置信度不高，必须停止并要求用户提供准确资料

#### 📋 任务执行标准流程

1. **修改前说明** - 每次修改任何文件前，必须告诉用户修改原因和遵循的核心原则
2. **完整阅读** - 完整阅读所有相关文件，一行都不能少，识别功能重叠和架构模式
3. **TodoWrite 管理** - 使用 TodoWrite 工具规划和跟踪任务进度，确保不遗漏任务
4. **编译优先** - 每次修改后立即检查编译，TypeScript 编译错误优先于缓存问题
5. **功能检查** - 修改后检查是否有重复功能，遵循单一职责原则

### 联网信息获取

- 联网信息获取优先使用你的搜索工具。如果搜索结果不全，可以把搜到的链接使用用户级 mcp 工具"puppeteer"进一步打开检索。
- **重要**：使用 Puppeteer 工具时，必须设置大分辨率窗口（如 1920x1080 或更大），以确保能够看到完整的网页内容和详细信息，避免因窗口过小导致重要信息被隐藏或截断。
## Project Overview

云梦智联 (Yunmeng Zhihui) enterprise official website. This is a **frontend-only** repository located entirely under `frontend/`. Built with Vue 3 + TypeScript + Ant Design Vue 4 + TailwindCSS 3, using Vue CLI as the build tool.

## Commands

All commands run from `frontend/`:

```bash
cd frontend
npm run dev      # Start dev server on port 3001 (auto-opens browser)
npm run build    # Production build
npm run lint     # ESLint check
```

## Architecture

### Three-Layer Data Flow

```
Views/Components → Services → API/Mock → Backend
```

- **Views** call **Services** (never API directly)
- **Services** check `isMockEnabled()` to decide between real API calls or mock data
- **API layer** (`src/api/`) wraps Axios with interceptors and typed responses
- **Pinia store** (`src/store/userStore.ts`) manages auth state (JWT token) with persistence

### Key Directories (`frontend/src/`)

- `views/` — Page components organized by feature (home, products, services, cases, auth, admin, profile, team, history)
- `components/` — Shared layout components: Header, Footer, BackToTop
- `services/` — Business logic bridge: authService, userService, adminService
- `api/` — HTTP layer: `request.ts` (Axios wrapper), auth/user/admin endpoint modules, `types/`
- `store/` — Pinia user store with sessionStorage/localStorage persistence
- `mock/` — Mock data system with per-module toggles (`mockConfig.ts`)
- `json/` — Data-driven page content (product.json, networkService.json, customService.json, case.json)
- `utils/` — Coze AI chatbot SDK integration and session management
- `router/` — Vue Router with auth guards and admin role checks
- `styles/` — Global CSS variables and TailwindCSS directives

### Data-Driven Pages

Products, Network Services, and Custom Services pages are driven by JSON files in `src/json/`. Each has a corresponding `*Data.ts` processor that imports JSON, resolves image paths, and transforms the data for rendering. To update page content, edit the JSON files — see `docs/*页面维护方法.md` for details.

### Authentication

- JWT-based auth stored in Pinia with persistence (sessionStorage default, localStorage for "remember me")
- Route guards in `router/index.ts` protect `/profile` (requires auth) and `/admin/*` (requires admin role)
- Token is decoded client-side via `jwt-decode` to extract user info
- Auto-login attempted on app mount in `App.vue`

### Mock System

Controlled by `src/mock/mockConfig.ts`. Each module (auth, user, admin) can be toggled independently. Currently defaults to **disabled** (real API calls). Services use `isMockEnabled(module)` to branch between mock and real implementations.

### AI Customer Service (Coze)

Integrated via `src/utils/coze.ts`. Uses Coze Chat SDK with OAuth 2.0 authentication. Session IDs managed by `sessionManager.ts` to ensure conversation continuity across page navigations.

### Styling

Combination of TailwindCSS utilities and global CSS custom properties in `src/styles/global.css`. Custom max-width breakpoints defined in `tailwind.config.js` (max-sm, max-md, max-lg, max-xl, max-900). Primary theme color is `#1890ff` (Ant Design blue).

### API Base URL

Configured in `src/api/request.ts`. Currently points to a natapp tunnel URL — this changes frequently and needs updating when the tunnel restarts.

## Path Alias

`@/*` maps to `src/*` (configured in both `tsconfig.json` and `vue.config.js`).
