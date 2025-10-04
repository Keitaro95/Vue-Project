<script lang="ts" setup>
interface Props {
  data: object[]
  height?: string | number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rowClassName?: (data: { row: any; rowIndex: number }) => string | string
}
defineProps<Props>()
</script>

<template>
  <el-table class="m-table" :data="data" :height="height" :row-class-name="rowClassName" border>
    <slot />
  </el-table>
</template>

<style lang="scss" scoped>
.m-table {
  border-radius: 4px;

  :deep(.el-table__header .el-table__cell) {
    color: #606266;
    background-color: #d6e5f7;
  }
}
</style>
