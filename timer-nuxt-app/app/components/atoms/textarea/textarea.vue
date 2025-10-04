<script lang="ts" setup>
//  TODO: inputに集約できると思う
import { ref } from 'vue'

type Props = {
  name: string
  modelValue?: string
  required?: boolean
  length?: number
  maxlength?: number
  placeholder?: string
  readonly?: boolean
  disabled?: boolean
  static?: boolean
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  length: undefined,
  maxlength: undefined,
  placeholder: '',
  required: false,
  readonly: false,
  disabled: false,
  static: false,
  rows: 2,
})

const emit = defineEmits<{ (e: 'update:modelValue', value: string | number): void }>()
const val = ref(props.modelValue)
</script>

<template>
  <el-input
    v-model="val"
    class="a-textarea"
    type="textarea"
    :name="name"
    :required="required"
    :length="length"
    :maxlength="maxlength"
    :readonly="readonly"
    :disabled="disabled"
    :static="static"
    :rows="rows"
    show-word-limit
    @update:model-value="(val: string) => emit('update:modelValue', val)"
  />
</template>
