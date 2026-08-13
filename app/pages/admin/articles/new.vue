<template>
  <div class="h-screen flex flex-col bg-gray-50">
    <!-- 顶部导航栏 -->
    <header class="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-shrink-0">
      <div class="flex items-center gap-4">
        <NuxtLink to="/admin" class="text-gray-500 hover:text-gray-700 transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </NuxtLink>
        <input v-model="form.title" type="text" placeholder="输入文章标题..."
          class="text-xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none bg-transparent w-64 md:w-96" />
      </div>
      <div class="flex items-center gap-3">
        <button @click="showPublishPanel = true" :disabled="!form.title.trim() || !form.content.trim()"
          class="px-5 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          发布
        </button>
      </div>
    </header>

    <!-- 主编辑区 -->
    <div class="flex-1 flex overflow-hidden">
      <!-- 编辑器工具栏 + 内容 -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- 工具栏 -->
        <div class="flex items-center gap-1 px-4 py-2 bg-white border-b border-gray-100 flex-shrink-0">
          <button v-for="tool in toolbarTools" :key="tool.type" type="button" @click="insertMarkdown(tool.type)"
            class="p-2 rounded hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900"
            :title="tool.label">
            <component :is="tool.icon" class="w-4 h-4" />
          </button>
          <div class="w-px h-5 bg-gray-200 mx-1"></div>
          <button type="button" @click="triggerImageInsert"
            class="p-2 rounded hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900" title="插入图片">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>

        <!-- 编辑器 + 预览 -->
        <div class="flex-1 flex overflow-hidden">
          <!-- Markdown 输入 -->
          <div class="flex-1 flex flex-col border-r border-gray-200">
            <textarea ref="contentTextarea" v-model="form.content"
              class="flex-1 w-full px-6 py-4 font-mono text-sm leading-relaxed resize-none outline-none bg-white"
              placeholder="开始写作...&#10;&#10;支持 Markdown 语法：&#10;# 标题&#10;**加粗** *斜体*&#10;- 列表&#10;> 引用&#10;```代码块```&#10;![图片](url)"
              @keydown.tab.prevent="insertTab"></textarea>
            <div
              class="flex items-center justify-between px-4 py-1.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
              <span>{{ form.content.length }} 字符</span>
              <span>{{ wordCount }} 词</span>
            </div>
          </div>

          <!-- 实时预览 -->
          <div class="flex-1 flex flex-col bg-white overflow-hidden">
            <div class="px-4 py-2 border-b border-gray-100 text-xs text-gray-400 font-medium bg-gray-50">
              预览
            </div>
            <div class="flex-1 px-6 py-4 overflow-auto prose prose-sm max-w-none">
              <Markdown v-if="form.content" :value="form.content" />
              <p v-else class="text-gray-300 italic">输入内容后实时预览...</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 隐藏的图片上传 input -->
    <input type="file" ref="contentImageInput" @change="handleContentImageUpload" accept=".jpg,.jpeg,.png,.webp"
      class="hidden" />

    <!-- 发布面板 - 居中弹窗 -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showPublishPanel" class="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 flex items-center justify-center p-4"
          @click.self="showPublishPanel = false">
          <Transition name="scale">
            <div v-if="showPublishPanel"
              class="bg-white rounded-xl shadow-2xl w-full max-w-lg flex flex-col">
              <!-- 面板头部 -->
              <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 class="text-lg font-semibold text-gray-900">发布文章</h2>
                <button @click="showPublishPanel = false" class="p-1 rounded hover:bg-gray-100">
                  <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <!-- 面板内容 -->
              <div class="px-6 py-6 space-y-5">
                <!-- 文章标题 -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    文章标题 <span class="text-red-500">*</span>
                  </label>
                  <input v-model="form.title" type="text" maxlength="100"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                    :class="{ 'border-red-500': errors.title }" placeholder="请输入文章标题" />
                  <div class="flex justify-between mt-1">
                    <p v-if="errors.title" class="text-sm text-red-500">{{ errors.title }}</p>
                    <span class="text-sm text-gray-400 ml-auto">{{ form.title.length }}/100</span>
                  </div>
                </div>

                <!-- 分类 -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    文章分类 <span class="text-red-500">*</span>
                  </label>
                  <select v-model="form.category"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                    :class="{ 'border-red-500': errors.category }">
                    <option value="">请选择分类</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                      {{ cat.name }}
                    </option>
                  </select>
                  <p v-if="errors.category" class="mt-1 text-sm text-red-500">{{ errors.category }}</p>
                </div>

                <!-- 标签 -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    文章标签 <span class="text-red-500">*</span>
                  </label>
                  <div class="flex flex-wrap gap-2">
                    <span v-for="tag in tags" :key="tag.id" @click="toggleTag(tag.id)"
                      class="inline-flex items-center px-3 py-1 rounded-full text-sm cursor-pointer transition-colors"
                      :class="form.tags.includes(tag.id)
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'">
                      {{ tag.name }}
                    </span>
                  </div>
                  <p v-if="errors.tags" class="mt-1 text-sm text-red-500">{{ errors.tags }}</p>
                </div>

                <!-- 封面图上传 -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">封面图</label>
                  <div
                    class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-emerald-500 transition-colors"
                    :class="{ 'border-red-500': errors.coverImage }" @dragover.prevent @drop.prevent="handleDrop">
                    <div v-if="!coverPreview" class="space-y-2">
                      <svg class="mx-auto h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      <p class="text-sm text-gray-500">拖拽或点击上传</p>
                      <p class="text-xs text-gray-400">JPG、PNG、WEBP，≤5MB</p>
                    </div>
                    <div v-else class="relative">
                      <img :src="coverPreview" alt="封面预览" class="max-h-32 mx-auto rounded-lg" />
                      <button type="button" @click="removeCover"
                        class="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <input type="file" ref="fileInput" @change="handleFileSelect" accept=".jpg,.jpeg,.png,.webp"
                      class="hidden" />
                    <button v-if="!coverPreview" type="button" @click="$refs.fileInput.click()"
                      class="mt-3 inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                      选择文件
                    </button>
                  </div>
                  <p v-if="errors.coverImage" class="mt-1 text-sm text-red-500">{{ errors.coverImage }}</p>
                </div>

                <!-- 摘要 -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">文章摘要</label>
                  <textarea v-model="form.excerpt" rows="3"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors text-sm"
                    placeholder="可选，用于列表展示"></textarea>
                </div>
              </div>

              <!-- 面板底部 -->
              <div class="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div class="text-sm text-gray-500">
                  内容: {{ form.content.length }} 字符
                </div>
                <div class="flex items-center gap-3">
                  <button @click="showPublishPanel = false"
                    class="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    取消
                  </button>
                  <button @click="handleSubmit" :disabled="isSubmitting"
                    class="px-6 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    <span v-if="isSubmitting" class="flex items-center gap-2">
                      <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                        </path>
                      </svg>
                      提交中...
                    </span>
                    <span v-else>确认发布</span>
                  </button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>

    <!-- 全局加载遮罩 -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="isSubmitting" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div class="bg-white rounded-xl p-8 flex flex-col items-center gap-4 shadow-2xl">
            <svg class="animate-spin h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
            <span class="text-gray-700 font-medium">正在发布文章...</span>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { Markdown } from '@comark/vue'
