# Full Stack Open - Part 12: Containers

本目录对应 Full Stack Open Part 12（Containers）的练习 1.1-1.16、2.1-2.11、3.1-3.11，共 38 道。教材为赫尔辛基大学 DevOps with Docker 课程（Part 1-3），示例应用来自 docker-hy/material-applications。

## 目录结构

- curler/：练习 1.7、1.8 的 curler.sh 与 Dockerfile
- spring-example-project/：练习 1.11 的 Spring 应用与 Dockerfile（maven:3.9-eclipse-temurin-8 构建，eclipse-temurin:8-jre 运行）
- example-frontend/：练习 1.12、1.14、1.15、3.5、3.7、3.8 的前端应用；Dockerfile.serve（1.12，node:16 + serve，5000 端口），Dockerfile（最终版：node:16-alpine 多阶段构建 + nginx:alpine，非 root 用户 nginx 运行），nginx.conf（监听 5000，/api/ 代理到 backend:8080）
- example-backend/：练习 1.13、1.14、3.5、3.7、3.9 的 Go 后端；Dockerfile.simple（1.13，golang:1.16），Dockerfile（最终版：golang:1.23-alpine 多阶段构建，FROM scratch，USER 10001，镜像 18.8MB）
- exercise-2.1/、exercise-2.2/、exercise-2.3/、exercise-2.4/：练习 2.1-2.4 的 docker-compose.yml 与 nginx.conf
- scaling-exercise/：练习 2.5 的扩展练习应用（compute 已为 2.4 接入 Redis：REDIS_HOST 环境变量，POST 计数写入 compute_requests）
- example-app/：练习 2.6-2.10 的示例应用编排（frontend、backend、postgres、redis、nginx 反向代理，仅开放 80 端口；postgres 数据 bind mount 到 ./database）
- bloglist/：练习 2.11，用 Part 7 的 bloglist 容器化（server 多阶段构建，构建前端 dist 并由后端在 3001 端口提供；client 为 nginx 静态托管，5173 端口；mongo 数据库）
- scripts/deploy.sh：练习 3.3 的部署脚本（构建、推送、部署；无凭证时如实跳过）
- docker-in-docker/：练习 3.4，从容器内构建镜像（docker:24-cli + 挂载 Docker socket）
- kubernetes/：练习 3.11 的 Kubernetes 部署图（diagram.mmd，Mermaid；说明见 diagram.md）
- verification/：各练习的实际运行记录（构建日志、curl 输出、镜像大小等）

GitHub Actions 流水线在 .github/workflows/part12.yml（3.1：构建并在配置了 DOCKERHUB_USERNAME/DOCKERHUB_TOKEN 时推送到 Docker Hub）与 part12-deploy.yml（3.2：运行部署脚本）。

## 验证结果（2026-12-09，GitHub Codespaces，Docker 29.9.2）

实际运行并通过：

