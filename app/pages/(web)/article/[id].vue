<template>
  <!-- 主体内容区域 -->
  <main class="flex-1 py-8">
    <div
      class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-6 lg:gap-8 ">
      <!-- 左侧：文章内容 -->
      <div class="min-w-0">
        <BlogArticle :article-id="articleId" :article="article" :is-loading="isLoading" />
      </div>

      <!-- 右侧：侧边栏（移动端隐藏） -->
      <aside class="hidden md:flex flex-col gap-6 self-start">
        <BlogSidebar :article-id="articleId" :content="article?.content || ''" />

        <!-- <BlogDoc>
        </BlogDoc> -->
      </aside>
    </div>
  </main>
  <!-- 回到顶部按钮 -->
  <BackToTop />
</template>

<script setup lang="ts">
import { mockArticles } from '~/data/mock'

const route = useRoute()
const articleId = computed(() => route.params.id as string || '1')

const article = ref<any>({})
const isLoading = ref(true)

// 从 API 获取文章
async function loadArticle() {
  isLoading.value = true
  try {
    const response = await $fetch<{ article: any }>(`/api/articles/list?id=${articleId.value}`)
    if (response.article) {
      article.value = response.article
    } else {
      article.value = mockArticles.find(a => a.id === articleId.value) || mockArticles[0]
    }
  } catch (error) {
    console.error('加载文章失败:', error)
    article.value = mockArticles.find(a => a.id === articleId.value) || mockArticles[0]
  } finally {
    isLoading.value = false
  }
}

watch(articleId, loadArticle, { immediate: true })
</script>