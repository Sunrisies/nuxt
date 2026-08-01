<template>
  <div class="category-layout">
    <!-- 头部导航 -->
    <header class="blog-header">
      <div class="header-container">
        <div class="header-left">
          <h1 class="blog-title">
            <NuxtLink to="/" class="title-link">小明的博客</NuxtLink>
          </h1>
          <p class="blog-subtitle">热爱生活，热爱技术，喜欢分享</p>
        </div>
        <nav class="header-nav">
          <NuxtLink to="/" class="nav-link">首页</NuxtLink>
          <NuxtLink to="/category/tech" class="nav-link" :class="{ 'nav-link--active': categoryId === 'tech' }">技术分享</NuxtLink>
          <NuxtLink to="/category/life" class="nav-link" :class="{ 'nav-link--active': categoryId === 'life' }">生活随笔</NuxtLink>
          <NuxtLink to="/category/travel" class="nav-link" :class="{ 'nav-link--active': categoryId === 'travel' }">旅行游记</NuxtLink>
          <NuxtLink to="/about" class="nav-link">关于我</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- 主体内容区域 -->
    <main class="category-main">
      <div class="main-container">
        <!-- 左侧：文章列表 -->
        <div class="content-area">
          <div class="category-header">
            <h2 class="category-title">{{ categoryName }}</h2>
            <p class="category-description">{{ categoryDescription }}</p>
          </div>

          <div class="article-list">
            <article v-for="article in filteredArticles" :key="article.id" class="article-card">
              <NuxtLink :to="`/article/${article.id}`" class="card-link">
                <div class="card-header">
                  <span class="card-category">{{ getCategoryName(article.category) }}</span>
                  <span class="card-date">{{ article.createdAt }}</span>
                </div>
                <h3 class="card-title">{{ article.title }}</h3>
                <p class="card-excerpt">{{ article.excerpt }}</p>
                <div class="card-footer">
                  <div class="card-tags">
                    <span v-for="tag in article.tags.slice(0, 3)" :key="tag" class="card-tag">
                      {{ tag }}
                    </span>
                  </div>
                  <div class="card-stats">
                    <span class="stat">
                      <Eye class="stat-icon" :size="14" />
                      {{ article.viewCount }}
                    </span>
                    <span class="stat">
                      <Heart class="stat-icon" :size="14" />
                      {{ article.likeCount }}
                    </span>
                    <span class="stat">
                      <MessageCircle class="stat-icon" :size="14" />
                      {{ article.commentCount }}
                    </span>
                  </div>
                </div>
              </NuxtLink>
            </article>
          </div>

          <!-- 空状态 -->
          <div v-if="filteredArticles.length === 0" class="empty-state">
            <p class="empty-text">暂无文章</p>
            <NuxtLink to="/" class="back-link">返回首页</NuxtLink>
          </div>
        </div>

        <!-- 右侧：侧边栏（PC和平板显示，移动端隐藏） -->
        <aside class="sidebar-area">
          <!-- 个人信息卡片 -->
          <div class="profile-card">
            <div class="profile-avatar">
              <img :src="user.avatar" :alt="user.name" class="avatar-img" />
            </div>
            <h3 class="profile-name">{{ user.name }}</h3>
            <p class="profile-bio">{{ user.bio }}</p>
            <div class="profile-links">
              <a v-if="user.socialLinks.github" :href="user.socialLinks.github" target="_blank" class="social-link">
                GitHub
              </a>
              <a v-if="user.socialLinks.twitter" :href="user.socialLinks.twitter" target="_blank" class="social-link">
                Twitter
              </a>
              <a v-if="user.socialLinks.email" :href="`mailto:${user.socialLinks.email}`" class="social-link">
                邮箱
              </a>
            </div>
          </div>

          <!-- 分类标签 -->
          <div class="sidebar-section">
            <h3 class="sidebar-title">文章分类</h3>
            <div class="category-list">
              <NuxtLink
                v-for="category in categories"
                :key="category.id"
                :to="`/category/${category.id}`"
                class="category-item"
                :class="{ 'category-item--active': category.id === categoryId }"
              >
                <span class="category-name">{{ category.name }}</span>
                <span class="category-count">{{ category.count }}</span>
              </NuxtLink>
            </div>
          </div>

          <!-- 标签云 -->
          <div class="sidebar-section">
            <h3 class="sidebar-title">热门标签</h3>
            <div class="tag-cloud">
              <span v-for="tag in tags" :key="tag.id" class="tag-item">
                {{ tag.name }}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>

    <!-- 底部 -->
    <footer class="blog-footer">
      <div class="footer-container">
        <p class="footer-text">© 2024 小明的博客. All rights reserved.</p>
        <div class="footer-links">
          <a href="#" class="footer-link">隐私政策</a>
          <a href="#" class="footer-link">使用条款</a>
          <a href="#" class="footer-link">联系我们</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { mockArticles, mockCategories, mockTags, mockUser } from '~/data/mock'
import { Eye, Heart, MessageCircle } from 'lucide-vue-next'

const route = useRoute()
const categoryId = computed(() => route.params.id as string)

const categories = mockCategories
const tags = mockTags
const user = mockUser

// 获取分类信息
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

// 获取分类下的文章
const filteredArticles = computed(() => {
  if (!categoryId.value) return mockArticles
  return mockArticles.filter(article => article.category === categoryId.value)
})

// 获取分类名称
function getCategoryName(categoryId: string): string {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : categoryId
}
</script>

<style scoped>
.category-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f9fafb;
}

