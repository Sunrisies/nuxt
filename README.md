# Blog Web

基于 Nuxt 4 构建的博客系统，使用 Nuxt UI 组件库和 MDC (Markdown Components) 支持。

## 技术栈

- **框架**: Nuxt 4
- **UI 组件**: @nuxt/ui
- **样式**: Tailwind CSS 4
- **Markdown**: @nuxtjs/mdc
- **字体**: @nuxt/fonts (Inter via Bunny CDN)

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 构建与部署

```bash
# 构建生产版本
npm run build

# 本地预览
npm run preview
```

构建产物位于 `.output` 目录，可直接部署：

```bash
# 服务器上运行
node .output/server/index.mjs
```

> **说明**: 项目已配置 `nitro.noExternals: true`，所有依赖内联打包，`.output` 目录无外部依赖，可直接迁移部署。
