<script setup lang="ts">
import { Radio } from '~/components/atoms'

const props = defineProps<{
  modelValue: string | number | boolean
  options: { value: string | number | boolean; label: string }[]
  size?: 'large' | 'default' | 'small'
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | boolean): void
}>()
</script>

<template>
  <el-radio-group
    class="m-radio-group"
    :model-value="props.modelValue"
    @update:model-value="emit('update:modelValue', $event as string | number | boolean)"
  >
    <Radio v-for="(opt, index) in options" :key="index" :value="opt.value" :size="props.size">{{
      opt.label
    }}</Radio>
  </el-radio-group>
</template>

<style lang="scss" scoped>
.m-radio-group {
  :deep(.el-radio) {
    margin-right: 12px !important;
  }
}
</style>
