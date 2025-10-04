<script lang="ts" setup>
import { defineEmits, defineProps, withDefaults } from 'vue'

import type { CheckboxValueType } from 'element-plus'

interface Props {
  label: string
  modelValue?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
})

const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

const onUpdate = (val: CheckboxValueType) => {
  emit('update:modelValue', val === true || val === 'true' || val === 1)
}
</script>

<template>
  <el-checkbox
    class="a-checkbox"
    :label="label"
    size="small"
    :model-value="props.modelValue"
    @update:model-value="onUpdate"
  />
</template>
