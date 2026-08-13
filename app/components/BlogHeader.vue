<template>
    <UHeader :ui="{
        wrapper: 'bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800',
        container: 'max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8',
        // 自定义导航链接的默认/悬停/激活样式，匹配原设计
        link: 'text-gray-500 dark:text-gray-400 text-sm font-medium py-2 border-b-2 border-transparent transition-all duration-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-600 dark:hover:border-emerald-400',
        linkActive: '!text-emerald-600 dark:!text-emerald-400 !border-emerald-600 dark:!border-emerald-400',
        // 移动端菜单面板样式
        panel: {
            wrapper: 'bg-white dark:bg-gray-900',
            link: 'text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400',
            linkActive: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
        },
    }">
        <template #left>
            <div class="flex flex-col items-start">
                <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
                    <NuxtLink to="/" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        小明的博客
                    </NuxtLink>
                </h1>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">热爱生活，热爱技术，喜欢分享</p>
            </div>
        </template>

        <UNavigationMenu :items="links" />
        <template #body>
            <UNavigationMenu :items="links" orientation="vertical" class="-mx-2.5" />
        </template>
        <template #right>
            <ColorModeButton />
        </template>
    </UHeader>

</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const links: NavigationMenuItem[] = [
    { label: '首页', to: '/' },
    { label: '技术分享', to: '/category/tech' },
    { label: '生活随笔', to: '/category/life' },
    { label: '旅行游记', to: '/category/travel' },
    { label: '关于我', to: '/about' },
]
</script>