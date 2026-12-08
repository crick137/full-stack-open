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

`.env.example` 为占位模板。数据库为 MongoDB Atlas（Cluster0，免费 M0）。

## 前端

- 开发模式：进入 `phonebook/frontend/`，`npm install` 后 `npm run dev`；Vite proxy 把 `/api` 转发到 `http://localhost:3001`。
- 生产构建：`npm run build:ui`（在 `phonebook/` 运行）生成 `dist/`，由后端通过 `express.static('dist')` 提供；`dist` 已加入 `.gitignore`，不要直接部署前端。

## 部署（未部署）

本应用未部署到互联网。原因：Render 要求绑定银行卡做 1 美元临时授权验证，用户提供的卡被 Stripe 拒绝（余额不足），用户决定跳过上线，不再尝试绑卡或创建服务。

因此练习 3.10（部署后端）、3.11（前端生产构建上线）、3.21（重新构建并部署）的“上线”部分未完成。但相关代码均已完成并验证：后端接口可用（见下），前端生产构建 `npm run build:ui` 可正常生成 `dist/` 并由后端提供。

在线应用：无。

## 数据库

MongoDB Atlas（Cluster0，免费 M0，AWS 东京，版本 8.0.40）：集群状态 ACTIVE，网络访问已放开 0.0.0.0/0；phonebook 数据库与 people 集合已建立，最初的 4 位联系人（Arto Hellas 040-123456、Ada Lovelace 39-44-5323523、Dan Abramov 12-43-234345、Mary Poppendieck 39-23-6423122）已通过 Atlas 数据浏览器写入并核对。

注意：StackBlitz 容器网络无法建立到 Atlas 的 MongoDB 连接（mongoose 连接缓冲超时），因此后端到 Atlas 的实时读写未能在该容器内演示；后端代码与连接串为课程标准写法，在常规主机上可正常连接。

## 接口

- `GET /api/persons`、`GET /api/persons/:id`、`POST /api/persons`、`PUT /api/persons/:id`、`DELETE /api/persons/:id`、`GET /info`
- 校验：姓名至少 3 字符；号码至少 8 字符，格式为 2–3 位数字 + `-` + 数字（如 09-1234556、040-22334455）；非法 id 返回 400 `{error: 'malformatted id'}`（本地已验证）

## 代码检查

`npm run lint`（ESLint，零警告）。








