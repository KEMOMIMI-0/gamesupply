# GameSupply 交接说明

游戏资源站（GameSupply）静态网站，纯前端、无后端、无环境变量。任何人/AI 拿到源码即可开发与发布。

## 技术栈与命令

- React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + shadcn/Radix
- Node 需 `^22.13` 或 `>=24`（`scripts/check-node.mjs` 在 install/dev/build 前强制检查）
- `npm install` 安装依赖
- `npm run dev` 本地开发（默认 http://127.0.0.1:5173）
- `npm run build` 类型检查 + 构建，产物在 `dist/`（纯静态）
- `npm run preview` 本地预览构建产物

## 发布（GitHub Pages）

- 远程仓库：`https://github.com/KEMOMIMI-0/gamesupply`（公开仓库），线上地址 `https://kemomimi-0.github.io/gamesupply/`
- 发布方式：**改完代码 `git push` 到 `main` 分支即可**，GitHub Actions（`.github/workflows/deploy.yml`）会自动 `npm ci` + `npm run build` 并把 `dist/` 部署到 GitHub Pages，通常 1–2 分钟生效
- 查看部署状态：仓库 Actions 页或 `gh run list`；Pages 设置（Settings → Pages → Source 应为 GitHub Actions）
- 本机未安装 `gh` CLI；`git push` 使用 Windows 凭据管理器（首次会弹浏览器登录 GitHub，登录一次后长期有效）
- 不要提交 `dist/` 和 `node_modules/`（已在 `.gitignore`）

## 内容编辑（最常用）

所有内容数据在 `data/resources.ts`：

- `CATEGORIES`：6 个分类（效率工具、模组增强、攻略指南、美术素材、音效配乐、免费游戏），含 id/label/blurb/color
- `RESOURCES`：资源条目数组。字段：`id`（唯一，用于 `?r=<id>` 详情链接）、`name`、`category`、`game`、`pitch`（一句话简介）、`description`（段落数组）、`highlights`（亮点数组）、`tags`（标签数组）、`version`、`size`、`platform`、`license`、`updated`（`YYYY-MM-DD`）、`sourceLabel`、`sourceUrl?`、`downloadUrl?`（多为夸克网盘）、`cover?`（如 `/covers/xxx.png`）
- 封面图放 `public/covers/`，**尺寸规范 1024×576**，PNG
- 本期精选：`weeklyFeaturedResource()` 按访问者本地日历周确定性轮换（以 2024-01-01 周一为起点，每周一 00:00 切换），`FEATURED_RESOURCE` 在 `src/App.tsx` 展示，无需手动改
- 排序/筛选：`名称排序` 按名称排；`支持局域网联机` 是筛选，只保留 `tags` 里含 `"局域网"` 的条目（`src/App.tsx:257`）

## 资源路径约定（重要）

站点部署在子路径 `/<repo>/` 下，`vite.config.ts` 设置了 `base: "./"`：

- 运行时引用的静态资源（封面、logo 等）必须经 `assetUrl()`（`lib/utils.ts`）转换，**不要裸写 `/xxx` 绝对路径**
- `data/resources.ts` 里 `cover` 仍按站点根写 `/covers/xxx.png`，渲染层（`components/ResourceGlyph.tsx`）已统一调用 `assetUrl()`，新增资源照此格式写即可
- `index.html` 里的 `/favicon.png` 会被 Vite 自动改写为相对路径

## 目录速览

- `data/resources.ts` 内容数据 + 本期精选轮换
- `src/App.tsx` 主页面（公告栏、搜索、分类、排序、本期精选、收藏）
- `components/ResourceGlyph.tsx` 封面/图标渲染（调用 `assetUrl`）
- `components/ResourceCard.tsx` / `ResourceDialog.tsx` 资源卡片与详情弹窗
- `public/` 封面 `covers/`、`brand-icon.jpg`、`favicon.png`
- `.github/workflows/deploy.yml` GitHub Pages 自动部署
- 历史遗留的 Qoder Sites 相关文件（`functions/`、`dev/`、`.GameSupply.qoder.site` 等）与 GitHub Pages 部署无关；旧 qoder.zone 地址不再更新，`.GameSupply.qoder.site` 已加入 `.gitignore` 仅保留本地
