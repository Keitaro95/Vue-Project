<script setup lang="ts">
interface Props {
  height: string
  direction?: 'horizontal' | 'vertical'
}
const props = defineProps<Props>()
</script>

<template>
  <el-menu class="m-menu" :mode="props.direction"><slot /></el-menu>
</template>

<style lang="scss" scoped>
.m-menu {
  gap: 12px;
  align-items: center;
  height: 28px;
  padding: 0 4px;
}
</style>
