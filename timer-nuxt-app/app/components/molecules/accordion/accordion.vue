<script lang="ts" setup>
interface Props {
  modelValue: boolean
  defaultClose?: boolean
  text?: string
}
const props = withDefaults(defineProps<Props>(), {
  text: '表示',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const isShow = computed(() => props.modelValue)
const buttonType = computed(() => (isShow.value ? 'primary' : 'default'))
const buttonText = computed(() => (isShow.value ? '非表示' : props.text))
const iconName = computed(() => (isShow.value ? 'arrowDown' : 'arrowRight'))

const handleButtonClick = () => {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <div class="m-accordion">
    <div class="m-accordion__header">
      <Button :type="buttonType" size="small" text @click="handleButtonClick">
        {{ buttonText }}
        <Icon class="m-accordion__header-icon" :name="iconName" />
      </Button>
    </div>
    <div v-show="isShow" class="m-accordion__body">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.m-accordion {
  padding: 8px 12px;

  &__header {
    &-icon {
      margin-left: 4px;
      color: #505050;
    }
  }

  &__body {
    display: flex;
    column-gap: 24px;
    margin-top: 4px;
  }
}
</style>
