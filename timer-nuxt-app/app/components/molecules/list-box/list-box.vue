<script lang="ts" setup>
interface Props {
  modelValue: string[]
  disabled?: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()
const newItem = ref('')
const selectedItem = ref()

const addItem = () => {
  const val = newItem.value.trim()
  if (!val) {
    return
  }
  if (props.modelValue.includes(val)) {
    return
  }
  emit('update:modelValue', [...props.modelValue, val])
  newItem.value = ''
}
const removeItem = () => {
  if (!selectedItem.value) {
    return
  }
  const newItems = props.modelValue.filter((i) => i !== selectedItem.value)
  emit('update:modelValue', newItems)
  selectedItem.value = null
}
const handleSelectItem = (item: string) => {
  selectedItem.value = item
}
const clearItems = () => {
  if (props.modelValue.length > 0) {
    if (confirm('リストを全てクリアしますか？')) {
      emit('update:modelValue', [])
      selectedItem.value = null
    }
  }
}
const setNewItem = (value: string) => {
  newItem.value = value
}
defineExpose({
  setNewItem,
})
</script>

<template>
  <div class="m-list-box">
    <div class="m-list-box__inner">
      <Input v-if="!disabled" v-model="newItem" placeholder="00000000" style="width: 90px" />
      <Input v-else v-model="newItem" style="width: 90px" disabled />
    </div>
    <div class="m-list-box__inner">
      <Button type="info" :disabled="!newItem" size="small" @click="addItem">
        <Icon name="arrowRight" />
      </Button>
      <Button type="info" :disabled="!selectedItem" size="small" @click="removeItem">
        <Icon name="arrowLeft" />
      </Button>
    </div>
    <div class="m-list-box__inner">
      <ul class="m-list-box__list">
        <li
          v-for="i in modelValue"
          :key="i"
          :class="{ 'm-list-box__item--selected': i === selectedItem }"
          class="m-list-box__item"
          @click="handleSelectItem(i)"
        >
          {{ i }}
        </li>
      </ul>
    </div>
    <div class="m-list-box__inner">
      <Button type="info" size="small" :disabled="modelValue.length <= 0" @click="clearItems">
        クリア
      </Button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.m-list-box {
  display: flex;
  column-gap: 10px;

  &__inner {
    display: flex;

    &:nth-child(2) {
      flex-direction: column;
      margin-top: 4px;

      :deep(.el-button + .el-button) {
        margin-top: 10px;
        margin-left: 0;
      }
    }

    &:nth-child(4) {
      align-items: flex-end;
    }
  }

  &__list {
    width: 110px;
    height: 100px;
    padding: 0;
    margin: 0;
    overflow-y: auto;
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  &__item {
    padding: 4px 8px;
    font-size: 14px;
    list-style: none;

    &--selected {
      background-color: #e6f7ff;
    }
  }
}
</style>
