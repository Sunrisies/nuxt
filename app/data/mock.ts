// 模拟文章数据
export interface Article {
  id: string
  title: string
  content: string
  excerpt: string
  category: string
  tags: string[]
  author: string
  createdAt: string
  updatedAt: string
  readTime: number
  viewCount: number
  commentCount: number
  likeCount: number
  coverImage?: string
}

// 模拟分类数据
export interface Category {
  id: string
  name: string
  count: number
}

// 模拟标签数据
export interface Tag {
  id: string
  name: string
  count: number
}

// 模拟目录数据
export interface TableOfContent {
  id: string
  title: string
  level: number
  children?: TableOfContent[]
}

// 模拟用户信息
export interface UserProfile {
  name: string
  avatar: string
  bio: string
  website?: string
  socialLinks: {
    github?: string
    twitter?: string
    email?: string
  }
}

// 文章分类
export const mockCategories: Category[] = [
  { id: 'tech', name: '技术分享', count: 12 },
  { id: 'life', name: '生活随笔', count: 8 },
  { id: 'travel', name: '旅行游记', count: 5 },
  { id: 'reading', name: '读书笔记', count: 6 },
  { id: 'creative', name: '创意设计', count: 4 },
]

// 文章标签
export const mockTags: Tag[] = [
  { id: 'vue', name: 'Vue.js', count: 6 },
  { id: 'react', name: 'React', count: 4 },
  { id: 'typescript', name: 'TypeScript', count: 5 },
  { id: 'javascript', name: 'JavaScript', count: 8 },
  { id: 'css', name: 'CSS', count: 3 },
  { id: 'nodejs', name: 'Node.js', count: 4 },
  { id: 'travel', name: '旅行', count: 5 },
  { id: 'photography', name: '摄影', count: 3 },
  { id: 'books', name: '读书', count: 6 },
  { id: 'design', name: '设计', count: 4 },
]

// 用户信息
export const mockUser: UserProfile = {
  name: 'Sunrisies',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=blog',
  bio: '热爱生活，热爱技术，喜欢分享。在代码的世界里寻找创意，在文字的海洋中记录成长。',
  website: 'https://sunrise1024.top',
  socialLinks: {
    github: 'https://github.com/Sunrisies',
    twitter: 'https://twitter.com/sunrise',
    email: '3266420686@qq.com',
  },
}

