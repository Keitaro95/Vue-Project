<script lang="ts" setup>
import type { CSSProperties } from 'vue'

interface Props {
  label?: string
  forId?: string
  size?: 'small' | 'default' | 'large'
  labelWidth?: string
  labelAlign?: 'left' | 'right' | 'center'
  labelVertical?: 'top' | 'bottom' | 'center'
  inputVertical?: 'top' | 'bottom' | 'center'
  direction?: 'horizontal' | 'vertical'
}

const props = defineProps<Props>()

const labelStyle = computed(() => {
  const justifyContentMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  }
  return {
    justifyContent: props.labelAlign ? justifyContentMap[props.labelAlign] : 'flex-start',
    padding: props.labelVertical ? '7px 0' : '0',
    width: props.labelWidth,
  }
})
const formItemStyle = computed<CSSProperties>(() => {
  const alignItemsMap = {
    top: 'flex-start',
    center: 'center',
    bottom: 'flex-end',
  }
  const style: CSSProperties = {
    flexDirection: props.direction === 'vertical' ? 'column' : 'row',
    alignItems: props.labelVertical ? alignItemsMap[props.labelVertical] : 'center',
  }

  style.alignItems = props.direction === 'vertical' ? 'flex-start' : 'center'

  return style
})
const inputStyle = computed(() => {
  const alignItemsMap = {
    top: 'flex-start',
    center: 'center',
    bottom: 'flex-end',
  }
  return {
    alignItems: props.inputVertical ? alignItemsMap[props.inputVertical] : 'center',
  }
})
</script>

<template>
  <div class="m-form-item" :style="formItemStyle">
    <label
      v-if="label || $slots.label"
      class="m-form-item__label"
      :for="forId"
      :class="[size ? `m-form-item--${size}` : '']"
      :style="labelStyle"
    >
      <slot name="label">{{ label }}</slot>
    </label>
    <div class="m-form-item__input" :style="inputStyle">
      <slot />
    </div>
    <slot name="note" />
  </div>
</template>

<style lang="scss" scoped>
.m-form-item {
  display: flex;
  gap: 4px;
  align-items: center;
  margin-bottom: 0;
  color: #505050;

  &__label {
    display: flex;
    align-items: center;
    white-space: nowrap;
  }

  &__input {
    display: flex;
    gap: 4px;
    align-items: center;
    margin-bottom: 0;
    color: inherit;
  }

  &--small {
    &.m-form-item__label {
      font-size: 14px;
    }
  }

  &--large {
    &.m-form-item__label {
      font-size: 18px;
    }
  }
}
</style>
