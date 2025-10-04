<script setup lang="ts">
import { computed } from 'vue'

export interface ConfirmDialogOptions {
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  width?: string | number
  alignCenter?: boolean
  closeOnClickModal?: boolean
  closeOnPressEscape?: boolean
  validationText?: string
  inputLabel?: string
  inputPlaceholder?: string
}

const props = defineProps<{
  modelValue: boolean
  options?: ConfirmDialogOptions
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'confirm' | 'cancel'): void
}>()

const inputText = ref('')

watch(
  () => props.modelValue,
  (isVisible) => {
    if (isVisible) {
      inputText.value = ''
    }
  }
)

const isConfirmDisabled = computed(() => {
  if (!merged.value.validationText) {
    return false
  }
  return inputText.value !== merged.value.validationText
})

const visible = computed({
  get: () => props.modelValue,
  set: (v: boolean) => emit('update:modelValue', v),
})

const merged = computed<Required<ConfirmDialogOptions>>(() => ({
  title: '確認',
  message: '',
  confirmText: 'OK',
  cancelText: 'キャンセル',
  width: '420px',
  alignCenter: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  validationText: '',
  inputLabel: '',
  inputPlaceholder: '',
  ...(props.options ?? {}),
}))

const onCancel = () => {
  emit('cancel')
  visible.value = false
}
const onConfirm = () => {
  if (isConfirmDisabled.value) return
  emit('confirm')
  visible.value = false
}
</script>

<template>
  <el-dialog
    v-model="visible"
    class="o-confirm-dialog"
    :title="merged.title"
    :width="merged.width"
    :align-center="merged.alignCenter"
    :close-on-click-modal="merged.closeOnClickModal"
    :close-on-press-escape="merged.closeOnPressEscape"
  >
    <div class="o-confirm-dialog__message-text">
      {{ merged.message }}
    </div>

    <template v-if="merged.validationText">
      <FormItem :label="merged.inputLabel" style="margin-top: 16px">
        <Input v-model="inputText" :placeholder="merged.inputPlaceholder" clearable />
      </FormItem>
    </template>

    <template #footer>
      <Button type="info" size="small" @click="onCancel">
        {{ merged.cancelText }}
      </Button>
      <Button type="primary" size="small" :disabled="isConfirmDisabled" @click="onConfirm">
        {{ merged.confirmText }}
      </Button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.o-confirm-dialog {
  &__message-text {
    line-height: 1.6;
    white-space: pre-line;
  }
}
</style>
