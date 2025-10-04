<script lang="ts" setup>
interface Props {
  fontSize?: number
  bold?: boolean
  color?: 'white' | 'black' | 'dark-grey' | 'grey' | 'blue'
}
const props = defineProps<Props>()

const color = computed((): string => {
  switch (props.color) {
    case 'blue':
      return '#409eff'
    case 'white':
      return '#ffffff'
    case 'dark-grey':
      return '#505050'
    case 'grey':
      return '#606266'
    case 'black':
    default:
      return '#000000'
  }
})

const fontSize = computed((): string => {
  return `${props?.fontSize ?? 16}px`
})

const fontWeight = computed((): string => {
  return props.bold ? 'bold' : 'normal'
})
</script>

<template>
  <el-text
    class="a-label"
    :style="{ '--font-size': fontSize, '--font-weight': fontWeight, '--color': color }"
  >
    <slot />
  </el-text>
</template>

<style lang="scss" scoped>
.a-label {
  font-size: var(--font-size);
  font-weight: var(--font-weight);
  line-height: 100%;
  color: var(--color);
}
</style>
