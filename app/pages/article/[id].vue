<template>
  <div class="article-layout">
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
          <NuxtLink to="/about" class="nav-link">关于我</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- 主体内容区域 -->
    <main class="article-main">
      <div class="main-container">
        <!-- 左侧：文章内容 -->
        <div class="content-area">
          <BlogArticle :article-id="articleId" />
        </div>

        <!-- 右侧：侧边栏（PC和平板显示，移动端隐藏） -->
        <aside class="sidebar-area">
          <BlogSidebar :article-id="articleId" />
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

    <!-- 回到顶部按钮 -->
    <BackToTop />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const articleId = computed(() => route.params.id as string || '1')
</script>

<style scoped>
.article-layout {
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

/* 主体内容 */
.article-main {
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

/* 右侧侧边栏 */
.sidebar-area {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-self: start;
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
}
</style>
