<template>
  <aside class="top-8 p-6 bg-white rounded-lg shadow-sm">
    <!-- 目录导航 - 固定在视口 -->
    <div ref="tocRef" class="border-b border-gray-200 pb-6" :style="tocStyle">
      <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">文章目录</h3>
      <nav class="max-h-[calc(100vh-12rem)] overflow-y-auto">
        <ul class="list-none p-0 m-0">
          <li v-for="item in tableOfContents" :key="item.id" class="mb-1">
            <a
              :href="`#${item.id}`"
              class="block px-2 py-1.5 text-gray-500 no-underline text-sm rounded transition-all duration-200 hover:text-emerald-600 hover:bg-emerald-50"
              :class="{ 'text-xs text-gray-400': item.level === 3 }"
              @click.prevent="scrollToSection(item.id)"
            >
              {{ item.title }}
            </a>
            <ul v-if="item.children?.length" class="list-none pl-4 mt-1 mb-2">
              <li v-for="child in item.children" :key="child.id" class="mb-1">
                <a
                  :href="`#${child.id}`"
                  class="block px-2 py-1.5 text-gray-400 no-underline text-xs rounded transition-all duration-200 hover:text-emerald-600"
                  @click.prevent="scrollToSection(child.id)"
                >
                  {{ child.title }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>

    <!-- 占位元素，防止目录脱离文档流后塌陷 -->
    <div :style="{ height: tocHeight }"></div>

    <!-- 以下内容随页面滚动 -->
    <div class="sidebar-scrollable">
      <!-- 热门文章 -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">热门文章</h3>
        <ul class="list-none p-0 m-0">
          <li v-for="article in popularArticles" :key="article.id" class="mb-3 pb-3 border-b border-gray-100">
            <NuxtLink :to="`/article/${article.id}`" class="block no-underline">
              <span class="block text-sm text-gray-700 leading-snug transition-colors duration-200 hover:text-emerald-600">{{ article.title }}</span>
              <span class="block text-xs text-gray-400 mt-1">{{ article.viewCount }} 次阅读</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- 最新文章 -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">最新文章</h3>
        <ul class="list-none p-0 m-0">
          <li v-for="article in recentArticles" :key="article.id" class="mb-3 pb-3 border-b border-gray-100">
            <NuxtLink :to="`/article/${article.id}`" class="block no-underline">
              <span class="block text-sm text-gray-700 leading-snug transition-colors duration-200 hover:text-emerald-600">{{ article.title }}</span>
              <span class="block text-xs text-gray-400 mt-1">{{ article.createdAt }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- 分类标签 -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">文章分类</h3>
        <div class="flex flex-wrap gap-2">
          <span v-for="category in categories" :key="category.id" class="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full transition-all duration-200 cursor-pointer hover:bg-emerald-600 hover:text-white">
            {{ category.name }} ({{ category.count }})
          </span>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { mockCategories, getPopularArticles, getRecentArticles, generateTableOfContents } from '~/data/mock'

interface Props {
  articleId?: string
}

const props = withDefaults(defineProps<Props>(), {
  articleId: '1',
})

const tableOfContents = computed(() => generateTableOfContents(props.articleId))
const popularArticles = getPopularArticles(3)
const recentArticles = getRecentArticles(3)
const categories = mockCategories

const tocRef = ref<HTMLElement | null>(null)
const tocHeight = ref('0px')
const tocStyle = ref({})

function updateTocPosition() {
  if (!tocRef.value) return

  const rect = tocRef.value.getBoundingClientRect()
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  tocHeight.value = `${rect.height}px`

  tocStyle.value = {
    position: 'fixed',
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    right: `${window.innerWidth - rect.right}px`,
    backgroundColor: 'white',
    zIndex: 10,
  }
}

function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  updateTocPosition()
  window.addEventListener('resize', updateTocPosition)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateTocPosition)
})
</script>


