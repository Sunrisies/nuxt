<template>
  <aside class="py-2 px-6 bg-white w-[20rem] rounded-lg shadow-md ring-1 ring-gray-200 fixed">
    <!-- 文章目录 -->
    <div class="border-b border-gray-200 pb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">文章目录</h3>
      <nav ref="tocNavRef" class="max-h-[14rem] overflow-y-auto scroll-smooth">
        <ul class="list-none p-0 m-0">
          <li v-for="item in tableOfContents" :key="item.id" class="mb-1">
            <a :ref="el => setTocLinkRef(item.id, el)" :href="`#${item.id}`"
              class="block px-2 py-1.5 text-gray-500 no-underline text-sm rounded transition-all duration-200 hover:text-emerald-600 hover:bg-emerald-50"
              :class="{
                'text-xs text-gray-400': item.level === 3,
                '!text-emerald-600 !bg-emerald-50 font-medium': activeId === item.id
              }" @click.prevent="scrollToSection(item.id)">
              {{ item.title }}
            </a>
            <ul v-if="item.children?.length" class="list-none pl-4 mt-1 mb-2">
              <li v-for="child in item.children" :key="child.id" class="mb-1">
                <a :ref="el => setTocLinkRef(child.id, el)" :href="`#${child.id}`"
                  class="block px-2 py-1.5 text-gray-400 no-underline text-xs rounded transition-all duration-200 hover:text-emerald-600"
                  :class="{
                    '!text-emerald-600 !bg-emerald-50 font-medium': activeId === child.id
                  }" @click.prevent="scrollToSection(child.id)">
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

// 当前激活的标题 id
const activeId = ref<string>('')
// 目录导航容器引用
const tocNavRef = ref<HTMLElement | null>(null)
// 目录链接引用
const tocLinkRefs = new Map<string, Element>()

function setTocLinkRef(id: string, el: any) {
  if (el) {
    tocLinkRefs.set(id, el)
  } else {
    tocLinkRefs.delete(id)
  }
}

// 滚动目录到激活的项
function scrollTocToActive(id: string) {
  const linkEl = tocLinkRefs.get(id)
  const navEl = tocNavRef.value
  if (linkEl && navEl) {
    const navRect = navEl.getBoundingClientRect()
    const linkRect = linkEl.getBoundingClientRect()
    const scrollTop = navEl.scrollTop
    const targetTop = linkRect.top - navRect.top + scrollTop - navRect.height / 2 + linkRect.height / 2
    navEl.scrollTo({ top: targetTop, behavior: 'smooth' })
  }
}

function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    activeId.value = id
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// 设置 Intersection Observer
let observer: IntersectionObserver | null = null

function setupObserver() {
  // 清理旧的 observer
  if (observer) {
    observer.disconnect()
  }

  // 收集所有标题 id
  const headingIds: string[] = []
  tableOfContents.value.forEach(item => {
    headingIds.push(item.id)
    item.children?.forEach(child => headingIds.push(child.id))
  })

  if (headingIds.length === 0) return

  // 创建 observer
  observer = new IntersectionObserver(
    (entries) => {
      // 找到第一个进入视口的标题
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id
          scrollTocToActive(entry.target.id)
          break
        }
      }
    },
    {
      // 触发区域：顶部偏移 100px，底部偏移 60%
      rootMargin: '-100px 0px -60% 0px',
      threshold: 0,
    }
  )

  // 观察所有标题元素
  nextTick(() => {
    headingIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) {
        observer!.observe(el)
      }
    })
  })
}

// 监听路由变化
const route = useRoute()
watch(() => route.params.id, () => {
  nextTick(() => {
    setupObserver()
  })
})

onMounted(() => {
  setupObserver()
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>