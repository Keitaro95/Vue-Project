<script lang="ts" setup>
import { computed } from 'vue'

export interface LabelValue {
  label: string
  value: string | number | object | null
}

type Model = string | number | object | null | undefined

type Props = {
  options: LabelValue[]
  name: string
  modelValue?: Model
  required?: boolean
  length?: number
  maxLength?: number
  placeholder?: string
  readonly?: boolean
  disabled?: boolean
  filterable?: boolean
  static?: boolean
  width?: string
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  modelValue: undefined,
  length: undefined,
  maxLength: undefined,
  placeholder: undefined,
  readonly: false,
  disabled: false,
  filterable: false,
  static: false,
  width: '100px',
})

const emit = defineEmits<{ (e: 'update:modelValue', value: Model): void }>()

const val = computed<Model>({
  get: () => (props.modelValue === undefined ? null : props.modelValue),
  set: (value) => emit('update:modelValue', value ?? null),
})
const style = ref({
  width: props.width,
})
</script>

<template>
  <el-select
    v-model="val"
    class="m-select"
    :name="name"
    :required="required"
    :length="length"
    :max-length="maxLength"
    :placeholder="placeholder ?? ''"
    :readonly="readonly"
    :disabled="disabled"
    :filterable="filterable"
    :static="static"
    :style="style"
  >
    <el-option
      v-for="o in options"
      :key="String(o.value)"
      :label="o.label"
      :value="o.value ?? ''"
    />
  </el-select>
</template>