// 模拟文章内容（带标题层级，用于生成目录）
const articleContents: Record<string, string> = {
  '1': `# Vue 3 组合式 API 入门指南

## 什么是组合式 API？

Vue 3 的组合式 API 是一种新的组件编写方式，它允许我们使用函数来组织组件逻辑，而不是依赖选项对象。

## 为什么选择组合式 API？

### 更好的代码组织
组合式 API 允许我们将相关的逻辑代码放在一起，而不是分散到不同的选项中。

### 更好的类型推断
TypeScript 支持更友好，类型推断更加准确。

### 更灵活的代码复用
通过自定义组合函数，我们可以轻松实现逻辑复用。

## 基础用法{#basics}

### ref 和 reactive{#ref-reactive}

\`\`\`typescript
import { ref, reactive } from 'vue'

// ref 用于基本类型
const count = ref(0)

// reactive 用于对象
const state = reactive({
  name: 'Vue 3',
  version: 3
})
\`\`\`

### computed 计算属性{#computed}

\`\`\`typescript
import { computed } from 'vue'

const doubleCount = computed(() => count.value * 2)
\`\`\`

### watch 侦听器{#watch}

\`\`\`typescript
import { watch } from 'vue'

watch(count, (newVal, oldVal) => {
  console.log('count changed:', oldVal, '->', newVal)
})
\`\`\`

## 生命周期钩子{#lifecycle}

组合式 API 中的生命周期钩子以 on 开头：

\`\`\`typescript
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})
\`\`\`

## 自定义组合函数{#composables}

我们可以将相关的逻辑提取到独立的组合函数中：

\`\`\`typescript
// useCounter.ts
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  function increment() {
    count.value++
  }
  
  function decrement() {
    count.value--
  }
  
  return { count, increment, decrement }
}
\`\`\`

## 最佳实践{#best-practices}

1. **保持组合函数小而专注**：每个函数只处理一个相关的功能
2. **使用有意义的命名**：组合函数应该以 use 开头
3. **避免过度抽象**：不要为了抽象而抽象

## 总结{#summary}

Vue 3 的组合式 API 提供了更灵活、更强大的方式来组织组件逻辑。通过合理使用 ref、reactive、computed 和 watch，我们可以构建出更清晰、更易维护的 Vue 应用。

---

希望这篇入门指南对你有所帮助！欢迎在评论区分享你的想法和问题。`,

  '2': `# 东京五日游记：一场视觉与味觉的盛宴

## 出发前的准备

### 行程规划
东京是一座传统与现代完美融合的城市，五天的行程需要合理规划才能体验到最精华的部分。

### 必备物品
- 护照和签证
- 日元现金（建议提前在国内银行兑换）
- 交通卡（Suica 或 Pasmo）
- 便携式 WiFi

## 第一天：浅草寺与晴空塔

### 浅草寺
东京最古老的寺庙，雷门的大灯笼是必拍的标志。

### 晴空塔
从浅草寺步行约 15 分钟即可到达，可以俯瞰整个东京。

## 第二天：涩谷与原宿

### 涩谷十字路口
世界上最繁忙的十字路口，感受东京的脉搏。

### 原宿竹下通
年轻人的时尚圣地，各种特色小店林立。

## 第三天：秋叶原与上野

### 秋叶原
动漫和电子产品的天堂。

### 上野公园
东京最大的公园之一，博物馆和美术馆众多。

## 第四天：新宿与歌舞伎町

### 新宿御苑
城市中的绿洲，适合散步和野餐。

### 歌舞伎町
不夜城，体验东京的夜生活。

## 第五天：台场与购物

### 台场海滨公园
欣赏东京湾的美景，可以看到彩虹大桥。

### 购物推荐
- 银座：高端购物区
- 涩谷 109：年轻时尚

## 美食推荐

### 寿司
推荐去筑地市场或银座的寿司店。

### 拉面
一兰拉面、一风堂都是不错的选择。

### 和牛
体验正宗的日本和牛。

## 实用小贴士

1. **交通**：东京地铁非常发达，建议购买一日券或三日券
2. **语言**：下载翻译 APP，英语在东京普及度一般
3. **礼仪**：注意不要在公共场所大声喧哗
4. **垃圾**：街上几乎没有垃圾桶，随身携带垃圾袋

## 总结

东京是一座值得多次造访的城市，每次都能发现新的惊喜。这次五日游只是冰山一角，期待下次的探索！`,

  '3': `# React vs Vue：2024年该如何选择？

## 前言

前端框架的选择一直是开发者热议的话题。React 和 Vue 作为最流行的两个框架，各有优势。

## 核心概念对比

### 组件化
- **React**：JSX 语法，更灵活
- **Vue**：模板语法，更直观

### 状态管理
- **React**：Context + Hooks 或 Redux
- **Vue**：Composition API 或 Pinia

### 学习曲线
- **React**：相对陡峭，需要理解 JSX 和 Hooks
- **Vue**：相对平缓，模板语法更接近传统 HTML

## 性能对比

### 虚拟 DOM
两者都使用虚拟 DOM，但实现方式不同。

### 编译优化
Vue 3 的编译器做了更多优化，静态内容提升等。

### 运行时性能
两者在大多数场景下性能相当。

## 生态系统对比

### React 生态
- Next.js：全栈框架
- React Native：移动端
- 丰富的第三方库

### Vue 生态
- Nuxt.js：全栈框架
- Vite：构建工具
- Element Plus：UI 组件库

## 适用场景分析

### 选择 React 的场景
- 大型复杂应用
- 需要跨平台（Web + Mobile）
- 团队已有 React 经验

### 选择 Vue 的场景
- 中小型项目
- 快速原型开发
- 初学者入门

## 个人建议

### 新项目
如果是全新项目，两者都可以，根据团队熟悉度选择。

### 学习目的
建议两个都学，理解不同框架的设计思想。

### 职业发展
React 在海外市场需求更大，Vue 在国内更流行。

## 总结

React 和 Vue 都是优秀的框架，没有绝对的好坏。关键是根据项目需求、团队情况和个人偏好做出选择。

---

你更喜欢哪个框架？欢迎分享你的看法！`,

  '4': `# 如何高效阅读技术书籍

## 前言

技术书籍是提升技能的重要途径，但很多人读完就忘。本文分享一些高效阅读的方法。

## 阅读前的准备

### 明确目标
在开始阅读前，明确你想从这本书中获得什么。

### 了解目录
先浏览目录，了解书籍的整体结构。

## 阅读中的技巧

### 主动阅读
不要被动地接受信息，要主动思考和提问。

### 做笔记
记录重要概念、代码示例和个人理解。

### 实践代码
技术书籍一定要动手实践，光看不练是学不会的。

## 阅读后的巩固

### 总结输出
写博客或笔记，用自己的话复述学到的知识。

### 项目实践
在实际项目中应用所学知识。

### 教授他人
教是最好的学，尝试向他人解释你学到的内容。

## 推荐书单

### JavaScript
- 《JavaScript 高级程序设计》
- 《你不知道的 JavaScript》

### Vue
- 《Vue.js 设计与实现》

### React
- 《React 设计原理》

### 计算机基础
- 《计算机科学导论》
- 《算法导论》

## 我的阅读习惯

1. 每天固定时间阅读 30 分钟
2. 使用番茄工作法提高专注度
3. 定期回顾笔记和总结

## 总结

高效阅读的关键是主动思考和实践输出。希望这些方法能帮助你更好地吸收技术知识。

---

你有什么好的阅读方法？欢迎在评论区分享！`,

  '5': `# CSS Grid 布局完全指南

## 什么是 CSS Grid？

CSS Grid 是一个二维布局系统，可以同时处理行和列。

## 基础概念

### 容器和项目
- **容器**：设置 display: grid 的元素
- **项目**：容器的直接子元素

### 行和列
使用 grid-template-columns 和 grid-template-rows 定义。

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 20px;
}
\`\`\`

## 常用属性

### 对齐方式
- justify-content：水平对齐
- align-content：垂直对齐
- place-content：简写

### 项目对齐
- justify-self
- align-self
- place-self

## 实战案例

### 圣杯布局
\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav main aside"
    "footer footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 200px 1fr 200px;
  min-height: 100vh;
}
\`\`\`

### 响应式网格
\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
\`\`\`

## Grid vs Flexbox

### Grid
- 二维布局
- 适合整体页面布局

### Flexbox
- 一维布局
- 适合组件内部布局

## 浏览器支持

现代浏览器都支持 CSS Grid，可以放心使用。

## 总结

CSS Grid 是现代 CSS 布局的强大工具，掌握它可以轻松实现各种复杂布局。

---

你在项目中使用 CSS Grid 吗？欢迎分享你的经验！`,

  '6': `# 数据分析与可视化入门

## 常用图表类型对比

在数据分析中，选择合适的图表类型非常重要。以下是常见图表的对比：

| 图表类型 | 适用场景 | 优点 | 缺点 |
|---------|---------|------|------|
| 柱状图 | 分类数据对比 | 直观清晰 | 分类过多时拥挤 |
| 折线图 | 趋势变化展示 | 趋势明显 | 不适合分类数据 |
| 饼图 | 占比关系展示 | 比例直观 | 类别过多时混乱 |
| 散点图 | 相关性分析 | 发现规律 | 需要大量数据 |
| 热力图 | 密度分布展示 | 信息量大 | 解读门槛较高 |

## 数据处理公式

### 平均值

数据的平均值（算术平均数）计算公式：

$$\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i$$

其中 $n$ 为数据总数，$x_i$ 为第 $i$ 个数据点。

### 标准差

标准差用于衡量数据的离散程度：

$$\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}$$

标准差越大，说明数据越分散；标准差越小，说明数据越集中。

### 线性回归

简单线性回归的目标是找到最佳拟合直线 $y = mx + b$：

$$m = \\frac{n \\sum xy - \\sum x \\sum y}{n \\sum x^2 - (\\sum x)^2}$$

$$b = \\frac{\\sum y - m \\sum x}{n}$$

## 实际案例分析

假设我们有一组销售数据：

| 月份 | 销售额（万元） | 同比增长 |
|-----|--------------|---------|
| 1月 | 120 | +15% |
| 2月 | 98 | -8% |
| 3月 | 145 | +22% |
| 4月 | 167 | +18% |
| 5月 | 189 | +25% |
| 6月 | 201 | +12% |

通过计算可得：
- 平均月销售额：$\\bar{x} = \\frac{120 + 98 + 145 + 167 + 189 + 201}{6} = 153.33$ 万元
- 标准差：$\\sigma \\approx 38.56$ 万元

## 总结

数据分析需要结合具体业务场景选择合适的分析方法和可视化方式。掌握基本的统计公式和图表类型，是进行数据分析的基础。

---

你有什么数据分析的经验？欢迎分享！`,
}

