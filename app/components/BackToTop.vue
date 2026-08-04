<template>
  <button
    v-show="visible"
    class="fixed bottom-8 right-8 w-11 h-11 bg-emerald-600 text-white border-0 rounded-full cursor-pointer flex items-center justify-center shadow-md transition-all duration-300 z-50 hover:bg-emerald-700 hover:-translate-y-0.5 hover:shadow-lg"
    @click="scrollToTop"
    title="回到顶部"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  </button>
</template>

<script setup lang="ts">
interface Props {
  threshold?: number
}

const props = withDefaults(defineProps<Props>(), {
  threshold: 300,
})

const visible = ref(false)

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleScroll() {
  visible.value = window.scrollY > props.threshold
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>


