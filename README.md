# GameSupply · 游戏资源站

静态游戏资源导航站：React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + shadcn/Radix，纯静态无后端。

- 线上地址：https://kemomimi-0.github.io/gamesupply/
- 仓库：https://github.com/KEMOMIMI-0/gamesupply

## 命令

Node 需 `^22.13` 或 `>=24`。

```sh
npm install
npm run dev      # 本地开发 http://127.0.0.1:5173
npm run build    # 类型检查 + 构建到 dist/
npm run preview  # 预览构建产物
```

## 发布

推送到 `main` 分支后，GitHub Actions 自动构建并部署到 GitHub Pages（`.github/workflows/deploy.yml`）。

## 修改内容

资源数据在 `data/resources.ts`，封面图放 `public/covers/`（1024×576）。完整的目录结构、编辑规范与发布说明见 `HANDOFF.md`。
