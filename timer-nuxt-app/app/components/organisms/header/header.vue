<script setup lang="ts">
import { type Menu, MenusBar } from '~/components/molecules'
import type { User } from '~/types'

interface Props {
  title?: string
  myself?: User
}

const props = defineProps<Props>()

const menus: Menu[] = [
  [
    {
      title: props?.myself?.name ?? '',
    },
  ],
]

defineEmits<{
  click: []
}>()
</script>

<template>
  <header class="o-header">
    <div class="o-header__wrapper">
      <div class="o-header__wrapper__title">
        <Label class="o-header__logo" :font-size="24" color="white" @click="$emit('click')"
          >DW-JOY</Label
        >
        <el-divider v-if="title" direction="vertical" />
        <Label v-if="title" :font-size="16" color="white">{{ title }}</Label>
      </div>

      <MenusBar :menus="menus" />
    </div>
    <MainNavigationBar />
  </header>
</template>

<style lang="scss" scoped>
.o-header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  background-color: #fff;
  border-bottom: 1px solid #ddd;

  &__wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    color: white;
    background-color: #001a78;

    &__title {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: flex-start;

      .o-header__logo {
        cursor: pointer;
      }
    }
  }
}
</style>
