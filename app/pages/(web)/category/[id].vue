<template>
  <!-- 主体内容区域 -->
  <main class="flex-1 py-8">
    <div
      class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-6 lg:gap-8 ">
      <!-- 左侧：文章列表 -->
      <div class="min-w-0">
        <!-- 分类头部 -->
        <div
          class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-6 lg:px-8 lg:py-6 mb-6 max-md:p-4 ring-1 ring-gray-200 dark:ring-gray-800">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 max-md:text-xl">{{ categoryName }}</h2>
          <p class="text-[0.9375rem] text-gray-500 dark:text-gray-400">{{ categoryDescription }}</p>
        </div>

        <!-- 文章列表 -->
        <div class="flex flex-col gap-6 ">
          <article v-for="article in filteredArticles" :key="article.id"
            class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 max-[480px]:rounded-md ring-1 ring-gray-200 dark:ring-gray-800">
            <NuxtLink :to="`/article/${article.id}`"
              class="block p-4 lg:p-6 no-underline text-inherit group max-md:p-4">
              <div
                class="flex justify-between items-center mb-3 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-2">
                <span
                  class="inline-block py-1 px-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-full border border-emerald-200 dark:border-emerald-800">
                  {{ getCategoryName(article.category) }}
                </span>
                <span class="text-xs text-gray-400 dark:text-gray-500">{{ formatDate(article.createdAt) }}</span>
              </div>
              <h3
                class="text-lg lg:text-[1.375rem] font-semibold text-gray-900 dark:text-white mb-3 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200 max-md:text-lg">
                {{ article.title }}
              </h3>
              <p
                class="text-[0.9375rem] text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2 max-md:line-clamp-3 max-md:text-sm">
                {{ article.excerpt }}
              </p>
              <div
                class="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800 max-md:flex-col max-md:gap-3 max-md:items-start">
                <div class="flex gap-2 flex-wrap">
                  <span v-for="tag in article.tags.slice(0, 3)" :key="tag"
                    class="inline-block py-0.5 px-2 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs rounded">
                    {{ tag }}
                  </span>
                </div>
                <div class="flex gap-4">
                  <span class="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                    <Eye :size="14" class="text-sm" />
                    {{ article.viewCount }}
                  </span>
                  <span class="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                    <Heart :size="14" class="text-sm" />
                    {{ article.likeCount }}
                  </span>
                  <span class="flex items-center gap-1 text-xs text-gray-400">
                    <MessageCircle :size="14" class="text-sm" />
                    {{ article.commentCount }}
                  </span>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>

        <!-- 空状态 -->
        <div v-if="filteredArticles.length === 0"
          class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-12 text-center ring-1 ring-gray-200 dark:ring-gray-800">
          <p class="text-lg text-gray-500 dark:text-gray-400 mb-4">暂无文章</p>
          <NuxtLink to="/"
            class="inline-block py-2 px-6 bg-emerald-600 text-white no-underline rounded-md text-[0.9375rem] hover:bg-emerald-700 transition-colors duration-200">
            返回首页
          </NuxtLink>
        </div>
      </div>

      <!-- 右侧：侧边栏（移动端隐藏） -->
      <aside class="hidden md:flex flex-col gap-6">
        <!-- 个人信息卡片 -->
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-6 text-center ring-1 ring-gray-200 dark:ring-gray-800">
          <div class="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-[3px] border-emerald-50 dark:border-emerald-900/30">
            <img :src="user.avatar" :alt="user.name" class="w-full h-full object-cover" />
          </div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{{ user.name }}</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{{ user.bio }}</p>
          <div class="flex justify-center gap-4">
            <a v-if="user.socialLinks.github" :href="user.socialLinks.github" target="_blank"
              class="inline-block py-1.5 px-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 no-underline text-xs rounded-md hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-all duration-200">
              GitHub
            </a>
            <a v-if="user.socialLinks.twitter" :href="user.socialLinks.twitter" target="_blank"
              class="inline-block py-1.5 px-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 no-underline text-xs rounded-md hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-all duration-200">
              Twitter
            </a>
            <a v-if="user.socialLinks.email" :href="'mailto:' + user.socialLinks.email"
              class="inline-block py-1.5 px-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 no-underline text-xs rounded-md hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-all duration-200">
              邮箱
            </a>
          </div>
        </div>

        <!-- 分类标签 -->
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-6 ring-1 ring-gray-200 dark:ring-gray-800">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">文章分类</h3>
          <div class="flex flex-col gap-2">
            <NuxtLink v-for="cat in categories" :key="cat.id" :to="'/category/' + cat.id"
              class="group flex justify-between items-center py-2 px-3 no-underline text-gray-700 dark:text-gray-300 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
              :class="cat.id === categoryId ? '!bg-emerald-50 dark:!bg-emerald-900/20 !text-emerald-600 dark:!text-emerald-400' : ''">
              <span class="text-[0.9375rem]">{{ cat.name }}</span>
              <span
                class="inline-block py-0.5 px-2 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs rounded-full group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200"
                :class="cat.id === categoryId ? '!bg-emerald-200 dark:!bg-emerald-800 !text-emerald-600 dark:!text-emerald-400' : ''">
                {{ cat.count }}
              </span>
            </NuxtLink>
          </div>
        </div>

        <!-- 标签云 -->
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-6 ring-1 ring-gray-200 dark:ring-gray-800">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">热门标签</h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in tags" :key="tag.id"
              class="inline-block py-1 px-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full cursor-pointer hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-all duration-200">
              {{ tag.name }}
            </span>
          </div>
        </div>
      </aside>
    </div>
  </main>
</template>

<script setup lang="ts">
import { mockArticles, mockCategories, mockTags, mockUser } from '~/data/mock'
import { Eye, Heart, MessageCircle } from 'lucide-vue-next'

const route = useRoute()
const categoryId = computed(() => route.params.id as string)

const categories = mockCategories
const tags = mockTags
const user = mockUser

const category = computed(() => categories.find(c => c.id === categoryId.value))
const categoryName = computed(() => category.value?.name || '全部文章')
const categoryDescription = computed(() => {
  const descriptions: Record<string, string> = {
    tech: '分享前端开发、后端技术、编程技巧等技术文章',
    life: '记录生活点滴、感悟随想、日常分享',
    travel: '旅行游记、风景摄影、旅途见闻',
    reading: '读书笔记、书评推荐、阅读心得',
    creative: '创意设计、UI/UX、视觉艺术',
  }
  return descriptions[categoryId.value] || '浏览所有文章'
})

const filteredArticles = computed(() => {
  if (!categoryId.value) return mockArticles
  return mockArticles.filter(article => article.category === categoryId.value)
})

function getCategoryName(catId: string): string {
  const category = categories.find(c => c.id === catId)
  return category ? category.name : catId
}
</script>