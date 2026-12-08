# Full Stack Open Part 8 — GraphQL 图书馆应用

本目录为 Full Stack Open Part 8（GraphQL）的练习实现，练习 8.1–8.29。

## 目录结构

- `library-backend/`：Apollo Server 后端（Express + Mongoose + GraphQL 订阅）
- `library-frontend/`：Apollo Client 前端（Vite + React 19）
- `tests-chapter4/`：课程提供的后端测试（`node --test`，使用 mongodb-memory-server）
- `tests-chapter5/`：课程提供的端到端测试（Playwright）

## 练习对应关系

- 8.1–8.7：后端查询与变更（`bookCount`、`authorCount`、`allBooks`、`allAuthors`、作者/流派筛选、`addBook`、`editAuthor`）
- 8.8–8.12：前端 Authors/Books 视图、添加图书、设置作者出生年份
- 8.13–8.17：MongoDB（Mongoose）、`GraphQLError`、用户与 JWT 登录、`_resetDatabase`（仅测试环境）
- 8.18–8.24：登录、按流派列出图书、缓存更新、推荐视图
- 8.25–8.28：订阅（`bookAdded`）与 DataLoader（解决作者图书数的 n+1 查询问题）
- 8.29：仓库公开，全部测试通过

## 本地运行

后端：

```sh
cd library-backend
cp .env.example .env
# 在 .env 中填入 MONGODB_URI（Atlas Cluster0 的 library 库）与 JWT_SECRET
npm install
npm run dev
```

后端默认运行在 http://localhost:4000。

前端：

```sh
cd library-frontend
npm install
npm run dev
```

前端默认运行在 http://localhost:5173。

## 测试

后端测试（使用内存 MongoDB，无需真实数据库）：

```sh
cd tests-chapter4
npm install
npm test
```

端到端测试（Playwright）：

```sh
cd tests-chapter5
npm install
npx playwright install chromium --with-deps
npx playwright test
```

## 持续集成

`.github/workflows/test-chapter4.yml` 与 `test-chapter5.yml` 会在推送到 `main`/`master` 时自动运行上述两套测试。

说明：课程测试仓库（fullstack-hy2020/fs-graphql）中不存在 `tests-chapter2` 与 `test-chapter2.yml`，因此 8.1–8.7 的功能由 `tests-chapter4` 的查询/变更测试覆盖验证。

## 环境变量

真实的 `.env`（含 JWT 密钥与数据库连接串）不提交进仓库，只提交占位用的 `.env.example`。
