<template>
  <div>
    <div class="!bg-red-400">
      测试 -- {{ data }}
    </div>
      <UButton>Button</UButton>
  </div>
</template>

<script lang="ts" setup>
const { data } = await useFetch('/api/test')
console.log(data.value)


</script>
