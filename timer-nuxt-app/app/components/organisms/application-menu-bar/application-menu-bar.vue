<script lang="ts" setup>
import { INPUT_PROJECT_APPLICATION_MENU_LIST } from '~/assets/constants/application-menu-list'
import { Label } from '~/components/atoms'
</script>

<template>
  <el-menu class="o-application-menu-bar" mode="horizontal">
    <el-sub-menu
      v-for="item in INPUT_PROJECT_APPLICATION_MENU_LIST"
      :key="item.id"
      class="o-application-menu-bar__sub-menu"
      :index="item.id"
    >
      <template #title>
        <Label color="dark-grey" :font-size="14">{{ item.title }}</Label>
      </template>
      <el-menu-item v-for="subItem in item.subItems" :key="subItem.id" :index="subItem.id">
        <Label color="dark-grey" :font-size="14">{{ subItem.label }}</Label>
      </el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>

<style lang="scss" scoped>
.o-application-menu-bar {
  gap: 12px;
  align-items: center;
  height: 28px;
  padding: 0 4px;

  &__sub-menu {
    height: unset;
    padding: 4px 8px;

    :deep(.el-sub-menu__title) {
      height: unset;
      padding: 0;
    }

    :deep(.el-sub-menu__icon-arrow) {
      display: none;
    }
  }
}
</style>