import { mockCategories, mockTags } from '~/data/mock'
import { h } from 'vue'

definePageMeta({
  layout: 'admin',
})

// 表单数据
const form = reactive({
  title: '',
  category: '',
  tags: [] as string[],
  content: '',
  excerpt: '',
  coverImage: null as File | null,
})

// 表单错误
const errors = reactive({
  title: '',
  category: '',
  tags: '',
  content: '',
  coverImage: '',
})

// 状态
const isSubmitting = ref(false)
const showPublishPanel = ref(false)
const coverPreview = ref('')
const fileInput = ref<HTMLInputElement | null>(null)
const contentTextarea = ref<HTMLTextAreaElement | null>(null)
const contentImageInput = ref<HTMLInputElement | null>(null)

// 分类和标签数据
const categories = mockCategories
const tags = mockTags

// 字数统计
const wordCount = computed(() => {
  const text = form.content.trim()
  if (!text) return 0
  // 中文按字符计数，英文按单词计数
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const englishWords = text.replace(/[\u4e00-\u9fa5]/g, ' ').split(/\s+/).filter(Boolean).length
  return chineseChars + englishWords
})

// 工具栏按钮配置
const toolbarTools = [
  {
    type: 'bold',
    label: '加粗',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M6 4h8a4 4 0 014 4 4 4 0 01-4 4H6z' }),
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M6 12h9a4 4 0 014 4 4 4 0 01-4 4H6z' }),
    ]),
  },
  {
    type: 'italic',
    label: '斜体',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M10 4h4m-2 0l-4 16m-2 0h4m2-16l4 16' }),
    ]),
  },
  {
    type: 'heading',
    label: '标题',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4 6h16M4 12h16M4 18h7' }),
    ]),
  },
  {
    type: 'link',
    label: '链接',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' }),
    ]),
  },
  {
    type: 'code',
    label: '代码',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' }),
    ]),
  },
  {
    type: 'list',
    label: '列表',
    icon: h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4 6h16M4 10h16M4 14h16M4 18h16' }),
    ]),
  },
]

