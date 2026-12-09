# Part 13 — Using relational databases（使用关系型数据库）

本目录为 Full Stack Open Part 13 的练习 13.1–13.24（共 24 道），实现一个用 PostgreSQL + Sequelize 的博客列表后端。只做练习、不在 MOOC.fi 注册/登录/提交。

## 技术栈与约定

- PostgreSQL：本地 Docker 容器 `postgres:16-alpine`（不用教材示例的 Fly.io 云数据库、不绑卡）
- 连接串：环境变量 `DATABASE_URL`，密码与 JWT 密钥 `SECRET` 一律来自环境变量，不写死进代码或仓库；`.env` 已加入 `.gitignore`
- ORM：Sequelize；迁移：Umzug（迁移记录表为 `migrations`）
- 密码哈希：bcryptjs（与教材的 bcrypt 接口相同，无需原生编译）；测试：Node 内置 `node:test` + supertest

## 快速开始

```bash
# 1. 启动本地数据库（任选一种，效果相同）
docker run -d --name part13-postgres \
  -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD="$POSTGRES_PASSWORD" \
  -e POSTGRES_DB=blogs -p 5432:5432 postgres:16-alpine
# 或：docker compose up -d db   # 需先在 .env 中设置 POSTGRES_PASSWORD

# 2. 配置环境变量（不要提交 .env）
cp .env.example .env   # 按注释填入真实密码与随机 SECRET

# 3. 安装依赖、启动（启动时自动执行全部迁移）
npm install
npm start              # 监听 $PORT，默认 3001

# 4. 命令行打印博客（练习 13.3，用 pg 直连，不用 Sequelize）
npm run cli

# 5. 测试（启动时自动执行迁移，并先清空业务表）
npm test

# 6. 回滚最近一次迁移
npm run migration:down
```

## 练习完成情况（13.1–13.24，全部完成）

| 练习 | 内容 | 实现位置 |
| --- | --- | --- |
| 13.1 | 创建 PostgreSQL 数据库并连接后端 | 本地 Docker 容器 `postgres:16-alpine`，`DATABASE_URL` 环境变量，`util/db.js` |
| 13.2 | 不用 Sequelize、用 SQL 建 `blogs` 表并写入至少 2 篇博客 | `commands.sql`（`id/author/title/url/likes`），已实际执行验证 |
| 13.3 | 不用 Sequelize、用 `pg` 实现 CLI 打印全部博客 | `cli.js`，已实际运行验证 |
| 13.4 | 用 Sequelize 实现博客后端：`GET /api/blogs`、`POST /api/blogs`、`DELETE /api/blogs/:id` | `controllers/blogs.js`、`models/blog.js` |
| 13.5 | 按教材示例重构应用结构 | `controllers/`、`models/`、`util/`、`app.js`、`index.js` |
| 13.6 | `PUT /api/blogs/:id` 修改点赞数 | `controllers/blogs.js` |
| 13.7 | 集中式错误处理中间件 + `express-async-errors` | `util/middleware.js` |
| 13.8 | 用户管理：`users` 表（含时间戳）、`GET/POST /api/users`、`PUT /api/users/:username` 改用户名 | `controllers/users.js`、`models/user.js` |
| 13.9 | 用户名必须是合法电子邮件，错误返回 `{"error":["Validation isEmail on username failed"]}` | `models/user.js`（`isEmail` 校验） |
| 13.10 | 登录 `POST /api/login` 返回 token；创建博客关联到登录用户 | `controllers/login.js`、登录时创建会话 |
| 13.11 | 只有博客创建者能删除自己的博客（他人删除返回 403） | `controllers/blogs.js` |
| 13.12 | 博客列表返回创建者信息，用户列表返回其博客 | `controllers/blogs.js`、`controllers/users.js` 的 `include` |
| 13.13 | 按标题搜索 `GET /api/blogs?search=`，大小写不敏感 | `controllers/blogs.js`（`Op.iLike`） |
| 13.14 | 搜索同时匹配标题或作者 | 同上（`Op.or`） |
| 13.15 | 博客按 `likes` 降序排列 | 同上（`order: [['likes', 'DESC']]`） |
| 13.16 | `GET /api/authors`：按作者聚合 `articles`（篇数）与 `likes`（总点赞），按总点赞降序 | `controllers/authors.js` |
| 13.17 | 用迁移初始化数据库，删除 `User.sync()/Blog.sync()`，含 `created_at/updated_at` 时间戳 | `migrations/20261209_00_initialize_blogs_and_users.js`、Umzug |
| 13.18 | 通过迁移给博客加 `year` 字段，校验 1991 年至当年 | `migrations/20261209_02_add_year_to_blogs.js`、`models/blog.js` |
| 13.19 | 阅读列表 I：连接表实现，未读为默认状态（数据库层面） | `migrations/20261209_03_add_reading_lists.js`、`models/readinglist.js` |
| 13.20 | 阅读列表 II：`POST /api/readinglists`，`GET /api/users/:id` 返回 `readings` | `controllers/readinglists.js`、`controllers/users.js` |
| 13.21 | 阅读列表中每篇博客显示是否已读（`reading_list: { id, read }`） | `controllers/users.js` |
| 13.22 | `PUT /api/readinglists/:id` 标为已读，仅限本人 | `controllers/readinglists.js` |
| 13.23 | `GET /api/users/:id?read=true/false` 过滤阅读列表 | `controllers/users.js` |
| 13.24 | 会话与登出：登录时写 `sessions` 表，`DELETE /api/logout` 删除会话，登出/过期 token 不能再操作；数据库改动用迁移 | `migrations/20261209_04_add_sessions.js`、`controllers/logout.js`、`util/middleware.js`（`userExtractor` 校验会话与 `disabled`） |

