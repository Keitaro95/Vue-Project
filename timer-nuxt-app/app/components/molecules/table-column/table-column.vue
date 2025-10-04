<script lang="ts" setup>
import { formatAmount, formatDate } from '~~/server/utils'

export interface TableColumnProps {
  type?: string
  prop: string
  label: string
  width?: string | number
  minWidth?: string | number
  sortable?: boolean
  isAmount?: boolean
  align?: 'left' | 'center' | 'right'
}
const props = defineProps<TableColumnProps>()

const resolvedFormatter = (_row: unknown, _col: unknown, val: unknown) => {
  if (val instanceof Date) return formatDate(val)
  if (props.isAmount && typeof val === 'number') return formatAmount(val)
  if (Array.isArray(val)) return val.join('\n')
  return val as unknown as string
}
</script>

<template>
  <el-table-column
    :type="type"
    :prop="prop"
    :label="label"
    :width="width"
    :min-width="minWidth"
    :sortable="sortable"
    :align="align"
    :formatter="resolvedFormatter"
  />
</template>
