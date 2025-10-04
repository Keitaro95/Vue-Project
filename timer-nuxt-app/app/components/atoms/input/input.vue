<script lang="ts" setup>
import { computed, ref, watch } from 'vue'

interface Props {
  type?: 'text' | 'number'
  name?: string
  readonly?: boolean
  disabled?: boolean
  showWordLimit?: boolean
  defaultValue?: string | number | null
  fullWidth?: boolean
  width?: string
  placeholder?: string
  maxLength?: number
  onChange?: (value: string | number | null | undefined) => void
  useComma?: boolean // 数値をカンマ区切りにする
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  name: '',
  defaultValue: '',
  fullWidth: false,
  width: 'unset',
  placeholder: '',
  maxLength: undefined,
  onChange: undefined,
  useComma: false,
  disabled: false,
  showWordLimit: false,
})

const model = defineModel<string | number | null | undefined>({ default: '' })
const emit = defineEmits<{
  (e: 'blur'): void
}>()

const rawValue = ref<string>('')
const displayValue = ref<string>('')

// 数値用ユーティリティ
const toDigits = (s: string) => s.replace(/[^\d]/g, '')
const withCommas = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const clampLength = (s: string) => {
  if (!props.maxLength || props.maxLength <= 0) return s
  if (props.type === 'number') {
    return s.slice(0, props.maxLength)
  } else {
    return s.slice(0, props.maxLength)
  }
}
// 値を同期
const syncFromSource = (src: string | number | null | undefined) => {
  const asStr = src == null ? '' : String(src)
  if (props.type === 'number') {
    const digits = clampLength(toDigits(asStr))
    rawValue.value = digits
    if (digits) {
      if (props.useComma) {
        displayValue.value = withCommas(digits)
      } else {
        displayValue.value = digits
      }
    } else {
      displayValue.value = ''
    }
  } else {
    const clamped = clampLength(asStr)
    rawValue.value = clamped
    displayValue.value = clamped
  }
}

// 初期値
syncFromSource(model.value !== '' ? model.value : props.defaultValue)

watch(model, (v) => syncFromSource(v))
watch(
  () => props.defaultValue,
  (v) => {
    if (model.value === '') syncFromSource(v)
  }
)

const emitNumberToParent = (digits: string) => {
  const out: number | null = digits === '' ? null : Number(digits)
  model.value = out
  props.onChange?.(out)
}
const emitTextToParent = (text: string) => {
  model.value = text
  props.onChange?.(text)
}

// 入力処理
const handleInput = (input: string) => {
  if (props.type === 'number') {
    const digits = clampLength(toDigits(input))
    rawValue.value = digits
    displayValue.value = digits
    emitNumberToParent(digits)
  } else {
    const clamped = clampLength(input)
    rawValue.value = clamped
    displayValue.value = clamped
    emitTextToParent(clamped)
  }
}

// カンマ付け
const handleBlur = () => {
  if (props.type === 'number' && props.useComma) {
    displayValue.value = rawValue.value ? withCommas(rawValue.value) : ''
  }
  emit('blur')
}

// 入力時はカンマを取り除く
const handleFocus = () => {
  if (props.type === 'number' && !props.disabled) {
    displayValue.value = rawValue.value
  }
}

const width = computed((): string => (props.fullWidth ? '100%' : props.width))
</script>

<template>
  <el-input
    v-model="displayValue"
    class="a-input"
    :name="props.name"
    :type="props.type === 'number' ? 'text' : props.type"
    :readonly="props.readonly"
    :disabled="props.disabled"
    :placeholder="props.placeholder"
    :show-word-limit="props.showWordLimit"
    :maxlength="props.type === 'text' ? props.maxLength : undefined"
    :style="{ '--width': width, '--el-disabled-text-color': '#606266' }"
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>

<style lang="scss" scoped>
.a-input {
  width: var(--width);
  height: 32px;
}
</style>
