<script lang="ts" setup>
// Docs: https://element-plus.org/en-US/component/date-picker.html

type Props = {
  modelValue: number | string | Date | [Date, Date] | string[] | null
  type?: 'date' | 'daterange' | 'datetime'
  defaultValue?: Date | [Date, Date]
  startPlaceholder?: string
  endPlaceholder?: string
  width?: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ (e: 'update:modelValue', value: [Date, Date] | null): void }>()
const val = ref(props.modelValue)
const style = ref({
  '--el-disabled-text-color': '#606266',
  width: props.width ? props.width : '100px',
})
</script>

<template>
  <el-date-picker
    v-model="val"
    class="m-date-picker"
    :type="type"
    :default-value="defaultValue"
    :start-placeholder="startPlaceholder"
    :end-placeholder="endPlaceholder"
    :style="style"
    @update:model-value="(val) => emit('update:modelValue', val)"
  />
</template>
