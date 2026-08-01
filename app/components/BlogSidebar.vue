<template>
  <aside class="blog-sidebar">
    <!-- 目录导航 -->
    <div class="sidebar-section">
      <h3 class="sidebar-title">文章目录</h3>
      <nav class="toc-nav">
        <ul class="toc-list">
          <li v-for="item in tableOfContents" :key="item.id" class="toc-item">
            <a
              :href="`#${item.id}`"
              class="toc-link"
              :class="{ 'toc-link--h3': item.level === 3 }"
              @click.prevent="scrollToSection(item.id)"
            >
              {{ item.title }}
            </a>
            <ul v-if="item.children?.length" class="toc-sublist">
              <li v-for="child in item.children" :key="child.id" class="toc-item">
                <a
                  :href="`#${child.id}`"
                  class="toc-link toc-link--child"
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

    <!-- 热门文章 -->
    <div class="sidebar-section">
      <h3 class="sidebar-title">热门文章</h3>
      <ul class="article-list">
        <li v-for="article in popularArticles" :key="article.id" class="article-item">
          <NuxtLink :to="`/article/${article.id}`" class="article-link">
            <span class="article-title">{{ article.title }}</span>
            <span class="article-meta">{{ article.viewCount }} 次阅读</span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- 最新文章 -->
    <div class="sidebar-section">
      <h3 class="sidebar-title">最新文章</h3>
      <ul class="article-list">
        <li v-for="article in recentArticles" :key="article.id" class="article-item">
          <NuxtLink :to="`/article/${article.id}`" class="article-link">
            <span class="article-title">{{ article.title }}</span>
            <span class="article-meta">{{ article.createdAt }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- 分类标签 -->
    <div class="sidebar-section">
      <h3 class="sidebar-title">文章分类</h3>
      <div class="category-tags">
        <span v-for="category in categories" :key="category.id" class="category-tag">
          {{ category.name }} ({{ category.count }})
        </span>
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
const popularArticles = getPopularArticles(5)
const recentArticles = getRecentArticles(5)
const categories = mockCategories

function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.blog-sidebar {
  position: sticky;
  top: 2rem;
  padding: 1.5rem;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.sidebar-section {
  margin-bottom: 2rem;
}

.sidebar-section:last-child {
  margin-bottom: 0;
}

.sidebar-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e5e7eb;
}

.toc-nav {
  max-height: 300px;
  overflow-y: auto;
}

.toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-sublist {
  list-style: none;
  padding-left: 1rem;
  margin: 0.25rem 0 0.5rem;
}

.toc-item {
  margin-bottom: 0.25rem;
}

.toc-link {
  display: block;
  padding: 0.375rem 0.5rem;
  color: #6b7280;
  text-decoration: none;
  font-size: 0.875rem;
  border-radius: 0.25rem;
  transition: all 0.2s;
}

.toc-link:hover {
  color: #059669;
  background-color: #ecfdf5;
}

.toc-link--child {
  font-size: 0.8125rem;
  color: #9ca3af;
}

.toc-link--child:hover {
  color: #059669;
}

.article-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.article-item {
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #f3f4f6;
}

.article-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.article-link {
  display: block;
  text-decoration: none;
}

.article-title {
  display: block;
  font-size: 0.875rem;
  color: #374151;
  line-height: 1.4;
  transition: color 0.2s;
}

.article-link:hover .article-title {
  color: #059669;
}

.article-meta {
  display: block;
  font-size: 0.75rem;
  color: #9ca3af;
  margin-top: 0.25rem;
}

.category-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.category-tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #f3f4f6;
  color: #4b5563;
  font-size: 0.8125rem;
  border-radius: 9999px;
  transition: all 0.2s;
  cursor: pointer;
}

.category-tag:hover {
  background-color: #059669;
  color: white;
}
</style>