## 迁移

| 迁移文件 | 内容 |
| --- | --- |
| `20261209_00_initialize_blogs_and_users.js` | 建 `users`、`blogs` 表（含时间戳；`blogs.user_id` 外键） |
| `20261209_01_admin_and_disabled.js` | `users` 表加 `admin`、`disabled` 布尔列 |
| `20261209_02_add_year_to_blogs.js` | `blogs` 表加 `year` 列（练习 13.18） |
| `20261209_03_add_reading_lists.js` | 建 `reading_lists` 连接表（练习 13.19） |
| `20261209_04_add_sessions.js` | 建 `sessions` 表（练习 13.24） |

## 验证结果（本地实际运行，如实记录）

- 数据库：`docker run postgres:16-alpine` 容器 `part13-postgres`，`pg_isready` 返回 `accepting connections`，端口 5432 已转发。
- 13.2：`docker exec ... psql < commands.sql` 输出 `CREATE TABLE`、`INSERT 0 2`；查询到 2 行（Dijkstra 5 likes、Martin 10 likes）。
- 13.3：`node cli.js` 输出两行 `Edsger W. Dijkstra: 'Go To Statement Considered Harmful', 5 likes` 与 `Robert C. Martin: 'Clean Code', 10 likes`。
- 服务器：`node index.js` 依次执行 5 个迁移，输出 `Migrations up to date`、`connected to the database`、`Server running on port 3001`。
- 测试：`npm test`（`tests/blog_api.test.js`，21 个测试）最终结果 `pass 21, fail 0`。中间曾出现 1 次失败：Umzug 默认迁移表是 `SequelizeMeta`，测试查 `migrations` 表报错；已把 `SequelizeStorage` 改为 `tableName: 'migrations'`，重置数据库后重跑全部通过。另有一次启动失败：`node --test tests/` 在 Node 24 下把目录当模块加载，已改为显式测试文件路径。
- 冒烟：`verification/smoke-test.txt` 记录的 curl 全流程全部通过，包括登出返回 204、旧 token 再请求返回 401 `{"error":"session expired or logged out"}`。
- 回滚：`npm run migration:down` 撤销 `20261209_04_add_sessions.js`，`migrations` 表剩 4 条、`sessions` 表被删除；随后重跑 `npm test` 恢复为 5 条迁移，测试仍 21/21 通过。
- CI：`.github/workflows/part13-tests.yml`，用 `postgres:16-alpine` 服务容器跑测试（见仓库根目录）。
- 说明：测试用的用户密码由测试进程在运行时用 `crypto.randomUUID()` 随机生成，不写死在仓库中；真实数据库密码与 `SECRET` 只存在于本地 `.env`（已忽略、不提交）。

## 目录结构

```
part13/
  commands.sql          # 13.2：SQL 建表
  cli.js                # 13.3：pg 直连 CLI
  index.js / app.js     # 启动入口 / Express 应用
  controllers/          # blogs, users, login, authors, readinglists, logout
  models/               # blog, user, readinglist, session, index（关联）
  migrations/           # 5 个 Umzug 迁移
  util/                 # config, db（Sequelize+Umzug）, middleware, rollback
  tests/blog_api.test.js
  docker-compose.yml    # 本地 postgres:16-alpine（与 docker run 等价）
  .env.example / .gitignore
  verification/         # 本地验证记录
```
