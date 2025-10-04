<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import type { CheckboxValueType } from 'element-plus'

import type { LabelValue } from '../select'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  modelValue: string[]
  options: LabelValue[]
  name: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', val: string[]): void
}>()

const value = ref<string[]>([...props.modelValue])

const eq = (a: string[], b: string[]) => a.length === b.length && a.every((v, i) => v === b[i])

watch(
  () => props.modelValue,
  (val) => {
    const next = [...val]
    if (!eq(value.value, next)) value.value = next
  }
)

watch(
  () => props.options,
  (opts) => {
    const optionValues = (opts ?? []).map((o) => String(o.value))
    const intersected = value.value.filter((v) => optionValues.includes(String(v)))
    if (!eq(value.value, intersected)) value.value = intersected
  },
  { immediate: true }
)

// All状態を管理
const optionValues = computed(() => (props.options ?? []).map((o) => String(o.value)))

const isAllChecked = computed<CheckboxValueType>({
  get: () =>
    optionValues.value.length > 0 && optionValues.value.every((v) => value.value.includes(v)),
  set: (val: CheckboxValueType) => {
    const isChecked = Boolean(val)
    if (isChecked) {
      const all = optionValues.value
      if (!eq(value.value, all)) value.value = all
    } else {
      if (value.value.length) value.value = []
    }
  },
})

const isIndeterminate = computed(() => {
  const count = value.value.filter((v) => optionValues.value.includes(String(v))).length
  return count > 0 && count < optionValues.value.length
})

watch(
  value,
  (val) => {
    if (!eq(val, props.modelValue)) emit('update:modelValue', val)
  },
  { immediate: true }
)
</script>

<template>
  <el-select
    v-model="value"
    class="m-multi-select"
    :name="name"
    multiple
    collapse-tags
    :max-collapse-tags="2"
    v-bind="$attrs"
  >
    <template #header>
      <el-checkbox v-model="isAllChecked" :indeterminate="isIndeterminate"> All </el-checkbox>
    </template>

    <el-option
      v-for="(item, idx) in options"
      :key="String(item.value ?? item.label ?? idx)"
      :label="item.label"
      :value="String(item.value)"
    />
  </el-select>
</template>
