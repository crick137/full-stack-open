# Bloglist — Full Stack Open Part 4

Full Stack Open Part 4（Testing Express servers, user administration）练习 4.1–4.23 的博客列表后端。

## 练习覆盖

- **4.1–4.2**：把博客后端按课程结构拆成模块（`index.js`、`app.js`、`utils/config.js`、`utils/logger.js`、`utils/middleware.js`、`controllers/blogs.js`、`models/blog.js`）。
- **4.3–4.7**：Jest 单元测试（`dummy`、`totalLikes`、`favoriteBlog`、`mostBlogs`、`mostLikes`）。
- **4.8–4.14**：supertest API 测试（JSON 返回、`id` 字段、POST 创建、`likes` 默认 0、缺 `title`/`url` 返回 400、DELETE、PUT）。
- **4.15–4.23**：用户管理与 token 认证（`POST /api/users`、bcrypt 密码哈希、用户名与密码至少 3 个字符且用户名唯一、博客关联创建者、JWT token 认证、`tokenExtractor` 与 `userExtractor` 中间件、只有创建者能删除博客、无 token 新增博客返回 401）。

## 运行

```bash
npm install
npm run dev    # 开发模式，NODE_ENV=development
npm start      # 生产模式
npm test       # Jest 测试，NODE_ENV=test
npm run lint   # ESLint
```

## 环境变量（`.env`，不提交进仓库）

参考 `.env.example`：

```
PORT=3003
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.r7r72je.mongodb.net/bloglist?retryWrites=true&w=majority&appName=Cluster0
TEST_MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.r7r72je.mongodb.net/bloglist-test?retryWrites=true&w=majority&appName=Cluster0
SECRET=<a-random-secret-string>
```

- `MONGODB_URI`：开发/生产数据库，MongoDB Atlas Cluster0 的 `bloglist` 库。
- `TEST_MONGODB_URI`：测试数据库，Atlas Cluster0 上另建的 `bloglist-test` 库，与 Part 3 的 `phonebook` 库分开。
- `SECRET`：JWT 签名密钥，自行生成随机串，只放 `.env`，绝不提交。

## 关于测试数据库的说明

代码默认用 `.env` 的 `MONGODB_URI` / `TEST_MONGODB_URI` 连接 Atlas。测试启动时，若未设置 `TEST_MONGODB_URI`，`tests/test_helper.js` 会改用 `mongodb-memory-server` 在内存中启动一个 MongoDB 实例跑全部测试（因为 StackBlitz 容器网络连不上 Atlas，见仓库根目录 README 的说明）；设置了 `TEST_MONGODB_URI` 时，测试直接使用 Atlas 上的 `bloglist-test` 库。

仓库配置了 GitHub Actions（`.github/workflows/part4-tests.yml`），每次推送涉及 `part4/**` 的更改时，CI 会自动用仓库密钥中的 `TEST_MONGODB_URI`（Atlas `bloglist-test` 库）与 `SECRET` 运行 `npm test` 与 `npm run lint`。
