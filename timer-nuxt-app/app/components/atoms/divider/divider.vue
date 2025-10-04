<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  direction?: 'horizontal' | 'vertical'
  width?: string | number
}

const props = defineProps<Props>()

const isVertical = computed(() => props.direction === 'vertical')

const directionClass = computed(() =>
  isVertical.value ? 'a-divider--vertical' : 'a-divider--horizontal'
)

const sizeValue = computed(() => {
  if (props.width == null) return '100%'
  return typeof props.width === 'number' ? `${props.width}px` : props.width
})

const sizeProp = computed(() => (isVertical.value ? 'height' : 'width'))
</script>

<template>
  <div :class="['a-divider', directionClass]" :[sizeProp]="sizeValue" />
</template>

<style lang="scss" scoped>
.a-divider {
  display: block;
  background-color: #ddd;

  &--horizontal {
    height: 1px;
  }

  &--vertical {
    display: inline-block;
    width: 1px;
  }
}
</style>
