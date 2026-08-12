import { readFormData } from 'h3'

export default defineEventHandler(async (event) => {
  const formData = await readFormData(event)
  const file = formData.get('file') as File | null

  if (!file) {
    throw createError({ statusCode: 400, message: '请选择要上传的文件' })
  }

  // 验证文件类型
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    throw createError({ statusCode: 400, message: '仅支持 JPG、PNG、WEBP 格式' })
  }

  // 验证文件大小 (5MB)
  if (file.size > 5 * 1024 * 1024) {
    throw createError({ statusCode: 400, message: '图片大小不能超过 5MB' })
  }

  // 转发到图床 API
  const forwardForm = new FormData()
  forwardForm.append('file', file, file.name)

  const response = await fetch('https://api.sunrise1024.top/api/v1/images/upload', {
    method: 'POST',
    headers: {
      'User-Agent': 'Apifox/1.0.0',
      'Accept': '*/*',
      'Host': 'api.sunrise1024.top',
      'Connection': 'keep-alive',
    },
    body: forwardForm,
    redirect: 'follow',
  })

  if (!response.ok) {
    throw createError({
      statusCode: response.status,
      message: `上传失败: ${response.statusText}`,
    })
  }

  const result = await response.json()

  if (result.code !== 200 && result.code !== 0) {
    throw createError({
      statusCode: 500,
      message: result.message || '上传失败',
    })
  }

  return {
    success: true,
    url: result.data?.url || result.url,
  }
})
