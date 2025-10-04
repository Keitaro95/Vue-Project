<!-- components/molecules/MenuItemRecursive.vue -->
<script setup lang="ts">
import type { List } from '../menus-bar.vue' // or types.ts if shared

defineProps<{
  item: List
  indexPrefix: string
}>()
</script>

<template>
  <el-sub-menu v-if="item.list" :index="`${indexPrefix}`">
    <template #title>{{ item.label }}</template>
    <template v-for="(child, idx) in item.list" :key="`${indexPrefix}-${idx}`">
      <MenuItemRecursive v-if="child.list" :item="child" :index-prefix="`${indexPrefix}-${idx}`" />
      <el-menu-item v-else :index="`${indexPrefix}-${idx}`" @click="child.onClick">
        {{ child.label }}
      </el-menu-item>
    </template>
  </el-sub-menu>

  <el-menu-item v-else :index="`${indexPrefix}`" @click="item.onClick">
    {{ item.label }}
  </el-menu-item>
</template>
