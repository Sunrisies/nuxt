export default defineNuxtRouteMiddleware((to) => {
  // admin 路由使用 admin layout，其他使用 default layout
  if (to.path.startsWith('/admin')) {
    to.meta.layout = 'admin'
  } else {
    to.meta.layout = 'default'
  }
})
