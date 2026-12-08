# Full Stack Open Part 9 — TypeScript

本目录为 Full Stack Open Part 9（TypeScript）的练习 1–34。
练习 0 为 MOOC.fi 内的选择题，未做。

## 目录结构

- `healthapp/` — 练习 1–8：BMI 与运动量计算器（TypeScript、命令行参数、Express）
- `healthapp-tests/` — 练习 8 的 E2E 测试（Playwright）
- `patientor/backend/` — 练习 9–16、23–34 的后端（Express、Zod 校验）
- `patientor/frontend/` — 练习 23–34 的前端（React + TypeScript、患者列表与详情、三种条目）
- `patientor-api-tests/` — 练习 16、34 的 API 测试（Playwright）
- `patientor-tests/` — 练习 23–34 的 E2E 测试（Playwright）
- `course/` — 练习 17–18：课程信息前端（类型化组件、穷尽检查）
- `flightdiaries/backend/` — 练习 19–22 的后端（课程模板提供）
- `flightdiaries/frontend/` — 练习 19–22 的前端（飞行日记）
- `.github/workflows/` — 课程模板自带的工作流副本（供参考；实际运行的是仓库根目录的工作流）

## 运行与测试

需要 Node.js 24。部分包的 `typescript ^6.0.2` 与 `typescript-eslint 8.57.2` 存在 peer 依赖冲突，安装时请使用 `npm install --legacy-peer-deps`。

```bash
# healthapp（端口 3000）
cd healthapp && npm install --legacy-peer-deps && npm run lint && npm start

# patientor 后端（端口 3001）
cd patientor/backend && npm install --legacy-peer-deps && npm run lint && npm start

# patientor 前端（开发模式）
cd patientor/frontend && npm install --legacy-peer-deps && npm run build && npm run lint

# course 前端
cd course && npm install --legacy-peer-deps && npm run build && npm run lint

# 飞行日记前端
cd flightdiaries/frontend && npm install --legacy-peer-deps && npm run build && npm run lint
```

测试（本地已验证通过）：

```bash
cd healthapp-tests && npm install --legacy-peer-deps && npx playwright install chromium && npm test        # 11 passed
cd patientor-api-tests && npm install --legacy-peer-deps && npm test                                     # 8 passed
cd patientor-tests && npm install --legacy-peer-deps && npm test                                          # 6 passed
```

GitHub Actions 工作流（仓库根目录 `.github/workflows/`）：

- `healthapp-e2e-tests.yml` — healthapp lint 与 E2E 测试
- `patientor-api-tests.yml` — patientor 后端 lint 与 API 测试
- `patientor-e2e-tests.yml` — patientor 前后端 E2E 测试
