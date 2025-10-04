<script setup lang="ts">
defineProps<{
  value: string | number | boolean
  size?: 'large' | 'default' | 'small'
}>()
</script>

<template>
  <el-radio
    class="a-radio"
    :value="value"
    :label="value"
    :size="size"
    :style="{ '--color': '#606266' }"
  >
    <slot />
  </el-radio>
</template>
