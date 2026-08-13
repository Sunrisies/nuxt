<template>
    <div class="min-h-screen">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-8">
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">隐私政策</h1>

                <div class="prose prose-gray dark:prose-invert max-w-none">
                    <p class="text-gray-600 dark:text-gray-400 mb-6">
                        最后更新日期：{{ formatDate(new Date().toISOString()) }}
                    </p>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">1. 信息收集</h2>
                        <p class="text-gray-600 dark:text-gray-400 mb-4">
                            我们收集的信息包括但不限于：
                        </p>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                            <li>您在评论时提供的昵称和邮箱地址</li>
                            <li>浏览器类型和版本信息</li>
                            <li>访问时间和页面浏览记录</li>
                            <li>Cookie 和类似技术收集的信息</li>
                        </ul>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 mb-4">2. 信息使用</h2>
                        <p class="text-gray-600 mb-4">
                            我们收集的信息将用于：
                        </p>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                            <li>提供和维护博客服务</li>
                            <li>显示评论和互动内容</li>
                            <li>分析网站使用情况以改进服务</li>
                            <li>发送与服务相关的通知（如评论回复）</li>
                        </ul>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">3. 信息保护</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            我们采取合理的技术和组织措施来保护您的个人信息安全，防止未经授权的访问、使用或泄露。
                            但请注意，互联网传输不可能完全安全，我们无法保证信息传输的绝对安全性。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">4. Cookie 使用</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            本网站使用 Cookie 来改善您的浏览体验。Cookie 是存储在您设备上的小型文本文件，
                            帮助我们了解网站使用情况并提供个性化服务。您可以通过浏览器设置禁用 Cookie，
                            但这可能影响网站的正常使用。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">5. 第三方服务</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            我们可能使用第三方服务（如网站统计分析工具）来收集和分析网站使用数据。
                            这些服务有各自的隐私政策，我们建议您查阅其相关政策。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">6. 您的权利</h2>
                        <p class="text-gray-600 dark:text-gray-400 mb-4">
                            您有权：
                        </p>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                            <li>访问我们持有的您的个人信息</li>
                            <li>要求更正不准确的个人信息</li>
                            <li>要求删除您的个人信息</li>
                            <li>撤回对信息处理的同意</li>
                        </ul>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">7. 隐私政策更新</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            我们可能会不时更新本隐私政策。更新后的政策将在本页面发布，
                            并注明最新更新日期。建议您定期查看本政策以了解最新信息。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">8. 联系我们</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            如果您对本隐私政策有任何疑问或建议，请通过以下方式联系我们：
                        </p>
                        <p class="text-gray-600 dark:text-gray-400 mt-2">
                            邮箱：<a href="mailto:3266420686@qq.com" class="text-emerald-600 dark:text-emerald-400 hover:underline">3266420686@qq.com</a>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
useHead({
    title: '隐私政策 - Sunrisies',
    meta: [
        { name: 'description', content: 'Sunrisies 博客隐私政策' }
    ]
})
</script>