// 文章数据
export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Vue 3 组合式 API 入门指南',
    content: articleContents['1']!,
    excerpt: 'Vue 3 的组合式 API 是一种新的组件编写方式，它允许我们使用函数来组织组件逻辑...',
    category: 'tech',
    tags: ['vue', 'typescript', 'javascript'],
    author: '小明',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    readTime: 8,
    viewCount: 1250,
    commentCount: 23,
    likeCount: 89,
  },
  {
    id: '2',
    title: '东京五日游记：一场视觉与味觉的盛宴',
    content: articleContents['2']!,
    excerpt: '东京是一座传统与现代完美融合的城市，五天的行程需要合理规划才能体验到最精华的部分...',
    category: 'travel',
    tags: ['travel', 'photography'],
    author: '小明',
    createdAt: '2024-02-20',
    updatedAt: '2024-02-25',
    readTime: 12,
    viewCount: 890,
    commentCount: 45,
    likeCount: 156,
  },
  {
    id: '3',
    title: 'React vs Vue：2024年该如何选择？',
    content: articleContents['3']!,
    excerpt: '前端框架的选择一直是开发者热议的话题。React 和 Vue 作为最流行的两个框架，各有优势...',
    category: 'tech',
    tags: ['react', 'vue', 'javascript'],
    author: '小明',
    createdAt: '2024-03-10',
    updatedAt: '2024-03-15',
    readTime: 10,
    viewCount: 2100,
    commentCount: 67,
    likeCount: 234,
  },
  {
    id: '4',
    title: '如何高效阅读技术书籍',
    content: articleContents['4']!,
    excerpt: '技术书籍是提升技能的重要途径，但很多人读完就忘。本文分享一些高效阅读的方法...',
    category: 'reading',
    tags: ['books', 'reading'],
    author: '小明',
    createdAt: '2024-04-05',
    updatedAt: '2024-04-10',
    readTime: 6,
    viewCount: 650,
    commentCount: 34,
    likeCount: 78,
  },
  {
    id: '5',
    title: 'CSS Grid 布局完全指南',
    content: articleContents['5']!,
    excerpt: 'CSS Grid 是一个二维布局系统，可以同时处理行和列，让页面布局变得更加灵活...',
    category: 'tech',
    tags: ['css', 'javascript'],
    author: '小明',
    createdAt: '2024-05-12',
    updatedAt: '2024-05-18',
    readTime: 9,
    viewCount: 1800,
    commentCount: 42,
    likeCount: 167,
  },
  {
    id: '6',
    title: '数据分析与可视化入门',
    content: articleContents['6']!,
    excerpt: '数据分析需要结合具体业务场景选择合适的分析方法和可视化方式...',
    category: 'tech',
    tags: ['data', 'analysis', 'math'],
    author: '小明',
    createdAt: '2024-06-15',
    updatedAt: '2024-06-20',
    readTime: 11,
    viewCount: 920,
    commentCount: 28,
    likeCount: 105,
  },
]

