import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { existsSync } from 'node:fs'

export default defineEventHandler(async (event) => {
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
            // 去除引号
            value = value.replace(/^["']|["']$/g, '')
            frontmatter[key] = value
          }
        }
      }

      // 提取正文（去掉 frontmatter）
      const bodyContent = frontmatterMatch
        ? content.substring(frontmatterMatch[0].length).trim()
        : content

      return {
        fileName,
        title: frontmatter.title || fileName.replace('.md', ''),
        category: frontmatter.category || '',
        tags: frontmatter.tags ? JSON.parse(frontmatter.tags.replace(/'/g, '"')) : [],
        author: frontmatter.author || '',
        date: frontmatter.date || '',
        coverImage: frontmatter.coverImage || '',
        excerpt: frontmatter.excerpt || bodyContent.substring(0, 200).replace(/[#*\n]/g, ' ').trim(),
        content: bodyContent,
      }
    })
  )

  // 按时间倒序排列
  articles.sort((a, b) => {
    const dateA = new Date(a.date || 0).getTime()
    const dateB = new Date(b.date || 0).getTime()
    return dateB - dateA
  })

  return { articles, total: articles.length }
})
