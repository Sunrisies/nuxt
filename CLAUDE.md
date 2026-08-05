# Blog Web 开发规范

## 项目概述

基于 Nuxt 4 的博客系统，使用 Nuxt UI 组件库和 MDC (Markdown Components) 支持。

## AI 协作规范

**重要原则**：请对代码进行新增或修改时，如果有问题请及时向用户提问，当有 95% 把握之后再进行新增或修改。

## 技术栈

- **框架**: Nuxt 4 + Vue 3
- **UI 组件**: @nuxt/ui (基于 Tailwind CSS)
- **样式**: Tailwind CSS 4
- **Markdown**: @nuxtjs/mdc
- **图标**: lucide-vue-next
- **字体**: @nuxt/fonts (Inter via Bunny CDN)

## 目录结构

```
app/
├── pages/          # 页面组件 (文件路由)
├── components/     # 通用组件
├── composables/    # 组合式函数
├── layouts/        # 布局组件
├── assets/         # 静态资源 (CSS, 图片)
└── data/           # 数据文件 (mock 数据等)
server/
└── api/            # API 路由
```

## 代码风格

### Vue 组件

- 使用 `<script setup lang="ts">` 语法
- 模板在前，脚本在中，样式在后
- 组件名使用 PascalCase

```vue
<template>
  <div class="component-name">
    <!-- 内容 -->
  </div>
</template>

<script setup lang="ts">
// 逻辑
</script>

<style scoped>
/* 样式 */
</style>
```

### TypeScript

- 使用 `const` 优先，避免 `let`
- 使用类型推断，避免不必要的类型注解
- 使用可选链 `?.` 和空值合并 `??`

```ts
// Good
const name = user?.name ?? '匿名'

// Bad
let name: string
if (user && user.name) {
  name = user.name
} else {
  name = '匿名'
}
```

### 样式

- 使用 BEM 命名约定 (Block__Element--Modifier)
- 优先使用 Tailwind CSS 工具类
- 自定义样式使用 scoped

```vue
<style scoped>
.card { }
.card__header { }
.card__title { }
.card--active { }
</style>
```

## 组件规范

### 组件文件命名

- 使用 PascalCase: `BlogArticle.vue`, `BackToTop.vue`
- 放置在 `app/components/` 目录

### Props 定义

```ts
const props = defineProps<{
  title: string
  count?: number
}>()
```

### 事件定义

```ts
const emit = defineEmits<{
  change: [value: string]
  submit: []
}>()
```

## 页面路由

Nuxt 文件路由约定：

- `app/pages/index.vue` → `/`
- `app/pages/about.vue` → `/about`
- `app/pages/article/[id].vue` → `/article/:id`
- `app/pages/category/[id].vue` → `/category/:id`

## API 路由

- 放置在 `server/api/` 目录
- 使用 `defineEventHandler` 定义

```ts
// server/api/test.ts
export default defineEventHandler(() => {
  return { message: 'Hello' }
})
```

## 构建部署

```bash
# 开发
bun run dev

# 构建
bun run build

# 预览
bun run preview
```

构建产物位于 `.output` 目录，可直接部署：

```bash
node .output/server/index.mjs
```

> 已配置 `nitro.noExternals: true`，所有依赖内联打包，无外部依赖。

## 常用命令

| 命令 | 说明 |
|------|------|
| `bun run dev` | 启动开发服务器 |
| `bun run build` | 构建生产版本 |
| `bun run preview` | 本地预览生产版本 |
| `bunx nuxi prepare` | 生成类型声明 |
