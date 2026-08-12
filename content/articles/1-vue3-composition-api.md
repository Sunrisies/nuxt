---
title: "Vue 3 组合式 API 入门指南"
category: "tech"
tags: ["vue", "typescript", "javascript"]
author: "小明"
date: "2024-01-15"
coverImage: ""
excerpt: "Vue 3 的组合式 API 是一种新的组件编写方式，它允许我们使用函数来组织组件逻辑..."
---

# Vue 3 组合式 API 入门指南

## 什么是组合式 API？

Vue 3 的组合式 API 是一种新的组件编写方式，它允许我们使用函数来组织组件逻辑，而不是依赖选项对象。

## 为什么选择组合式 API？

### 更好的代码组织
组合式 API 允许我们将相关的逻辑代码放在一起，而不是分散到不同的选项中。

### 更好的类型推断
TypeScript 支持更友好，类型推断更加准确。

### 更灵活的代码复用
通过自定义组合函数，我们可以轻松实现逻辑复用。

## 基础用法

### ref 和 reactive

```typescript
import { ref, reactive } from 'vue'

// ref 用于基本类型
const count = ref(0)

// reactive 用于对象
const state = reactive({
  name: 'Vue 3',
  version: 3
})
```

### computed 计算属性

```typescript
import { computed } from 'vue'

const doubleCount = computed(() => count.value * 2)
```

### watch 侦听器

```typescript
import { watch } from 'vue'

watch(count, (newVal, oldVal) => {
  console.log('count changed:', oldVal, '->', newVal)
})
```

## 生命周期钩子

组合式 API 中的生命周期钩子以 on 开头：

```typescript
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})
```

## 自定义组合函数

我们可以将相关的逻辑提取到独立的组合函数中：

```typescript
// useCounter.ts
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  function increment() {
    count.value++
  }
  
  function decrement() {
    count.value--
  }
  
  return { count, increment, decrement }
}
```

## 最佳实践

1. **保持组合函数小而专注**：每个函数只处理一个相关的功能
2. **使用有意义的命名**：组合函数应该以 use 开头
3. **避免过度抽象**：不要为了抽象而抽象

## 总结

Vue 3 的组合式 API 提供了更灵活、更强大的方式来组织组件逻辑。通过合理使用 ref、reactive、computed 和 watch，我们可以构建出更清晰、更易维护的 Vue 应用。

---

希望这篇入门指南对你有所帮助！欢迎在评论区分享你的想法和问题。
