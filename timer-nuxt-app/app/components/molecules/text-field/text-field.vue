<script setup lang="ts">
import { Input, Label } from '~/components/atoms'

const props = defineProps<{
  label: string
  name: string
  labelMinWidth?: number
  isPassword?: boolean
  inputWidth?: number
  fullWidth?: boolean
  placeholder?: string
}>()

const labelMinWidth = computed((): string => {
  return `${props.labelMinWidth ?? 0}px`
})

const inputWidth = computed((): string => {
  return `${props.inputWidth ?? 0}px`
})

const width = computed((): string => {
  return props.fullWidth ? '100%' : 'auto'
})
</script>

<template>
  <div
    class="m-text-field"
    :style="{
      '--label-min-width': labelMinWidth,
      '--input-width': inputWidth,
      '--width': width,
    }"
  >
    <div class="m-text-field__label-wrapper">
      <Label color="grey">{{ props.label }}</Label>
    </div>

    <div class="m-text-field__input-wrapper">
      <Input
        :show-password="props.isPassword"
        :full-width="true"
        :placeholder="props.placeholder"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.m-text-field {
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  width: var(--width);

  &__label-wrapper {
    flex-shrink: 0;
    min-width: var(--label-min-width);
  }

  &__input-wrapper {
    flex-grow: 1;
    width: var(--input-width);
  }
}
</style>
