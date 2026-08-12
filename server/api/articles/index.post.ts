import { writeFile, mkdir, readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { existsSync } from 'node:fs'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // 验证必填字段
  if (!body.title?.trim()) {
    throw createError({ statusCode: 400, message: '文章标题不能为空' })
  }
  if (!body.content?.trim()) {
    throw createError({ statusCode: 400, message: '文章内容不能为空' })
  }
  if (!body.category) {
    throw createError({ statusCode: 400, message: '请选择文章分类' })
  }
  if (!body.tags || body.tags.length === 0) {
    throw createError({ statusCode: 400, message: '请至少选择一个标签' })
  }

  // 生成唯一文件名
  const timestamp = Date.now()
  const slug = body.title
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 50)
  const fileName = `${timestamp}-${slug}.md`

  // 确保目录存在
  const contentDir = join(process.cwd(), 'content', 'articles')
  if (!existsSync(contentDir)) {
    await mkdir(contentDir, { recursive: true })
  }

  // 构建 frontmatter
  const frontmatter = [
    '---',
    `title: "${body.title.replace(/"/g, '\\"')}"`,
    `category: "${body.category}"`,
    `tags: [${body.tags.map((t: string) => `"${t}"`).join(', ')}]`,
    `author: "${body.author || 'Sunrisies'}"`,
    `date: "${new Date().toISOString()}"`,
    `coverImage: "${body.coverImage || ''}"`,
    `excerpt: "${(body.excerpt || '').replace(/"/g, '\\"').substring(0, 200)}"`,
    '---',
    '',
  ].join('\n')

  // 写入文件
  const filePath = join(contentDir, fileName)
  await writeFile(filePath, frontmatter + body.content, 'utf-8')

  return {
    success: true,
    message: '文章发布成功',
    data: {
      fileName,
      filePath: `content/articles/${fileName}`,
      title: body.title,
    },
  }
})
