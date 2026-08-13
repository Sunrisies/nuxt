<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
    {
        label: '隐私政策',
        to: '/privacy'
    },
    {
        label: '使用条款',
        to: '/terms'
    },
    {
        label: '联系我们',
        to: '/contact'
    }
]
</script>

<template>
    <div class="flex w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-4">
        <UFooter class="w-full max-w-7xl m-auto ">
            <template #left>
                <p class="text-muted text-sm">Sunrise © {{ new Date().getFullYear() }}</p>
            </template>

            <UNavigationMenu :items="items" variant="link" />

            <template #right>
                <UButton icon="i-simple-icons-discord" color="neutral" variant="ghost" to="https://go.nuxt.com/discord"
                    target="_blank" aria-label="Discord" />
                <UButton icon="i-simple-icons-x" color="neutral" variant="ghost" to="https://go.nuxt.com/x"
                    target="_blank" aria-label="X" />
                <UButton icon="i-simple-icons-github" color="neutral" variant="ghost" to="https://github.com/nuxt/nuxt"
                    target="_blank" aria-label="GitHub" />
            </template>
        </UFooter>
    </div>

</template>
