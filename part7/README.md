# Full Stack Open — Part 7

本目录对应 Full Stack Open Part 7 的练习 7.1–7.20。

## 目录结构

- `routed-anecdotes/`：练习 7.1–7.6，带路由的 anecdote 应用（React Router + 自定义 hooks + json-server）
- `routed-anecdotes-tests/`：`routed-anecdotes` 的 Playwright 测试（含 hooks 结构静态检查）
- `bloglist/`：练习 7.7–7.20，博客应用（前后端同仓库）
  - `client/`：React 前端（Zustand 状态管理）
  - `server/`：Express + Mongoose 后端
- `bloglist-tests/`：`bloglist` 的 Playwright 测试（评论、Error boundary、Page not found、persistentUser、用户视图）

## routed-anecdotes

```bash
cd routed-anecdotes
npm install
npm run server   # json-server，端口 3001
npm run dev      # Vite 开发服务器，端口 5173
```

## bloglist

```bash
cd bloglist
npm install
npm run dev                    # 前后端同时启动：客户端 5173，后端 3001
npm run build && npm start     # 生产模式：构建前端并由后端在 3001 端口提供静态文件与 API
```

后端需要 MongoDB（`MONGODB_URI`，默认 `mongodb://localhost:27017/bloglist`）。

## 练习映射

- 7.1–7.6：`routed-anecdotes`，`useField`（含 reset）与 `useAnecdotes`（获取、新增、删除）
- 7.7：前后端合到 `bloglist/`，`npm run dev` 与 `npm run build && npm start` 均已验证
- 7.8：Error boundary（`client/src/components/ErrorBoundary.jsx`）
- 7.9：不存在的路由显示 Page not found（`client/src/components/NotFound.jsx`）
- 7.10：Prettier（`client/.prettierrc`，`npm run format` / `format:check`）
- 7.11–7.14：Zustand 状态管理（`client/src/stores/`：通知、博客、登录用户）
- 7.15：`persistentUser` 服务（`client/src/services/persistentUser.js`）与表单 `useField`
- 7.16–7.17：用户视图与单个用户视图（`client/src/components/Users.jsx`、`User.jsx`）
- 7.18–7.19：博客评论（后端 `POST /api/blogs/:id/comments`，前端评论区）
- 7.20：样式改进（`client/src/index.css`）

## 测试

- `routed-anecdotes`：`npm run lint`、`npm run build`
- `bloglist/client`：`npm run lint`、`npm test`（Vitest）、`npm run build`、`npm run format:check`
- `bloglist/server`：`npm run lint`、`npm test`（Jest，38 个测试）
- Playwright：`routed-anecdotes-tests`（`npm test`，20 个测试）、`bloglist-tests`（`npm test`）

### 环境说明

- 服务端 Jest 测试脚本使用 `node --experimental-vm-modules` 运行 Jest：mongodb 驱动 7.x 通过动态 `import('os')` 解析 runtime 适配器，Jest 的 vm 沙箱在没有该 flag 时会拒绝动态 import，导致 client metadata 缺失 driver、服务端拒绝连接。
- 本地首次运行 Playwright 测试前需安装浏览器系统依赖：`npx playwright install-deps chromium`（GitHub Actions 工作流中使用 `npx playwright install --with-deps chromium`）。
