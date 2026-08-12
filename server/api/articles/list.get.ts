import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { existsSync } from 'node:fs'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const articleId = query.id as string | undefined

  const contentDir = join(process.cwd(), 'content', 'articles')

  if (!existsSync(contentDir)) {
    return { articles: [], total: 0 }
  }

  const files = await readdir(contentDir)
  const mdFiles = files.filter(f => f.endsWith('.md'))

  const articles = await Promise.all(
    mdFiles.map(async (fileName) => {
      const filePath = join(contentDir, fileName)
      const content = await readFile(filePath, 'utf-8')

      // 解析 frontmatter
      const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
      const frontmatter: Record<string, string> = {}

      if (frontmatterMatch) {
        const lines = frontmatterMatch[1].split('\n')
        for (const line of lines) {
          const colonIndex = line.indexOf(':')
          if (colonIndex > 0) {
            const key = line.substring(0, colonIndex).trim()
            let value = line.substring(colonIndex + 1).trim()
            value = value.replace(/^["']|["']$/g, '')
            frontmatter[key] = value
          }
        }
      }

      const bodyContent = frontmatterMatch
        ? content.substring(frontmatterMatch[0].length).trim()
        : content

      // 从文件名提取 ID（时间戳部分）
      const id = fileName.split('-')[0] || fileName.replace('.md', '')

      // 解析标签（支持数组格式和逗号分隔格式）
      let tags: string[] = []
      if (frontmatter.tags) {
        try {
          // 尝试 JSON 数组格式
          tags = JSON.parse(frontmatter.tags.replace(/'/g, '"'))
        } catch {
          // 逗号分隔格式
          tags = frontmatter.tags.split(',').map(t => t.trim()).filter(Boolean)
        }
      }

      // 计算阅读时间（按中文每分钟300字，英文每分钟200词）
      const chineseChars = (bodyContent.match(/[\u4e00-\u9fa5]/g) || []).length
      const englishWords = bodyContent.replace(/[\u4e00-\u9fa5]/g, ' ').split(/\s+/).filter(Boolean).length
      const readTime = Math.max(1, Math.ceil((chineseChars / 300 + englishWords / 200)))

      return {
        id,
        fileName,
        title: frontmatter.title || fileName.replace('.md', ''),
        category: frontmatter.category || '',
        tags,
        author: frontmatter.author || 'Sunrisies',
        createdAt: frontmatter.date || new Date().toISOString(),
        updatedAt: frontmatter.date || new Date().toISOString(),
        readTime,
        viewCount: Math.floor(Math.random() * 1000),
        commentCount: Math.floor(Math.random() * 50),
        likeCount: Math.floor(Math.random() * 100),
        coverImage: frontmatter.coverImage || '',
        excerpt: frontmatter.excerpt || bodyContent.substring(0, 200).replace(/[#*\n]/g, ' ').trim(),
        content: bodyContent,
      }
    })
  )

  // 按时间倒序排列
  articles.sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime()
    const dateB = new Date(b.createdAt || 0).getTime()
    return dateB - dateA
  })

  // 如果指定了 ID，返回单篇文章
  if (articleId) {
    const article = articles.find(a => a.id === articleId)
    return { article: article || null }
  }

  return { articles, total: articles.length }
})