/* 头部导航 */
.blog-header {
  background-color: white;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  flex-direction: column;
}

.blog-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.title-link {
  text-decoration: none;
  color: inherit;
  transition: color 0.2s;
}

.title-link:hover {
  color: #059669;
}

.blog-subtitle {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0.25rem 0 0;
}

.header-nav {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: #6b7280;
  font-size: 0.9375rem;
  font-weight: 500;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.nav-link:hover {
  color: #059669;
  border-bottom-color: #059669;
}

.nav-link--active {
  color: #059669;
  border-bottom-color: #059669;
}

/* 主体内容 */
.category-main {
  flex: 1;
  padding: 2rem 0;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 2rem;
}

/* 左侧内容区域 */
.content-area {
  min-width: 0;
}

.category-header {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem 2rem;
  margin-bottom: 1.5rem;
}

.category-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem;
}

.category-description {
  font-size: 0.9375rem;
  color: #6b7280;
  margin: 0;
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.article-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.2s;
}

.article-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-link {
  display: block;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.card-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #ecfdf5;
  color: #059669;
  font-size: 0.8125rem;
  border-radius: 9999px;
  border: 1px solid #a7f3d0;
}

.card-date {
  font-size: 0.8125rem;
  color: #9ca3af;
}

.card-title {
  font-size: 1.375rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem;
  line-height: 1.4;
  transition: color 0.2s;
}

.card-link:hover .card-title {
  color: #059669;
}

.card-excerpt {
  font-size: 0.9375rem;
  color: #6b7280;
  line-height: 1.6;
  margin: 0 0 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
}

.card-tags {
  display: flex;
  gap: 0.5rem;
}

.card-tag {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  background-color: #f3f4f6;
  color: #6b7280;
  font-size: 0.75rem;
  border-radius: 0.25rem;
}

.card-stats {
  display: flex;
  gap: 1rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  color: #9ca3af;
}

.stat-icon {
  font-size: 0.875rem;
}

/* 空状态 */
.empty-state {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 3rem;
  text-align: center;
}

.empty-text {
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0 0 1rem;
}

.back-link {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  background-color: #059669;
  color: white;
  text-decoration: none;
  border-radius: 0.375rem;
  font-size: 0.9375rem;
  transition: background-color 0.2s;
}

.back-link:hover {
  background-color: #047857;
}

/* 右侧侧边栏 */
.sidebar-area {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* 个人信息卡片 */
.profile-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  text-align: center;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #ecfdf5;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem;
}

.profile-bio {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.6;
  margin: 0 0 1rem;
}

.profile-links {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.social-link {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  background-color: #f3f4f6;
  color: #4b5563;
  text-decoration: none;
  font-size: 0.8125rem;
  border-radius: 0.375rem;
  transition: all 0.2s;
}

.social-link:hover {
  background-color: #059669;
  color: white;
}

/* 侧边栏通用样式 */
.sidebar-section {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}

.sidebar-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e5e7eb;
}

/* 分类列表 */
.category-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.75rem;
  text-decoration: none;
  color: #374151;
  border-radius: 0.375rem;
  transition: all 0.2s;
}

.category-item:hover {
  background-color: #ecfdf5;
  color: #059669;
}

.category-item--active {
  background-color: #ecfdf5;
  color: #059669;
}

.category-name {
  font-size: 0.9375rem;
}

.category-count {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  background-color: #f3f4f6;
  color: #6b7280;
  font-size: 0.75rem;
  border-radius: 9999px;
}

.category-item:hover .category-count,
.category-item--active .category-count {
  background-color: #a7f3d0;
  color: #059669;
}

/* 标签云 */
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-item {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #f3f4f6;
  color: #4b5563;
  font-size: 0.8125rem;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-item:hover {
  background-color: #059669;
  color: white;
}

/* 底部 */
.blog-footer {
  background-color: white;
  border-top: 1px solid #e5e7eb;
  padding: 2rem 0;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-text {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-link {
  font-size: 0.875rem;
  color: #6b7280;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-link:hover {
  color: #059669;
}

/* 响应式布局 */

/* 平板端 (768px - 1024px) */
@media (max-width: 1024px) {
  .main-container {
    grid-template-columns: 1fr 280px;
    gap: 1.5rem;
  }

  .header-container {
    padding: 1rem 1.5rem;
  }

  .blog-title {
    font-size: 1.25rem;
  }

  .nav-link {
    font-size: 0.875rem;
  }

  .category-title {
    font-size: 1.5rem;
  }
}

/* 移动端 (< 768px) */
@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .header-left {
    align-items: center;
    text-align: center;
  }

  .header-nav {
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-link {
    font-size: 0.8125rem;
    padding: 0.375rem 0;
  }

  .main-container {
    grid-template-columns: 1fr;
    padding: 0 1rem;
  }

  .sidebar-area {
    display: none;
  }

  .category-header {
    padding: 1rem;
  }

  .category-title {
    font-size: 1.25rem;
  }

  .card-link {
    padding: 1rem;
  }

  .card-title {
    font-size: 1.125rem;
  }

  .card-excerpt {
    font-size: 0.875rem;
    -webkit-line-clamp: 3;
  }

  .card-footer {
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
  }

  .footer-container {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}

/* 小移动端 (< 480px) */
@media (max-width: 480px) {
  .header-nav {
    gap: 0.75rem;
  }

  .nav-link {
    font-size: 0.75rem;
  }

  .article-card {
    border-radius: 0.375rem;
  }

  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .card-tags {
    flex-wrap: wrap;
  }
}
</style>
