<template>
    <div class="min-h-screen flex flex-col">
        <BlogHeader />
        <main class="flex-1">
            <slot />
        </main>
        <!-- 底部 -->
        <Footer />
    </div>
</template>
