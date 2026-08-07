<template>
  <aside class="py-2 px-6 bg-white w-[20rem] rounded-lg shadow-md ring-1 ring-gray-200 fixed">
    <!-- 文章目录 -->
    <div class="border-b border-gray-200 pb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">文章目录</h3>
      <nav class="max-h-[14rem] overflow-y-auto">
        <ul class="list-none p-0 m-0">
          <li v-for="item in tableOfContents" :key="item.id" class="mb-1">
            <a :href="`#${item.id}`"
              class="block px-2 py-1.5 text-gray-500 no-underline text-sm rounded transition-all duration-200 hover:text-emerald-600 hover:bg-emerald-50"
              :class="{ 'text-xs text-gray-400': item.level === 3 }" @click.prevent="scrollToSection(item.id)">
              {{ item.title }}
            </a>
            <ul v-if="item.children?.length" class="list-none pl-4 mt-1 mb-2">
              <li v-for="child in item.children" :key="child.id" class="mb-1">
                <a :href="`#${child.id}`"
                  class="block px-2 py-1.5 text-gray-400 no-underline text-xs rounded transition-all duration-200 hover:text-emerald-600"
                  @click.prevent="scrollToSection(child.id)">
                  {{ child.title }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>

    <!-- 热门文章 -->
    <div class="mt-2">
      <h3 class="text-lg font-semibold text-gray-800 mb-2 pb-2 border-b-2 border-gray-200">热门文章</h3>
      <ul class="list-none p-0 m-0">
        <li v-for="article in popularArticles" :key="article.id"
          class="mb-3 pb-3 border-b border-gray-100 last:border-0">
          <NuxtLink :to="`/article/${article.id}`" class="block no-underline">
            <span
              class="block text-sm text-gray-800 leading-snug transition-colors duration-200 hover:text-emerald-600">
              {{ article.title }}
            </span>
            <span class="block text-xs text-gray-400 mt-1">{{ article.viewCount }} 次阅读</span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- 文章分类 -->
    <div>
      <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">文章分类</h3>
      <div class="flex flex-wrap gap-2">
        <span v-for="category in categories" :key="category.id"
          class="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full transition-all duration-200 cursor-pointer hover:bg-emerald-600 hover:text-white">
          {{ category.name }} ({{ category.count }})
        </span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { mockCategories, getPopularArticles, generateTableOfContents } from '~/data/mock'

interface Props {
  articleId?: string
}

const props = withDefaults(defineProps<Props>(), {
  articleId: '1',
})

const tableOfContents = computed(() => generateTableOfContents(props.articleId))
const popularArticles = getPopularArticles(3)
const categories = mockCategories

function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>