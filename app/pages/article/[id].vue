<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- 头部导航 -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-4 md:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
        <div class="flex flex-col items-center md:items-start text-center md:text-left">
          <h1 class="text-xl lg:text-2xl font-bold text-gray-900">
            <NuxtLink to="/" class="no-underline text-inherit hover:text-emerald-600 transition-colors duration-200">
              小明的博客
            </NuxtLink>
          </h1>
          <p class="text-sm text-gray-500 mt-1">热爱生活，热爱技术，喜欢分享</p>
        </div>
        <nav class="flex flex-wrap justify-center gap-4 md:gap-6">
          <NuxtLink
            to="/"
            class="no-underline text-gray-500 text-sm md:text-base font-medium py-2 border-b-2 border-transparent hover:text-emerald-600 hover:border-emerald-600 transition-all duration-200 max-[480px]:text-xs"
          >
            首页
          </NuxtLink>
          <NuxtLink
            to="/category/tech"
            class="no-underline text-gray-500 text-sm md:text-base font-medium py-2 border-b-2 border-transparent hover:text-emerald-600 hover:border-emerald-600 transition-all duration-200 max-[480px]:text-xs"
          >
            技术分享
          </NuxtLink>
          <NuxtLink
            to="/category/life"
            class="no-underline text-gray-500 text-sm md:text-base font-medium py-2 border-b-2 border-transparent hover:text-emerald-600 hover:border-emerald-600 transition-all duration-200 max-[480px]:text-xs"
          >
            生活随笔
          </NuxtLink>
          <NuxtLink
            to="/category/travel"
            class="no-underline text-gray-500 text-sm md:text-base font-medium py-2 border-b-2 border-transparent hover:text-emerald-600 hover:border-emerald-600 transition-all duration-200 max-[480px]:text-xs"
          >
            旅行游记
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="no-underline text-gray-500 text-sm md:text-base font-medium py-2 border-b-2 border-transparent hover:text-emerald-600 hover:border-emerald-600 transition-all duration-200 max-[480px]:text-xs"
          >
            关于我
          </NuxtLink>
        </nav>
      </div>
    </header>

    <!-- 主体内容区域 -->
    <main class="flex-1 py-8">
      <div class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-6 lg:gap-8">
        <!-- 左侧：文章内容 -->
        <div class="min-w-0">
          <BlogArticle :article-id="articleId" />
        </div>

        <!-- 右侧：侧边栏（移动端隐藏） -->
        <aside class="hidden md:flex flex-col gap-6 self-start">
          <BlogSidebar :article-id="articleId" />
        </aside>
      </div>
    </main>

    <!-- 底部 -->
    <footer class="bg-white border-t border-gray-200 py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 text-center md:text-left">
        <p class="text-sm text-gray-500">© 2024 小明的博客. All rights reserved.</p>
        <div class="flex gap-6">
          <a href="#" class="text-sm text-gray-500 no-underline hover:text-emerald-600 transition-colors duration-200">隐私政策</a>
          <a href="#" class="text-sm text-gray-500 no-underline hover:text-emerald-600 transition-colors duration-200">使用条款</a>
          <a href="#" class="text-sm text-gray-500 no-underline hover:text-emerald-600 transition-colors duration-200">联系我们</a>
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