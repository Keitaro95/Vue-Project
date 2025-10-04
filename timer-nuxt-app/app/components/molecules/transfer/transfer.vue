<script lang="ts" setup>
import type { TransferDataItem, TransferDirection, TransferKey } from 'element-plus'

interface Props {
  modelValue: TransferKey[]
  data: TransferDataItem[]
  filterable?: boolean
  filterPlaceholder?: string
  titles?: [string, string]
}
const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: TransferKey[]]
  change: [value: TransferKey[], direction: TransferDirection, movedKeys: TransferKey[]]
  'left-check-change': [value: TransferKey[]]
  'right-check-change': [value: TransferKey[]]
}>()

const val = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
const handleChange = (
  value: TransferKey[],
  direction: TransferDirection,
  movedKeys: TransferKey[]
) => {
  emit('change', value, direction, movedKeys)
}

const handleLeftCheckChange = (value: TransferKey[]) => {
  emit('left-check-change', value)
}

const handleRightCheckChange = (value: TransferKey[]) => {
  emit('right-check-change', value)
}
</script>

<template>
  <el-transfer
    v-model="val"
    class="m-transfer"
    :data="data"
    :filterable="filterable"
    :filter-placeholder="filterPlaceholder"
    :titles="titles"
    v-bind="$attrs"
    @change="handleChange"
    @left-check-change="handleLeftCheckChange"
    @right-check-change="handleRightCheckChange"
  />
</template>

<style lang="scss" scoped>
.m-transfer {
  --el-transfer-panel-body-height: 160px;
}

:deep(.el-transfer-panel) {
  height: 200px;
}

:deep(.el-transfer__buttons) {
  display: inline-flex;
  flex-direction: column-reverse;
  row-gap: 10px;
  padding: 0 10px;
}

:deep(.el-transfer__button:nth-child(2)) {
  margin: 0;
}
</style>
