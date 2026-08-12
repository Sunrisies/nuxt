import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      const el = document.querySelector(to.hash)
      if (el) {
        const headerHeight = 80 // 5rem
        const top = el.getBoundingClientRect().top + window.scrollY - headerHeight
        window.scrollTo({ top, behavior: 'smooth' })
        return
      }
    }
    
    if (savedPosition) {
      return savedPosition
    }
    
    return { top: 0 }
  }
}
