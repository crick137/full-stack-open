# Full Stack Open — Part 14: Next.js 博客应用

Next.js 15.5 / React 19.1.1 / Node.js 22 的博客应用（App Router + Server Actions +
Drizzle ORM + PostgreSQL + NextAuth.js）。

练习 1–24 全部实现；练习 0（需登录的热身）与练习 25（向 MOOC.fi 提交仓库地址）
按要求跳过，未在 MOOC.fi 注册/登录/提交。

## 练习对照

| 练习 | 内容 | 实现位置 |
| --- | --- | --- |
| 1 | Blog list（博客列表） | `src/app/blogs/page.tsx` |
| 2 | New blog（新建博客） | `src/app/blogs/new/page.tsx` + `src/lib/actions.ts` |
| 3 | Single blog view（单篇博客） | `src/app/blogs/[id]/page.tsx` |
| 4 | Deleting a blog（删除博客） | `src/app/blogs/[id]/page.tsx`（仅作者） |
| 5 | Blog creation form（创建表单） | `src/components/blog-form.tsx` |
| 6 | Showing important blogs only（仅看重要博客） | `src/app/blogs/page.tsx`（`?important=true`） |
| 7 | Deploy to Vercel（部署） | 未部署，见下文 |
| 8 | DrizzleORM and a database（数据库） | `src/lib/db.ts`、`src/lib/schema.ts`、`drizzle/` |
| 9 | Users（用户列表） | `src/app/users/page.tsx` |
| 10 | User page（用户页） | `src/app/users/[id]/page.tsx` |
| 11 | Login（登录） | `src/app/login/page.tsx`、`src/lib/auth.ts` |
| 12 | Registration（注册） | `src/app/register/page.tsx` |
| 13 | Validations in blog creation（博客校验） | `src/lib/validation.ts` |
| 14 | Blog creation form on error（出错时保留表单） | `src/components/blog-form.tsx`（`useActionState`） |
| 15 | Validations in user registration（注册校验） | `src/lib/validation.ts` |
| 16 | Styled notification with context（通知 Context） | `src/lib/notifications.tsx` |
| 17 | More styling（更多样式） | `src/app/globals.css` |
| 18 | My page with API token access（我的页面 + API token） | `src/app/my-page/page.tsx`、`/api/*` |
| 19 | My page with API token access（同上，续） | 同上 |
| 20 | Reading list（阅读列表） | `reading_lists` 表 + 我的页面 |
| 21 | Better reading list（更好的阅读列表） | 我的页面：已读/未读筛选与搜索 |
| 22 | Static homepage from markdown（Markdown 静态首页） | `src/app/page.tsx` + `content/home.md` |
| 23 | Finishing touches（收尾） | 元数据、页脚、空状态 |
| 24 | The final check（最终检查） | 本 README + CI（`.github/workflows/part14-tests.yml`） |

## 本地运行（优先本地 Docker Postgres，不绑卡、不用 Fly.io）

```bash
cp .env.example .env   # 填入 DATABASE_URL、AUTH_SECRET
# 本地数据库（需要本机安装 Docker）：
docker compose up -d
npm install
npm run db:migrate
npm run dev
```

打开 http://localhost:3000。

## 测试与 CI

```bash
npm test        # node:test + tsx：校验、数据库、Markdown、API token
npm run build   # Next.js 生产构建
```

`.github/workflows/part14-tests.yml`（part13 同款：Postgres 服务 + Node 22）
在每次推送到 `part14/**` 时运行测试与构建。

## 部署（练习 7）

未部署到 Vercel：部署需要把仓库接入 Vercel 账号并配置生产数据库
（Neon），本任务按要求不绑卡、不创建外部账号，故只保留可部署的代码
（标准 Next.js 应用，`npm run build` 通过即可部署）。

## 环境变量

密钥与连接串只放环境变量，不进仓库。见 `.env.example`：
`DATABASE_URL`、`AUTH_SECRET`、`NEXTAUTH_URL`。
