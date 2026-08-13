<template>
    <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
        <BlogHeader />
        <main class="flex-1">
            <slot />
        </main>
        <!-- 底部 -->
        <Footer />
    </div>
</template>
