<template>
  <article class="blog-article">
    <!-- 文章头部 -->
    <header class="article-header">
      <h1 class="article-title">{{ article.title }}</h1>
      <div class="article-meta">
        <span class="meta-item">
          <Calendar class="meta-icon" :size="16" />
          {{ article.createdAt }}
        </span>
        <span class="meta-item">
          <User class="meta-icon" :size="16" />
          {{ article.author }}
        </span>
        <span class="meta-item">
          <Clock class="meta-icon" :size="16" />
          {{ article.readTime }} 分钟阅读
        </span>
        <span class="meta-item">
          <Eye class="meta-icon" :size="16" />
          {{ article.viewCount }} 次阅读
        </span>
      </div>
      <div class="article-tags">
        <span v-for="tag in article.tags" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>
    </header>

    <!-- 文章内容 -->
    <div class="article-content" v-html="renderedContent" />

    <!-- 文章底部 -->
    <footer class="article-footer">
      <div class="article-stats">
        <button class="stat-button" @click="handleLike">
          <Heart class="stat-icon" :size="20" />
          <span class="stat-count">{{ article.likeCount }}</span>
        </button>
        <button class="stat-button">
          <MessageCircle class="stat-icon" :size="20" />
          <span class="stat-count">{{ article.commentCount }}</span>
        </button>
      </div>

      <!-- 相关文章推荐 -->
      <div class="related-articles">
        <h3 class="related-title">相关文章推荐</h3>
        <ul class="related-list">
          <li v-for="related in relatedArticles" :key="related.id" class="related-item">
            <NuxtLink :to="`/article/${related.id}`" class="related-link">
              <span class="related-article-title">{{ related.title }}</span>
              <span class="related-meta">{{ related.readTime }} 分钟阅读</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { mockArticles, getRelatedArticles } from '~/data/mock'
import { Calendar, User, Clock, Eye, Heart, MessageCircle } from 'lucide-vue-next'

interface Props {
  articleId?: string
}

const props = withDefaults(defineProps<Props>(), {
  articleId: '1',
})

const article = computed(() => mockArticles.find(a => a.id === props.articleId) || mockArticles[0])
const relatedArticles = computed(() => getRelatedArticles(props.articleId, 3))

// 简单的 Markdown 渲染（实际项目中应使用专业的 Markdown 库）
const renderedContent = computed(() => {
  let content = article.value.content

  // 转义 HTML
  content = content.replace(/&/g, '&amp;')
  content = content.replace(/</g, '&lt;')
  content = content.replace(/>/g, '&gt;')

  // 标题
  content = content.replace(/^### (.+)$/gm, '<h3 id="$1" class="heading-3">$1</h3>')
  content = content.replace(/^## (.+)$/gm, '<h2 id="$1" class="heading-2">$1</h2>')
  content = content.replace(/^# (.+)$/gm, '<h1 class="heading-1">$1</h1>')

  // 代码块
  content = content.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="code-block"><code class="language-$1">$2</code></pre>')

  // 行内代码
  content = content.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')

  // 粗体和斜体
  content = content.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  content = content.replace(/\*([^*]+)\*/g, '<em>$1</em>')

  // 链接
  content = content.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="article-link" target="_blank">$1</a>')

  // 列表
  content = content.replace(/^- (.+)$/gm, '<li class="list-item">$1</li>')
  content = content.replace(/(<li class="list-item">.*<\/li>)/s, '<ul class="list">$1</ul>')

  // 段落
  content = content.replace(/\n\n/g, '</p><p class="paragraph">')
  content = '<p class="paragraph">' + content + '</p>'

  // 水平线
  content = content.replace(/---/g, '<hr class="divider" />')

  return content
})

function handleLike() {
  // 模拟点赞功能
  article.value.likeCount++
}
</script>

<style scoped>
.blog-article {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.article-header {
  padding: 2rem 2rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.article-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.3;
  margin: 0 0 1rem;
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.meta-icon {
  font-size: 1rem;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #ecfdf5;
  color: #059669;
  font-size: 0.8125rem;
  border-radius: 9999px;
  border: 1px solid #a7f3d0;
}

.article-content {
  padding: 2rem;
  line-height: 1.8;
  color: #374151;
}

.article-content :deep(.heading-1) {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin: 2rem 0 1rem;
}

.article-content :deep(.heading-2) {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 2rem 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e5e7eb;
}

.article-content :deep(.heading-3) {
  font-size: 1.25rem;
  font-weight: 600;
  color: #374151;
  margin: 1.5rem 0 0.75rem;
}

.article-content :deep(.paragraph) {
  margin: 0 0 1rem;
}

.article-content :deep(.code-block) {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 1.5rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
  font-size: 0.875rem;
  line-height: 1.6;
}

.article-content :deep(.inline-code) {
  background-color: #f3f4f6;
  color: #ec4899;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
  font-size: 0.875em;
}

.article-content :deep(.list) {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.article-content :deep(.list-item) {
  margin-bottom: 0.5rem;
  color: #4b5563;
}

.article-content :deep(.article-link) {
  color: #059669;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.article-content :deep(.article-link:hover) {
  color: #047857;
}

.article-content :deep(.divider) {
  border: none;
  border-top: 2px solid #e5e7eb;
  margin: 2rem 0;
}

.article-footer {
  padding: 1.5rem 2rem 2rem;
  border-top: 1px solid #e5e7eb;
}

.article-stats {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.stat-button:hover {
  background-color: #ecfdf5;
  border-color: #a7f3d0;
}

.stat-icon {
  font-size: 1.25rem;
}

.stat-count {
  font-size: 0.875rem;
  color: #4b5563;
  font-weight: 500;
}

.related-articles {
  background-color: #f9fafb;
  border-radius: 0.5rem;
  padding: 1.5rem;
}

.related-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem;
}

.related-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.related-item {
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e5e7eb;
}

.related-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.related-link {
  display: block;
  text-decoration: none;
  transition: all 0.2s;
}

.related-link:hover {
  transform: translateX(4px);
}

.related-article-title {
  display: block;
  font-size: 0.9375rem;
  color: #374151;
  font-weight: 500;
  line-height: 1.4;
  transition: color 0.2s;
}

.related-link:hover .related-article-title {
  color: #059669;
}

.related-meta {
  display: block;
  font-size: 0.8125rem;
  color: #9ca3af;
  margin-top: 0.25rem;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .article-header {
    padding: 1.5rem;
  }

  .article-title {
    font-size: 1.5rem;
  }

  .article-meta {
    gap: 1rem;
  }

  .meta-item {
    font-size: 0.8125rem;
  }

  .article-content {
    padding: 1.5rem;
  }

  .article-content :deep(.code-block) {
    padding: 1rem;
    font-size: 0.8125rem;
  }

  .article-footer {
    padding: 1.5rem;
  }
}
</style>
