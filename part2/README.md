# Full Stack Open Part 2

本目录包含 Part 2 的三个应用。

## 应用

- `courseinfo`：练习 2.1–2.5，课程信息应用（Course 组件、总数、任意数量课程、拆模块）。
- `phonebook`：练习 2.6–2.17，电话簿应用（添加/过滤/删除/更新号码、通知、json-server 后端）。
- `countries`：练习 2.18–2.19，国家信息查询应用（REST Countries API）。

## 运行方式

进入每个应用目录后：

```bash
npm install
npm run dev
```

phonebook 还需要另外启动后端（json-server）：

```bash
npm run server
```

## 说明

- 练习 2.20 需要 OpenWeatherMap API key，本仓库未包含该 key，该练习已跳过。
