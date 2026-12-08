# Part 6：高级状态管理（Advanced state management）

本目录为 Full Stack Open Part 6 的练习 6.1–6.22，涵盖 Zustand、TanStack Query 与 Context API。不包含已归档的 6d Redux 练习。

## 练习与应用对应关系

- 6.1：`unicafe`——用 Zustand 实现 Unicafe（good/neutral/bad 计数、统计、平均值与正向比例）。
- 6.2–6.15：`anecdotes`——Zustand 实现 anecdote 投票（6.2）、新增（6.3）、拆分为 `AnecdoteForm` 与 `AnecdoteList`（6.4）、按票数降序（`toSorted`，6.5）、筛选（6.6）、JSON Server 后端（端口 3001，6.7–6.9）、通知 5 秒（6.10）、删除票数为 0 的 anecdote（6.11）、Vitest 测试（6.12–6.15）。
- 6.16–6.22：`query-anecdotes`——TanStack Query 获取（6.16，`retry: false`，服务器故障时显示 `anecdote service not available due to problems in server`）、新增（6.17，服务器要求内容至少 5 个字符）、投票（6.18）、自定义 Hook `useAnecdotes` / `useCreateAnecdote` / `useVoteAnecdote`（6.19）、Context API 通知状态管理（6.20–6.22，含新增失败的 `onError` 错误通知）。

## 运行方法

每个应用都是独立的 Vite 项目：

```bash
cd unicafe        # 或 anecdotes / query-anecdotes
npm install
npm run dev
```

后端：

```bash
cd anecdotes
npm run server    # json-server --port 3001 --watch db.json

cd query-anecdotes
npm run server    # node server.js（端口 3001；新增内容少于 5 个字符时返回 400）
```

测试与检查（anecdotes）：

```bash
npm test          # vitest run
npm run lint
npm run build
```

## 测试结果（截至 2026-12-09）

已实际跑通：

- 2026-12-08，在 StackBlitz 经典版终端中，`part6/unicafe` 执行 `npm install zustand` 成功（added 143 packages，约 25 秒）；`part6/anecdotes` 执行 `npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom` 成功（added 248 packages，14 秒），版本为 vitest `^5.1.2`、jsdom `^31.0.1`、`@testing-library/react` `^16.3.3`、`@testing-library/jest-dom` `^8.0.0`。

未跑通（已如实记录原因）：

- `npm test`（Vitest，6.12–6.15）、`npm run lint`、`npm run build` 在最终代码树上尚未跑通：StackBlitz 经典版导入（`stackblitz.com/github/crick137/full-stack-open`）自 2026-12-09 00:26 CST 起一直卡在 “Cloning repo from GitHub”，先后三个标签页（00:26、00:48、01:30 CST 开启）均无法进入终端；此前同一导入曾于 2026-12-08 23:55 与 2026-12-09 00:08 CST 两次正常加载（约 45 秒）。
- Playwright 测试（6.1、6.15、6.19 后的 bonus）与 GitHub Actions 工作流未运行：账号账单锁定，无法安装 Chromium / 启用工作流；官方测试目录（`unicafe-tests`、`anecdotes-tests`、`query-anecdote-tests`）与工作流文件未包含在本仓库中，待账单恢复后再按课程要求处理。
- github.dev（vscode.dev）不可用：本地 IndexedDB 损坏，写文件报 `InvalidStateError: Failed to execute 'transaction' on 'IDBDatabase'`。

## 已知问题与修复记录

- 官方起始包缺陷 1：`anecdotes/package.json` 缺少一个逗号（`"preview": "vite preview"` 后），导致 `npm install` 报 EJSONPARSE；已补逗号。
- 官方起始包缺陷 2：`anecdotes/package.json` 写的 `@eslint/js: ^10.8.0` 不存在（npm 上为 10.0.1），`npm install -D` 报 ETARGET；已改为 `^10.0.1`。
- 推送路径事故（2026-12-09 01:05–01:29 CST）：通过 GitHub 网页端新建文件时，URL 中已包含文件名又在文件名框重复填写，导致除 `unicafe/package.json` 外的 36 个文件被提交到了双重路径（如 `part6/anecdotes/src/store.js/store.js`）。已通过网页端两步重命名（先移至同目录临时名、再改回正式名）全部修复；修复后用 GitHub API 递归核对 part6 文件树，37 个文件均在正确路径，无残留的双重目录与 `.tmp` 文件。另：Bolt 工作区中放错位置的冗余文件 `part6/unicafe/store.js` 未推入仓库；仓库根目录无多余的 `package.json`。

## 其他说明

- 本 Part 的练习提交走 MOOC.fi 平台，本仓库仅保存代码，不涉及 MOOC.fi 注册或提交。
- 6d 为已归档的 Redux 教学内容，未做。
