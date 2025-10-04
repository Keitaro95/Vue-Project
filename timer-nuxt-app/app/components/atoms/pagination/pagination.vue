<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  total: number
  currentPage: number
  layout?: string
}>()

const emit = defineEmits<{
  (e: 'update:currentPage', value: number): void
}>()

const innerCurrentPage = computed({
  get: () => props.currentPage,
  set: (v: number) => emit('update:currentPage', v),
})

const layout = computed(() => props.layout ?? 'total, prev, pager, next')
</script>

<template>
  <div class="a-pagination">
    <el-pagination
      v-model:current-page="innerCurrentPage"
      size="small"
      :layout="layout"
      :total="total"
    />
  </div>
</template>

<style lang="scss" scoped>
.a-pagination {
  display: flex;
  justify-content: end;

  :deep(.el-pagination button),
  :deep(.el-pager li) {
    background: transparent;
  }
}
</style>