// 生成 slug ID（与 comark 渲染的标题 ID 保持一致）
function slugify(text: string): string {
  let slug = text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '') // 移除非单词字符（中文也会被移除）
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
  if (/^\d/.test(slug)) {
    slug = '_' + slug
  }
  return slug
}

// 生成唯一 slug（模拟 comark 的层级 id 生成）
function uniqueSlug(
  slug: string,
  level: number,
  headingStack: { level: number, id: string }[],
  slugCounts: Map<string, number>
): string {
  // 弹出同级或更深级的标题
  while (headingStack.length > 0 && headingStack[headingStack.length - 1]!.level >= level) {
    headingStack.pop()
  }
  // 使用父级 id 作为前缀（h1 不为子标题添加前缀）
  if (headingStack.length > 0) {
    const parent = headingStack[headingStack.length - 1]!
    if (parent.level >= 2) {
      slug = parent.id + '-' + slug
    }
  }
  // 如果 slug 为空，生成一个默认值
  if (!slug) {
    const count = slugCounts.get('__empty_' + level) ?? 0
    slugCounts.set('__empty_' + level, count + 1)
    slug = 'heading-' + level + '-' + count
  }
  // 推入栈中
  headingStack.push({ level, id: slug })
  // 处理重复 slug
  const count = slugCounts.get(slug) ?? 0
  slugCounts.set(slug, count + 1)
  return count === 0 ? slug : `${slug}-${count}`
}