// 切换标签选择
function toggleTag(tagId: string) {
  const index = form.tags.indexOf(tagId)
  if (index === -1) {
    form.tags.push(tagId)
  } else {
    form.tags.splice(index, 1)
  }
  errors.tags = ''
}

// 处理文件选择
function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    validateAndSetCover(file)
  }
}

// 处理拖拽上传
function handleDrop(event: DragEvent) {
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    validateAndSetCover(file)
  }
}

// 验证并设置封面图
function validateAndSetCover(file: File) {
  errors.coverImage = ''
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    errors.coverImage = '仅支持 JPG、PNG、WEBP 格式'
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    errors.coverImage = '图片大小不能超过 5MB'
    return
  }
  form.coverImage = file
  coverPreview.value = URL.createObjectURL(file)
}

// 移除封面图
function removeCover() {
  form.coverImage = null
  coverPreview.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// 插入 Markdown 格式
function insertMarkdown(type: string) {
  const textarea = contentTextarea.value
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const selectedText = form.content.substring(start, end)

  let insertion = ''
  let cursorOffset = 0

  switch (type) {
    case 'bold':
      insertion = `**${selectedText || '加粗文本'}**`
      cursorOffset = selectedText ? insertion.length : 2
      break
    case 'italic':
      insertion = `*${selectedText || '斜体文本'}*`
      cursorOffset = selectedText ? insertion.length : 1
      break
    case 'heading':
      insertion = `## ${selectedText || '标题'}`
      cursorOffset = selectedText ? insertion.length : 3
      break
    case 'link':
      insertion = `[${selectedText || '链接文本'}](url)`
      cursorOffset = selectedText ? insertion.length - 4 : 1
      break
    case 'code':
      insertion = selectedText.includes('\n')
        ? `\`\`\`\n${selectedText || '代码'}\n\`\`\``
        : `\`${selectedText || '代码'}\``
      cursorOffset = selectedText ? insertion.length : 1
      break
    case 'list':
      insertion = `- ${selectedText || '列表项'}`
      cursorOffset = selectedText ? insertion.length : 2
      break
  }

  form.content = form.content.substring(0, start) + insertion + form.content.substring(end)

  nextTick(() => {
    textarea.focus()
    textarea.setSelectionRange(start + cursorOffset, start + cursorOffset)
  })
}

// 插入 Tab
function insertTab() {
  const textarea = contentTextarea.value
  if (!textarea) return
  const start = textarea.selectionStart
  form.content = form.content.substring(0, start) + '  ' + form.content.substring(textarea.selectionEnd)
  nextTick(() => {
    textarea.setSelectionRange(start + 2, start + 2)
  })
}

// 触发内容区图片上传
function triggerImageInsert() {
  contentImageInput.value?.click()
}

// 处理内容区图片上传
async function handleContentImageUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    alert('仅支持 JPG、PNG、WEBP 格式的图片')
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过 5MB')
    return
  }

  try {
    const imageUrl = await uploadImageToAPI(file)
    insertImageToContent(imageUrl, file.name)
  } catch (error) {
    console.error('图片上传失败:', error)
    alert('图片上传失败，请稍后重试')
  } finally {
    target.value = ''
  }
}

