<script lang="ts" setup>
import type { IconName } from '~/components/atoms'

interface Props {
  icon: IconName
  label: string
  disabled?: boolean
}
defineProps<Props>()
const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button class="m-action-button" :disabled="disabled" @click="emit('click')">
    <Icon :name="icon" :size="20" :color="'#505050'" />
    <Label color="dark-grey" :font-size="12">{{ label }}</Label>
  </button>
</template>

<style lang="scss" scoped>
.m-action-button {
  display: flex;
  flex-direction: column;
  row-gap: 4px;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  min-height: 42px;
  padding: 8px 15px;
  cursor: pointer;
  background-color: #fff;
  border: none;
  border-radius: 6px;

  &:hover:not(:disabled) {
    background-color: rgb(0 26 120 / 10%);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
}
</style>
