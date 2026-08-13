<template>
    <div class="min-h-screen">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-8">
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">使用条款</h1>

                <div class="prose prose-gray dark:prose-invert max-w-none">
                    <p class="text-gray-600 dark:text-gray-400 mb-6">
                        最后更新日期：{{ formatDate(new Date().toISOString()) }}
                    </p>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">1. 服务条款接受</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            欢迎访问 Sunrisies 博客（以下简称"本网站"）。访问和使用本网站即表示您同意遵守本使用条款。
                            如果您不同意这些条款，请停止使用本网站。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">2. 内容使用</h2>
                        <p class="text-gray-600 dark:text-gray-400 mb-4">
                            本网站上的所有内容，包括但不限于文字、图片、代码、设计等，均为原创或已获授权使用。
                        </p>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                            <li>您可以阅读、分享本网站内容</li>
                            <li>转载内容需注明出处并链接到原页面</li>
                            <li>未经授权不得用于商业用途</li>
                            <li>不得修改内容后冒充原创</li>
                        </ul>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">3. 用户行为规范</h2>
                        <p class="text-gray-600 dark:text-gray-400 mb-4">
                            在使用本网站时，您同意不进行以下行为：
                        </p>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                            <li>发布违法、有害、威胁、侮辱、诽谤性的内容</li>
                            <li>侵犯他人知识产权或隐私权</li>
                            <li>传播恶意软件或进行网络攻击</li>
                            <li>干扰网站正常运行</li>
                            <li>收集其他用户信息用于未经授权的用途</li>
                        </ul>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">4. 评论与互动</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            我们欢迎有意义的评论和讨论。您在本网站发布的评论应遵守相关法律法规，
                            尊重他人观点。我们保留删除不当评论的权利。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">5. 免责声明</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            本网站内容仅供参考，不构成任何专业建议。我们尽力确保信息的准确性，
                            但不对内容的完整性、准确性或时效性做出保证。
                            使用本网站产生的任何风险由您自行承担。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">6. 外部链接</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            本网站可能包含指向第三方网站的链接。这些链接仅为方便用户，
                            我们不对第三方网站的内容、隐私政策或做法负责。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">7. 知识产权</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            本网站的标识、设计、代码等受知识产权法律保护。
                            未经授权，不得复制、修改、分发或使用本网站的任何知识产权。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">8. 条款变更</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            我们保留随时修改本使用条款的权利。修改后的条款将在本页面发布，
                            继续使用本网站即表示您接受修改后的条款。
                        </p>
                    </section>

                    <section class="mb-8">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">9. 联系我们</h2>
                        <p class="text-gray-600 dark:text-gray-400">
                            如果您对本使用条款有任何疑问，请通过以下方式联系我们：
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
    title: '使用条款 - Sunrisies',
    meta: [
        { name: 'description', content: 'Sunrisies 博客使用条款' }
    ]
})
</script>
