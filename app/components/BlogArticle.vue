<template>
  <article class="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden ring-1 ring-gray-200 dark:ring-gray-800">
    <!-- 文章头部 -->
    <header class="px-8 pt-8 pb-6 border-b border-gray-200 dark:border-gray-800">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-4">{{ article.title }}</h1>
      <div class="flex flex-wrap gap-6 mb-4">
        <span class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Calendar class="text-base" :size="16" />
          {{ formatDate(article.createdAt) }}
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <User class="text-base" :size="16" />
          {{ article.author }}
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Clock class="text-base" :size="16" />
          {{ article.readTime }} 分钟阅读
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Eye class="text-base" :size="16" />
          {{ article.viewCount }} 次阅读
        </span>
      </div>
      <div class="flex flex-wrap gap-2">
        <span v-for="tag in article.tags" :key="tag"
          class="inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs rounded-full border border-emerald-200 dark:border-emerald-700">
          {{ tag }}
        </span>
      </div>
    </header>

    <!-- 文章内容 -->
    <div class="article-content px-8 py-6 leading-relaxed">
      <Markdown :value="article.content" :options="{ autoUnwrap: true, autoClose: true }" />
    </div>

    <!-- 文章底部 -->
    <footer class="px-8 pt-6 pb-8 border-t border-gray-200 dark:border-gray-800">
      <div class="flex gap-6 mb-8">
        <button
          class="flex items-center gap-2 px-5 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:border-emerald-200 dark:hover:border-emerald-700"
          @click="handleLike">
          <Heart class="text-xl" :size="20" />
          <span class="text-sm text-gray-700 dark:text-gray-200 font-medium">{{ article.likeCount }}</span>
        </button>
        <button
          class="flex items-center gap-2 px-5 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:border-emerald-200 dark:hover:border-emerald-700">
          <MessageCircle class="text-xl" :size="20" />
          <span class="text-sm text-gray-700 dark:text-gray-200 font-medium">{{ article.commentCount }}</span>
        </button>
      </div>

      <!-- 相关文章推荐 -->
      <div class="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">相关文章推荐</h3>
        <ul class="list-none p-0 m-0">
          <li v-for="related in relatedArticles" :key="related.id"
            class="mb-3 pb-3 border-b border-gray-200 dark:border-gray-700 last:mb-0 last:pb-0 last:border-b-0">
            <NuxtLink :to="'/article/' + related.id"
              class="block no-underline transition-all duration-200 hover:translate-x-1">
              <span
                class="block text-base text-gray-800 dark:text-gray-100 font-medium leading-snug transition-colors duration-200 hover:text-emerald-600 dark:hover:text-emerald-400">{{
                  related.title }}</span>
              <span class="block text-xs text-gray-500 dark:text-gray-400 mt-1">{{ related.readTime }} 分钟阅读</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { getRelatedArticles } from '~/data/mock'
import { Calendar, User, Clock, Eye, Heart, MessageCircle } from 'lucide-vue-next'

interface Props {
  articleId?: string
  article?: any
  isLoading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  articleId: '1',
  article: () => ({}),
  isLoading: false,
})

const relatedArticles = ref<any[]>([])

// 加载相关文章
function loadRelatedArticles() {
  if (props.article?.id) {
    relatedArticles.value = getRelatedArticles(props.article.id)
  }
}

function handleLike() {
  if (props.article) {
    props.article.likeCount++
  }
}

watch(() => props.article, loadRelatedArticles, { immediate: true })
</script>

<style scoped>
@reference "tailwindcss";

/* 确保样式应用到 comark 渲染的元素 */
.article-content :deep(*) {
  @apply transition-colors duration-200;
}

.article-content :deep(h1) {
  @apply text-3xl font-bold text-gray-900 dark:text-white mt-8 mb-4;
  scroll-margin-top: 5rem;
}

.article-content :deep(h2) {
  @apply text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700;
  scroll-margin-top: 5rem;
}

.article-content :deep(h3) {
  @apply text-xl font-semibold text-gray-800 dark:text-gray-100 mt-6 mb-3;
  scroll-margin-top: 5rem;
}

.article-content :deep(h4) {
  @apply text-lg font-semibold text-gray-800 dark:text-gray-100 mt-6 mb-3;
  scroll-margin-top: 5rem;
}

.article-content :deep(p) {
  @apply mb-4 text-gray-700 dark:text-gray-200 leading-relaxed;
}

.article-content :deep(strong) {
  @apply font-semibold text-gray-900 dark:text-white;
}

.article-content :deep(em) {
  @apply italic;
}

.article-content :deep(a) {
  @apply text-emerald-600 dark:text-emerald-400 underline underline-offset-2;
}

.article-content :deep(a:hover) {
  @apply text-emerald-700 dark:text-emerald-300;
}

.article-content :deep(pre) {
  @apply bg-gray-800 dark:bg-gray-950 text-gray-100 p-6 rounded-lg overflow-x-auto my-6 font-mono text-sm leading-relaxed;
}

.article-content :deep(code) {
  @apply bg-gray-100 dark:bg-gray-800 text-pink-600 dark:text-pink-400 px-1.5 py-0.5 rounded font-mono text-sm;
}

.article-content :deep(pre code) {
  @apply bg-transparent text-inherit p-0 rounded-none;
}

.article-content :deep(ul) {
  @apply my-4 pl-6 list-disc;
}

.article-content :deep(ol) {
  @apply my-4 pl-6 list-decimal;
}

.article-content :deep(li) {
  @apply mb-2 text-gray-700 dark:text-gray-200;
}

.article-content :deep(li strong) {
  @apply font-semibold text-gray-900 dark:text-white;
}

.article-content :deep(blockquote) {
  @apply border-l-4 border-emerald-600 dark:border-emerald-400 pl-4 my-6 text-gray-600 dark:text-gray-300 italic;
}

.article-content :deep(hr) {
  @apply border-none border-t-2 border-gray-200 dark:border-gray-700 my-8;
}

.article-content :deep(table) {
  @apply w-full border-collapse text-base my-6 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden;
}

.article-content :deep(th) {
  @apply bg-gray-50 dark:bg-gray-800 font-semibold text-gray-900 dark:text-white px-4 py-3 text-left border-b-2 border-gray-200 dark:border-gray-700;
}

.article-content :deep(td) {
  @apply px-4 py-3 border-b border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-200;
}

.article-content :deep(tr:last-child td) {
  @apply border-b-0;
}

.article-content :deep(tr:hover td) {
  @apply bg-gray-50 dark:bg-gray-800/50;
}

/* 图片样式 */
.article-content :deep(img) {
  @apply rounded-lg max-w-full my-4;
}
</style>