// 上传图片到图床 API（通过服务端代理，避免 CORS 问题）
async function uploadImageToAPI(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file, file.name)

  const result = await $fetch<{ success: boolean; url: string }>('/api/upload/image', {
    method: 'POST',
    body: formData,
  })

  if (!result.success || !result.url) {
    throw new Error('上传失败')
  }

  return result.url
}

// 插入图片到内容
function insertImageToContent(imageUrl: string, fileName: string) {
  const textarea = contentTextarea.value
  if (!textarea) return
  const start = textarea.selectionStart
  const imageMarkdown = `![${fileName}](${imageUrl})\n`
  form.content = form.content.substring(0, start) + imageMarkdown + form.content.substring(start)
  nextTick(() => {
    textarea.focus()
    const newPos = start + imageMarkdown.length
    textarea.setSelectionRange(newPos, newPos)
  })
}

// 表单验证
function validate(): boolean {
  let isValid = true
  errors.title = ''
  errors.category = ''
  errors.tags = ''
  errors.content = ''
  errors.coverImage = ''

  if (!form.title.trim()) {
    errors.title = '请输入文章标题'
    isValid = false
  } else if (form.title.length > 100) {
    errors.title = '标题不能超过 100 个字符'
    isValid = false
  }

  if (!form.category) {
    errors.category = '请选择文章分类'
    isValid = false
  }

  if (form.tags.length === 0) {
    errors.tags = '请选择至少一个标签'
    isValid = false
  }

  if (!form.content.trim()) {
    errors.content = '请输入文章内容'
    isValid = false
  } else if (form.content.length < 10) {
    errors.content = '文章内容不能少于 10 个字符'
    isValid = false
  }

  return isValid
}

// 提交表单
async function handleSubmit() {
  if (!validate()) {
    return
  }

  isSubmitting.value = true

  try {
    let coverImageUrl = ''

    if (form.coverImage) {
      coverImageUrl = await uploadImageToAPI(form.coverImage)
    }

    const articleData = {
      title: form.title,
      category: form.category,
      tags: form.tags,
      content: form.content,
      excerpt: form.excerpt || form.content.substring(0, 200).replace(/[#*\n]/g, ' ').trim(),
      coverImage: coverImageUrl,
    }

    await $fetch('/api/articles', {
      method: 'POST',
      body: articleData,
    })

    showPublishPanel.value = false
    alert('文章发布成功！')
    navigateTo('/admin')
  } catch (error: any) {
    console.error('发布失败:', error)
    const message = error?.data?.message || error?.message || '发布失败，请稍后重试'
    alert(message)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.2s ease;
}

.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* Markdown 预览样式 */
:deep(.prose) {
  --tw-prose-body: #374151;
  --tw-prose-headings: #111827;
  --tw-prose-links: #059669;
  --tw-prose-bold: #111827;
  --tw-prose-code: #059669;
  --tw-prose-pre-code: #e5e7eb;
  --tw-prose-pre-bg: #1f2937;
}

:deep(.prose pre) {
  background-color: #1f2937;
  color: #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
  overflow-x: auto;
}

:deep(.prose code) {
  background-color: #f3f4f6;
  padding: 0.15rem 0.3rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

:deep(.prose pre code) {
  background-color: transparent;
  padding: 0;
}

:deep(.prose img) {
  border-radius: 0.5rem;
  max-width: 100%;
}

:deep(.prose blockquote) {
  border-left-color: #059669;
  background-color: #f0fdf4;
  padding-left: 1rem;
  padding-right: 1rem;
}

:deep(.prose table) {
  width: 100%;
  border-collapse: collapse;
}

:deep(.prose th),
:deep(.prose td) {
  border: 1px solid #e5e7eb;
  padding: 0.5rem 0.75rem;
  text-align: left;
}

:deep(.prose th) {
  background-color: #f9fafb;
  font-weight: 600;
}

:deep(.prose a) {
  color: #059669;
  text-decoration: underline;
}
</style>
