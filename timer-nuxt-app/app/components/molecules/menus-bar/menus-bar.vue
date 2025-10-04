<script setup lang="ts">
import { computed } from 'vue'

import { Divider } from '~/components/atoms'

import { MenuItemRecursive } from './_components'

export interface List {
  label: string
  onClick?: () => void
  list?: List[]
}

interface MenuItem {
  title: string
  onClick?: () => void
  list?: List[]
}

export type Menu = MenuItem[]

const props = defineProps<{
  menus: Menu[]
  height?: number
}>()

const menuHeight = computed(() => `${props.height ?? 24}px`)
</script>

<template>
  <el-menu
    :ellipsis="false"
    class="m-menu-bar"
    mode="horizontal"
    :style="{ height: menuHeight, '--el-menu-bg-color': 'transparent' }"
  >
    <template v-for="(menuGroup, groupIndex) in menus" :key="groupIndex">
      <template v-for="(menu, menuIndex) in menuGroup" :key="`${groupIndex}-${menu.title}`">
        <el-sub-menu v-if="menu.list?.length" :index="`${groupIndex}-${menuIndex}`">
          <template #title>{{ menu.title }}</template>
          <MenuItemRecursive
            v-for="(item, itemIndex) in menu.list"
            :key="`${groupIndex}-${menuIndex}-${itemIndex}`"
            :item="item"
            :index-prefix="`${groupIndex}-${menuIndex}-${itemIndex}`"
          />
        </el-sub-menu>

        <el-menu-item v-else :index="`${groupIndex}-${menuIndex}`" @click="menu.onClick">
          {{ menu.title }}
        </el-menu-item>
      </template>

      <Divider v-if="groupIndex !== menus.length - 1" direction="vertical" />
    </template>
  </el-menu>
</template>

<style lang="scss" scoped>
.m-menu-bar {
  padding: 0 16px;
  border: unset;

  :deep(.el-sub-menu__title:hover),
  :deep(.el-menu-item:hover),
  :deep(.el-menu-item.is-active),
  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    color: unset !important;
    background-color: unset !important;
  }

  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    padding: 4px 12px;
    color: inherit !important;
    border: unset;
  }

  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    border: unset;
  }

  :deep(.el-sub-menu__icon-arrow) {
    display: none;
  }
}
</style>
