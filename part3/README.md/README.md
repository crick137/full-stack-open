# Full Stack Open — Part 3：电话簿全栈应用

本目录为课程 Part 3（Programming a server with NodeJS and Express）的练习 3.1–3.22。

## 结构

- `phonebook/`：后端（Express + Mongoose），入口 `index.js`，模型 `models/person.js`，独立脚本 `mongo.js`
- `phonebook/frontend/`：前端（React + Vite，Part 2 phonebook 的延续）

## 后端运行

进入 `phonebook/`：

```bash
npm install
npm run dev    # 开发模式：node --watch index.js
npm start      # 生产模式
```

需要创建 `.env`（已加入 `.gitignore`，不要提交）：

```
MONGODB_URI=mongodb+srv://<用户名>:<密码>@<集群地址>/phonebook?retryWrites=true&w=majority&appName=Cluster0
PORT=3001
```

`.env.example` 为占位模板。数据库为 MongoDB Atlas（Cluster0，免费 M0），网络访问已放开 0.0.0.0/0 以便 Render 连接。

## 前端

- 开发模式：进入 `phonebook/frontend/`，`npm install` 后 `npm run dev`；Vite proxy 把 `/api` 转发到 `http://localhost:3001`。
- 生产构建：`npm run build:ui`（在 `phonebook/` 运行）生成 `dist/`，由后端通过 `express.static('dist')` 提供；`dist` 已加入 `.gitignore`，不要直接部署前端。

## 部署

Render 免费实例（Oregon），根目录 `part3/phonebook`，构建命令 `npm install --include=dev && npm run build:ui`，启动命令 `npm start`；环境变量 `MONGODB_URI` 在 Render 控制台设置。

在线应用链接：待部署完成后补充。

## 接口

- `GET /api/persons`、`GET /api/persons/:id`、`POST /api/persons`、`PUT /api/persons/:id`、`DELETE /api/persons/:id`、`GET /info`
- 校验：姓名至少 3 字符；号码至少 8 字符，格式为 2–3 位数字 + `-` + 数字（如 09-1234556、040-22334455）；非法 id 返回 400 `{error: 'malformatted id'}`

## 代码检查

`npm run lint`（ESLint，零警告）。








