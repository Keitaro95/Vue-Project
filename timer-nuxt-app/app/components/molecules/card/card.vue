<script setup lang="ts">
interface Props {
  borderRadius?: number
}
const props = defineProps<Props>()

const borderRadius = computed((): string => {
  return `${props.borderRadius ?? 10}px`
})
</script>

<template>
  <el-card class="m-card" :style="{ '--border-radius': borderRadius }" shadow="always">
    <slot />
  </el-card>
</template>

<style lang="scss" scoped>
.m-card {
  border-radius: var(--border-radius);

  :deep(.el-card__body) {
    padding: 0;
  }
}
</style>
