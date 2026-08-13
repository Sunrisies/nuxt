<template>
  <aside class="py-2 px-6 bg-white dark:bg-gray-900 w-[20rem] rounded-lg shadow-md ring-1 ring-gray-200 dark:ring-gray-800 fixed">
    <!-- 文章目录 -->
    <div class="border-b border-gray-200 dark:border-gray-800 pb-6">
      <p class="text-sm font-semibold text-gray-800 dark:text-white mb-3">目录</p>
      <nav v-if="tocLinks.length" class="relative">
        <!-- 左侧边框线 -->
        <div class="absolute start-0 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700"></div>
        <!-- 激活指示器 -->
        <div class="absolute start-0 top-0 w-0.5 bg-emerald-500 dark:bg-emerald-400 rounded-full transition-all duration-200 ease-out"
          :style="indicatorStyle"></div>
        
        <ul class="ps-4 min-w-0">
          <template v-for="link in tocLinks" :key="link.id">
            <li class="min-w-0">
              <a :href="`#${link.id}`" @click.prevent="scrollTo(link.id)"
                class="block py-1.5 text-sm transition-colors cursor-pointer"
                :class="activeId === link.id ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'">
                {{ link.text }}
              </a>
            </li>
            <li v-for="child in link.children" :key="child.id" class="min-w-0">
              <a :href="`#${child.id}`" @click.prevent="scrollTo(child.id)"
                class="block py-1.5 pl-4 text-sm transition-colors cursor-pointer"
                :class="activeId === child.id ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400'">
                {{ child.text }}
              </a>
            </li>
          </template>
        </ul>
      </nav>
      <p v-else class="text-sm text-gray-400 dark:text-gray-500">暂无目录</p>
    </div>

    <!-- 热门文章 -->
    <div class="mt-2">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2 pb-2 border-b-2 border-gray-200 dark:border-gray-700">热门文章</h3>
      <ul class="list-none p-0 m-0">
        <li v-for="article in popularArticles" :key="article.id"
          class="mb-3 pb-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
          <NuxtLink :to="`/article/${article.id}`" class="block no-underline">
            <span
              class="block text-sm text-gray-800 dark:text-gray-300 leading-snug transition-colors duration-200 hover:text-emerald-600 dark:hover:text-emerald-400">
              {{ article.title }}
            </span>
            <span class="block text-xs text-gray-400 dark:text-gray-500 mt-1">{{ article.viewCount }} 次阅读</span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- 文章分类 -->
    <div>
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700">文章分类</h3>
      <div class="flex flex-wrap gap-2">
        <span v-for="category in categories" :key="category.id"
          class="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full transition-all duration-200 cursor-pointer hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white">
          {{ category.name }} ({{ category.count }})
        </span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { parseMarkdown } from 'comark'
import { mockCategories, getPopularArticles } from '~/data/mock'

interface TocLink {
  id: string
  text: string
  children?: TocLink[]
}

interface Props {
  articleId?: string
  content?: string
}

const props = withDefaults(defineProps<Props>(), {
  articleId: '1',
  content: '',
})

// 使用 comark 解析内容获取 TOC
const tocLinks = ref<TocLink[]>([])
const activeId = ref('')

const linkHeight = 32 // 每个链接的高度 (py-1.5 = 6px*2 + 20px text)

// 扁平化链接列表
const flatLinks = computed(() => {
  const result: { id: string; level: number }[] = []
  tocLinks.value.forEach(link => {
    result.push({ id: link.id, level: 0 })
    link.children?.forEach(child => {
      result.push({ id: child.id, level: 1 })
    })
  })
  return result
})

// 计算指示器位置
const indicatorStyle = computed(() => {
  const index = flatLinks.value.findIndex(l => l.id === activeId.value)
  if (index < 0) return { display: 'none' }
  
  return {
    height: `${linkHeight}px`,
    transform: `translateY(${index * linkHeight}px)`,
  }
})

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) {
    const headerHeight = 80 // 5rem
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight
    window.scrollTo({ top, behavior: 'smooth' })
    activeId.value = id
  }
}

// 监听滚动，更新高亮
function updateActiveHeading() {
  const headerHeight = 100
  
  for (let i = flatLinks.value.length - 1; i >= 0; i--) {
    const el = document.getElementById(flatLinks.value[i].id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= headerHeight) {
        activeId.value = flatLinks.value[i].id
        return
      }
    }
  }
  
  if (flatLinks.value.length) {
    activeId.value = flatLinks.value[0].id
  }
}

async function parseToc() {
  if (!props.content) {
    tocLinks.value = []
    return
  }
  
  try {
    const result = await parseMarkdown(props.content)
    const nodes = result.nodes || []
    
    // 从 nodes 中提取标题信息
    const toc: TocLink[] = []
    let currentH2: TocLink | null = null
    
    for (const node of nodes) {
      if (!Array.isArray(node)) continue
      
      const [tag, props] = node
      if (!tag || !props?.id) continue
      
      if (tag === 'h2') {
        currentH2 = {
          id: props.id,
          text: node[2] as string || '',
          children: [],
        }
        toc.push(currentH2)
      } else if (tag === 'h3' && currentH2) {
        currentH2.children?.push({
          id: props.id,
          text: node[2] as string || '',
        })
      }
    }
    
    tocLinks.value = toc
    
    // 初始化高亮
    if (toc.length) {
      activeId.value = toc[0].id
    }
  } catch (error) {
    console.error('解析目录失败:', error)
  }
}

watch(() => props.content, parseToc, { immediate: true })

onMounted(() => {
  if (props.content) {
    parseToc()
  }
  window.addEventListener('scroll', updateActiveHeading, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveHeading)
})

const popularArticles = getPopularArticles(3)
const categories = mockCategories
</script>