// 生成文章目录（模拟 comark 的层级 id 生成）
export function generateTableOfContents(articleId: string): TableOfContent[] {
  const article = mockArticles.find(a => a.id === articleId)
  if (!article) return []

  const lines = article.content.split('\n')
  const toc: TableOfContent[] = []
  const slugCounts = new Map<string, number>()
  const headingStack: { level: number, id: string }[] = []
  let currentH2: TableOfContent | null = null

  lines.forEach((line) => {
    const h1Match = line.match(/^# (.+?)(?:\{#([^}]+)\})?\s*$/)
    const h2Match = line.match(/^## (.+?)(?:\{#([^}]+)\})?\s*$/)
    const h3Match = line.match(/^### (.+?)(?:\{#([^}]+)\})?\s*$/)

    if (h1Match) {
      const text = h1Match[1]!
      const customId = h1Match[2]
      // h1 不加入目录，但会进入 headingStack
      if (customId) {
        headingStack.push({ level: 1, id: customId })
        slugCounts.set(customId, 1)
      } else {
        uniqueSlug(slugify(text), 1, headingStack, slugCounts)
      }
    } else if (h2Match) {
      const text = h2Match[1]!
      const customId = h2Match[2]
      let id: string
      if (customId) {
        id = customId
        // 弹出同级或更深级的标题
        while (headingStack.length > 0 && headingStack[headingStack.length - 1]!.level >= 2) {
          headingStack.pop()
        }
        headingStack.push({ level: 2, id })
        slugCounts.set(id, 1)
      } else {
        id = uniqueSlug(slugify(text), 2, headingStack, slugCounts)
      }
      const item: TableOfContent = {
        id,
        title: text,
        level: 2,
        children: [],
      }
      toc.push(item)
      currentH2 = item
    } else if (h3Match && currentH2) {
      const text = h3Match[1]!
      const customId = h3Match[2]
      let id: string
      if (customId) {
        id = customId
        // 弹出同级或更深级的标题
        while (headingStack.length > 0 && headingStack[headingStack.length - 1]!.level >= 3) {
          headingStack.pop()
        }
        headingStack.push({ level: 3, id })
        slugCounts.set(id, 1)
      } else {
        id = uniqueSlug(slugify(text), 3, headingStack, slugCounts)
      }
      currentH2.children?.push({
        id,
        title: text,
        level: 3,
      })
    }
  })

  return toc
}

// 获取相关文章（同分类或同标签）
export function getRelatedArticles(articleId: string, limit = 3): Article[] {
  const article = mockArticles.find(a => a.id === articleId)
  if (!article) return []

  return mockArticles
    .filter(a => a.id !== articleId && (a.category === article.category || a.tags.some(t => article.tags.includes(t))))
    .slice(0, limit)
}

// 获取热门文章
export function getPopularArticles(limit = 5): Article[] {
  return [...mockArticles]
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, limit)
}

// 获取最新文章
export function getRecentArticles(limit = 5): Article[] {
  return [...mockArticles]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}
