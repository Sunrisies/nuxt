<template>
  <!-- 主体内容区域 -->
  <main class="flex-1 py-8">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8">
      <!-- 左侧：关于内容 -->
      <div class="min-w-0">
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden ring-1 ring-gray-200 dark:ring-gray-800">
          <div
            class="flex gap-8 p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-900/10 max-md:flex-col max-md:items-center max-md:text-center max-md:p-6">
            <div
              class="w-[120px] h-[120px] rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg flex-shrink-0 max-md:w-[100px] max-md:h-[100px]">
              <img :src="user.avatar" :alt="user.name" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1">
              <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3 max-md:text-2xl">{{ user.name }}</h2>
              <p class="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{{ user.bio }}</p>
              <div class="flex flex-wrap gap-3 max-md:justify-center">
                <a v-if="user.website" :href="user.website" target="_blank"
                  class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md shadow-sm transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white hover:-translate-y-0.5 hover:shadow-md">
                  <Globe :size="16" />
                  个人网站
                </a>
                <a v-if="user.socialLinks.github" :href="user.socialLinks.github" target="_blank"
                  class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md shadow-sm transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white hover:-translate-y-0.5 hover:shadow-md">
                  <Github :size="16" />
                  GitHub
                </a>
                <a v-if="user.socialLinks.twitter" :href="user.socialLinks.twitter" target="_blank"
                  class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md shadow-sm transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white hover:-translate-y-0.5 hover:shadow-md">
                  <Twitter :size="16" />
                  Twitter
                </a>
                <a v-if="user.socialLinks.email" :href="'mailto:' + user.socialLinks.email"
                  class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md shadow-sm transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white hover:-translate-y-0.5 hover:shadow-md">
                  <Mail :size="16" />
                  邮箱
                </a>
              </div>
            </div>
          </div>

          <div class="p-8">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">关于博客</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              这是我的个人博客，主要用于分享技术文章、生活感悟和旅行游记。
              博客使用 Nuxt.js 构建，采用清新简约的设计风格。
            </p>

            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">技术栈</h3>
            <div class="flex flex-wrap gap-3 mb-6">
              <span
                class="inline-block px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-md border border-emerald-200 dark:border-emerald-800">Nuxt.js</span>
              <span
                class="inline-block px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-md border border-emerald-200 dark:border-emerald-800">Vue
                3</span>
              <span
                class="inline-block px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-md border border-emerald-200 dark:border-emerald-800">TypeScript</span>
              <span
                class="inline-block px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-md border border-emerald-200 dark:border-emerald-800">Tailwind
                CSS</span>
              <span
                class="inline-block px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-md border border-emerald-200 dark:border-emerald-800">Vite</span>
            </div>

            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">联系方式</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              如果你有任何问题或建议，欢迎通过以下方式联系我：
            </p>
            <ul class="list-none p-0 m-0 mb-6">
              <li class="py-2 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 last:border-b-0">邮箱：{{
                user.socialLinks.email }}</li>
              <li class="py-2 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 last:border-b-0">GitHub：{{
                user.socialLinks.github }}</li>
              <li class="py-2 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 last:border-b-0">Twitter：{{
                user.socialLinks.twitter }}</li>
            </ul>

            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">友情链接</h3>
            <div class="flex flex-wrap gap-3">
              <a href="#"
                class="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white">Vue.js
                官方文档</a>
              <a href="#"
                class="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white">Nuxt.js
                官方文档</a>
              <a href="#"
                class="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white">Tailwind
                CSS</a>
              <a href="#"
                class="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 no-underline text-sm rounded-md transition-all duration-200 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white">Vite
                官方文档</a>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：侧边栏（PC和平板显示，移动端隐藏） -->
      <aside class="hidden md:flex flex-col gap-6">
        <!-- 最新文章 -->
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-6 ring-1 ring-gray-200 dark:ring-gray-800">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">最新文章</h3>
          <ul class="list-none p-0 m-0">
            <li v-for="article in recentArticles" :key="article.id"
              class="mb-3 pb-3 border-b border-gray-100 dark:border-gray-800 last:mb-0 last:pb-0 last:border-b-0">
              <NuxtLink :to="`/article/${article.id}`" class="block no-underline">
                <span
                  class="block text-sm text-gray-700 dark:text-gray-300 leading-snug transition-colors duration-200 hover:text-emerald-600 dark:hover:text-emerald-400">{{
                    article.title }}</span>
                <span class="block text-xs text-gray-400 dark:text-gray-500 mt-1">{{ formatDate(article.createdAt) }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 分类标签 -->
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-6 ring-1 ring-gray-200 dark:ring-gray-800">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">文章分类</h3>
          <div class="flex flex-col gap-2">
            <NuxtLink v-for="category in categories" :key="category.id" :to="`/category/${category.id}`"
              class="flex justify-between items-center px-3 py-2 no-underline text-gray-700 dark:text-gray-300 rounded-md transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400">
              <span class="text-sm">{{ category.name }}</span>
              <span class="inline-block px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs rounded-full">{{ category.count
              }}</span>
            </NuxtLink>
          </div>
        </div>
      </aside>
    </div>
  </main>
</template>

<script setup lang="ts">
import { mockArticles, mockCategories, mockUser } from '~/data/mock'
import { Globe, Github, Twitter, Mail } from 'lucide-vue-next'

const user = mockUser
const categories = mockCategories
const recentArticles = mockArticles.slice(0, 5)
</script>