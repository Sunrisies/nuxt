<template>
  <article class="bg-white rounded-lg shadow-sm overflow-hidden ring-1 ring-gray-200">
    <!-- 文章头部 -->
    <header class="px-8 pt-8 pb-6 border-b border-gray-200">
      <h1 class="text-3xl font-bold text-gray-800 leading-tight mb-4">{{ article.title }}</h1>
      <div class="flex flex-wrap gap-6 mb-4">
        <span class="flex items-center gap-2 text-sm text-gray-500">
          <Calendar class="text-base" :size="16" />
          {{ formatDate(article.createdAt) }}
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-500">
          <User class="text-base" :size="16" />
          {{ article.author }}
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-500">
          <Clock class="text-base" :size="16" />
          {{ article.readTime }} 分钟阅读
        </span>
        <span class="flex items-center gap-2 text-sm text-gray-500">
          <Eye class="text-base" :size="16" />
          {{ article.viewCount }} 次阅读
        </span>
      </div>
      <div class="flex flex-wrap gap-2">
        <span v-for="tag in article.tags" :key="tag"
          class="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-xs rounded-full border border-emerald-200">
          {{ tag }}
        </span>
      </div>
    </header>

    <!-- 文章内容 -->
    <div class="px-8 py-6 leading-relaxed text-gray-700">
      <Markdown :value="article.content" :options="{ autoUnwrap: true, autoClose: true }" />
    </div>

    <!-- 文章底部 -->
    <footer class="px-8 pt-6 pb-8 border-t border-gray-200">
      <div class="flex gap-6 mb-8">
        <button
          class="flex items-center gap-2 px-5 py-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer transition-all duration-200 hover:bg-emerald-50 hover:border-emerald-200"
          @click="handleLike">
          <Heart class="text-xl" :size="20" />
          <span class="text-sm text-gray-600 font-medium">{{ article.likeCount }}</span>
        </button>
        <button
          class="flex items-center gap-2 px-5 py-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer transition-all duration-200 hover:bg-emerald-50 hover:border-emerald-200">
          <MessageCircle class="text-xl" :size="20" />
          <span class="text-sm text-gray-600 font-medium">{{ article.commentCount }}</span>
        </button>
      </div>

      <!-- 相关文章推荐 -->
      <div class="bg-gray-50 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">相关文章推荐</h3>
        <ul class="list-none p-0 m-0">
          <li v-for="related in relatedArticles" :key="related.id"
            class="mb-3 pb-3 border-b border-gray-200 last:mb-0 last:pb-0 last:border-b-0">
            <NuxtLink :to="`/article/${related.id}`"
              class="block no-underline transition-all duration-200 hover:translate-x-1">
              <span
                class="block text-base text-gray-700 font-medium leading-snug transition-colors duration-200 hover:text-emerald-600">{{
                  related.title }}</span>
              <span class="block text-xs text-gray-400 mt-1">{{ related.readTime }} 分钟阅读</span>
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

:deep(h1) {
  @apply text-3xl font-bold text-gray-800 mt-8 mb-4;
  scroll-margin-top: 5rem;
}

:deep(h2) {
  @apply text-2xl font-semibold text-gray-800 mt-8 mb-4 pb-2 border-b-2 border-gray-200;
  scroll-margin-top: 5rem;
}

:deep(h3) {
  @apply text-xl font-semibold text-gray-700 mt-6 mb-3;
  scroll-margin-top: 5rem;
}

.article-content :deep(p) {
  @apply mb-4;
}

.article-content :deep(pre) {
  @apply bg-gray-800 text-gray-50 p-6 rounded-lg overflow-x-auto my-6 font-mono text-sm leading-relaxed;
}

.article-content :deep(code) {
  @apply bg-gray-100 text-pink-500 px-1.5 py-0.5 rounded font-mono text-sm;
}

.article-content :deep(pre code) {
  @apply bg-transparent text-inherit p-0 rounded-none;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  @apply my-4 pl-6;
}

.article-content :deep(li) {
  @apply mb-2 text-gray-600;
}

.article-content :deep(a) {
  @apply text-emerald-600 underline underline-offset-2;
}

.article-content :deep(a:hover) {
  @apply text-emerald-700;
}

.article-content :deep(hr) {
  @apply border-none border-t-2 border-gray-200 my-8;
}

.article-content :deep(blockquote) {
  @apply border-l-4 border-emerald-600 pl-4 my-6 text-gray-500 italic;
}

.article-content :deep(table) {
  @apply w-full border-collapse text-base my-6 border border-gray-200 rounded-lg overflow-hidden;
}

.article-content :deep(th) {
  @apply bg-gray-50 font-semibold text-gray-800 px-4 py-3 text-left border-b-2 border-gray-200;
}

.article-content :deep(td) {
  @apply px-4 py-3 border-b border-gray-100 text-gray-600;
}

.article-content :deep(tr:last-child td) {
  @apply border-b-0;
}

.article-content :deep(tr:hover td) {
  @apply bg-gray-50;
}
</style>