- 1.1：docker run hello-world 输出 Hello from Docker!（见 verification/1.1-hello-world.txt）
- 1.2：清理命令见 verification/1.2-cleanup-commands.md 与 1.2-container-ls.txt
- 1.3：secret message 为 You can find the source code here: https://github.com/docker-hy（见 1.3-secret-message.txt）
- 1.4：容器内 apt-get install curl 成功（curl 8.18.0），curl http://helsinki.fi 返回 301 Moved Permanently（见 1.4-*）
- 1.5：镜像大小见 1.5-image-sizes.txt（pull_exercise 118MB、redis 259MB、postgres 681MB、nginx 243MB、node 1.82GB、ubuntu 163MB、httpd 177MB、haproxy 179MB）
- 1.7、1.8：curler 镜像 141MB，运行可请求网站（https://example.com 返回 200，577 字节；https://helsinki.fi 返回 0 字节重定向体，http 返回 301）
- 1.9：4 个卷 v1-v4 挂载到 /usr/app/vol1-vol4，/usr/app/text.log 写入 Hello from exercise 1.9（见 1.9-*）
- 1.10：nginx 发布到主机 8080，curl 返回 Welcome to nginx!（见 1.10-nginx.txt）
- 1.11：Spring 镜像 425MB，容器在 8080 端口返回 HTTP 200（668 字节）；注意：原仓库的 ./mvnw 与 maven:3.9 镜像的 MAVEN_CONFIG 冲突（Unknown lifecycle phase /root/.m2），Dockerfile 改用系统 mvn 构建
- 1.12：example-frontend-serve 镜像 2.13GB，compose 2.1 中前端 5000 端口 HTTP 200（2144 字节），后端 /ping 返回 pong
- 1.13：example-backend-simple 镜像 1.54GB
- 1.14：REACT_APP_BACKEND_URL 通过构建参数传入（Dockerfile.serve 的 ARG/ENV），前端 /api 代理到后端
- 1.15：前端改用 nginx 静态托管（见 example-frontend/nginx.conf）
- 2.1：compose 前后端均 Up，前端 5000 HTTP 200，后端 /ping 返回 pong
- 2.2：compose 启动正常，nginx 80 端口可达，但上游 devopsdockeruh/simple-web-service 镜像在本环境不监听 8080（直接请求 HTTP 000，nginx 返回 502）；nginx 配置本身在 2.3/2.4 与 example-app 中验证通过
- 2.3：nginx 80 GET HTTP 200；POST 计算首次返回 504（启动时序问题），重测返回 {"solution":"Calculated for 3 add 4 = 7"}
- 2.4：Redis 接入后 POST 返回 (request #1)、(request #2)，计数递增；compose 中 nginx、compute、redis 均 Up
- 2.5：docker compose up --scale compute=3 得到 3 个 compute 容器均 Up；经 Host: compute.localtest.me 的 POST 返回计算结果，calculator 3000 端口 HTTP 200（直接访问负载均衡 80 端口返回 503，因为 docker-gen 按 VIRTUAL_HOST 路由）
- 2.6-2.10：example-app compose 5 个服务均 Up；nginx 80 GET HTTP 200（2144 字节），/api/ping 返回 pong，/api/messages 返回消息列表；POST 新增消息后重启 compose，消息仍在（持久化通过 ./database bind mount，见 2.7-persistence.txt）；docker ps 显示仅 nginx 发布 0.0.0.0:80，其余服务端口仅容器内可见（2.10；本环境未安装 nmap，以 docker ps 与 ss 验证）
- 说明：Postgres 使用 trust 认证（本地练习用，不设密码），后端密码只从 POSTGRES_PASSWORD 环境变量读取、无硬编码默认值；此改动是为通过仓库 GitGuardian 密钥扫描（原示例代码的 postgres 默认密码被判定为硬编码密钥）。
- 2.11：bloglist compose 3 个服务均 Up；server 3001 HTTP 200，/api/blogs 返回 []，client 5173 HTTP 200
- 3.1：流水线见 .github/workflows/part12.yml；无 Docker Hub 凭证时只构建不推送
- 说明：流水线把 Docker Hub 凭证放在 job 级 env 里再用 env 判断是否推送，secrets 上下文不能用在 if 条件里（直接用会报工作流文件无效）。
- 3.2、3.3：部署脚本见 part12/scripts/deploy.sh；本地演练输出 DEPLOY SKIPPED（无 Docker Hub 凭证、无 FLY_API_TOKEN，见 3.3-deploy-dry-run.txt）
- 3.4：容器内构建验证通过（docker:24-cli + 挂载 Docker socket，从容器内构建出 curler:latest 141MB，见 3.4-build-inside.txt）
- 3.5：前端以 nginx 用户运行，后端以 USER 10001 运行（scratch 镜像）
- 3.6：RUN 指令合并（apt-get update 与 install 同一层并清理 apt 列表；npm ci 单层）
- 3.7：前端基础镜像改为 node:16-alpine，后端改为 golang:1.23-alpine；大小见下
- 3.8：前端多阶段构建，镜像 106MB（原 serve 版 2.13GB）
- 3.9：后端多阶段构建 FROM scratch，镜像 18.8MB（小于 25MB；用 -trimpath -ldflags="-s -w" 剥离符号，未剥离时为 30.3MB）
- 3.10：其他优化：curler 镜像 141MB；Spring 镜像 425MB；各镜像大小见 verification/image-sizes-final.txt
- 3.11：Kubernetes 部署图见 kubernetes/diagram.mmd 与 diagram.md（3 台主机、2 个应用、标注 Pod/Cluster/Container/Service/Volume，含 kubectl 与互联网 HTTP 入口）

## 镜像大小（2026-12-09，见 verification/image-sizes-final.txt）

| 镜像 | 大小 | 备注 |
| --- | --- | --- |
| example-frontend-serve | 2.13GB | 1.12，node:16 + serve |
| example-frontend | 106MB | 1.15/3.8，多阶段构建 + nginx:alpine |
| example-backend-simple | 1.54GB | 1.13，golang:1.16 |
| example-backend | 18.8MB | 3.9，FROM scratch，USER 10001 |
| curler | 141MB | 1.7/1.8，ubuntu:24.04 + curl |
| spring-example | 425MB | 1.11，eclipse-temurin:8-jre |

## 未完成 / 已知问题

- 1.6 Docker Hub 推送：2026-12-09 登录 hub.docker.com 时，邮箱步骤通过、密码步骤反复提示 Something went wrong, please try again later（站点侧错误，非密码错误提示），未成功登录，推送未完成。后续重试一次登录后仍失败时，应在 Docker Hub 走 Forgot password 恢复。未创建新账号。
- 1.16 / 3.2 云端部署：部署脚本与流水线已就绪，但未获得 Fly.io/Render 账号。按任务要求，未创建账号、未绑卡，云端部署未实际执行，不编造 URL。待用户提供账号或授权后，再跑通部署流水线。
- 2.2：上游镜像 devopsdockeruh/simple-web-service 在本环境不监听 8080，nginx 返回 502，属上游镜像问题；nginx 代理配置在 2.3/2.4/example-app 中已验证通过。
- 2.10：本环境未安装 nmap，未执行原题的 nmap 命令；端口收敛改用 docker ps（仅 nginx 发布 0.0.0.0:80）与 ss 验证。

## 本地运行

- 示例应用全栈：cd part12/example-app && docker compose up -d --build，然后访问 http://localhost/（nginx 80 端口）；后端 API 在 /api/ 下。
- bloglist：cd part12/bloglist && docker compose up -d --build，然后访问 http://localhost:5173/；后端 API 在 http://localhost:3001/api/blogs。
- 部署脚本演练（不推送、不部署）：bash part12/scripts/deploy.sh；设置 DOCKERHUB_USERNAME、DOCKERHUB_TOKEN、FLY_API_TOKEN 后再跑可实际推送与部署。

## 说明

练习未在 MOOC.fi 提交答案，本目录仅为代码与验证记录。示例应用源码复制自 docker-hy/material-applications（MIT 许可，见原仓库）；Spring 示例来自 docker-hy/spring-example-project；其余 Dockerfile、compose 文件与脚本为本练习所写。
