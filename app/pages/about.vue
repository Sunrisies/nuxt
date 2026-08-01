<template>
  <div class="about-layout">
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
          <NuxtLink to="/category/tech" class="nav-link">技术分享</NuxtLink>
          <NuxtLink to="/category/life" class="nav-link">生活随笔</NuxtLink>
          <NuxtLink to="/category/travel" class="nav-link">旅行游记</NuxtLink>
          <NuxtLink to="/about" class="nav-link nav-link--active">关于我</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- 主体内容区域 -->
    <main class="about-main">
      <div class="main-container">
        <!-- 左侧：关于内容 -->
        <div class="content-area">
          <div class="about-card">
            <div class="about-header">
              <div class="about-avatar">
                <img :src="user.avatar" :alt="user.name" class="avatar-img" />
              </div>
              <div class="about-info">
                <h2 class="about-name">{{ user.name }}</h2>
                <p class="about-bio">{{ user.bio }}</p>
                <div class="about-links">
                  <a v-if="user.website" :href="user.website" target="_blank" class="about-link">
                    <Globe :size="16" />
                    个人网站
                  </a>
                  <a v-if="user.socialLinks.github" :href="user.socialLinks.github" target="_blank" class="about-link">
                    <Github :size="16" />
                    GitHub
                  </a>
                  <a v-if="user.socialLinks.twitter" :href="user.socialLinks.twitter" target="_blank" class="about-link">
                    <Twitter :size="16" />
                    Twitter
                  </a>
                  <a v-if="user.socialLinks.email" :href="`mailto:${user.socialLinks.email}`" class="about-link">
                    <Mail :size="16" />
                    邮箱
                  </a>
                </div>
              </div>
            </div>

            <div class="about-content">
              <h3 class="section-title">关于博客</h3>
              <p class="section-text">
                这是我的个人博客，主要用于分享技术文章、生活感悟和旅行游记。
                博客使用 Nuxt.js 构建，采用清新简约的设计风格。
              </p>

              <h3 class="section-title">技术栈</h3>
              <div class="tech-stack">
                <span class="tech-item">Nuxt.js</span>
                <span class="tech-item">Vue 3</span>
                <span class="tech-item">TypeScript</span>
                <span class="tech-item">Tailwind CSS</span>
                <span class="tech-item">Vite</span>
              </div>

              <h3 class="section-title">联系方式</h3>
              <p class="section-text">
                如果你有任何问题或建议，欢迎通过以下方式联系我：
              </p>
              <ul class="contact-list">
                <li class="contact-item">邮箱：{{ user.socialLinks.email }}</li>
                <li class="contact-item">GitHub：{{ user.socialLinks.github }}</li>
                <li class="contact-item">Twitter：{{ user.socialLinks.twitter }}</li>
              </ul>

              <h3 class="section-title">友情链接</h3>
              <div class="friend-links">
                <a href="#" class="friend-link">Vue.js 官方文档</a>
                <a href="#" class="friend-link">Nuxt.js 官方文档</a>
                <a href="#" class="friend-link">Tailwind CSS</a>
                <a href="#" class="friend-link">Vite 官方文档</a>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：侧边栏（PC和平板显示，移动端隐藏） -->
        <aside class="sidebar-area">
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
            <div class="category-list">
              <NuxtLink
                v-for="category in categories"
                :key="category.id"
                :to="`/category/${category.id}`"
                class="category-item"
              >
                <span class="category-name">{{ category.name }}</span>
                <span class="category-count">{{ category.count }}</span>
              </NuxtLink>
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
import { mockArticles, mockCategories, mockUser } from '~/data/mock'
import { Globe, Github, Twitter, Mail } from 'lucide-vue-next'

const user = mockUser
const categories = mockCategories
const recentArticles = mockArticles.slice(0, 5)
</script>

<style scoped>
.about-layout {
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
.about-main {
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

.about-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.about-header {
  display: flex;
  gap: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
}

.about-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-info {
  flex: 1;
}

.about-name {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.75rem;
}

.about-bio {
  font-size: 1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0 0 1.5rem;
}

.about-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.about-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: white;
  color: #374151;
  text-decoration: none;
  font-size: 0.875rem;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
}

.about-link:hover {
  background-color: #059669;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.about-content {
  padding: 2rem;
}

.section-title {
  font-size: 1.375rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e5e7eb;
}

.section-title:first-child {
  margin-top: 0;
}

.section-text {
  font-size: 0.9375rem;
  color: #4b5563;
  line-height: 1.8;
  margin: 0 0 1.5rem;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.tech-item {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #ecfdf5;
  color: #059669;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.375rem;
  border: 1px solid #a7f3d0;
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem;
}

.contact-item {
  padding: 0.5rem 0;
  font-size: 0.9375rem;
  color: #4b5563;
  border-bottom: 1px solid #f3f4f6;
}

.contact-item:last-child {
  border-bottom: none;
}

.friend-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.friend-link {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #f3f4f6;
  color: #374151;
  text-decoration: none;
  font-size: 0.875rem;
  border-radius: 0.375rem;
  transition: all 0.2s;
}

.friend-link:hover {
  background-color: #059669;
  color: white;
}

/* 右侧侧边栏 */
.sidebar-area {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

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

.category-item:hover .category-count {
  background-color: #a7f3d0;
  color: #059669;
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

  .about-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .about-links {
    justify-content: center;
  }

  .about-name {
    font-size: 1.75rem;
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

  .about-header {
    padding: 1.5rem;
  }

  .about-avatar {
    width: 100px;
    height: 100px;
  }

  .about-name {
    font-size: 1.5rem;
  }

  .about-content {
    padding: 1.5rem;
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

  .about-header {
    padding: 1rem;
  }

  .about-avatar {
    width: 80px;
    height: 80px;
  }

  .about-name {
    font-size: 1.25rem;
  }

  .about-content {
    padding: 1rem;
  }

  .section-title {
    font-size: 1.125rem;
  }
}
</style>
