<script lang="ts" setup>
import type { TagProps } from 'element-plus'

type Props = Pick<TagProps, 'size' | 'type' | 'effect'>
withDefaults(defineProps<Props>(), {
  type: 'info', // デフォルト値を指定
  effect: 'plain',
})
</script>

<template>
  <el-tag class="a-tag" :size="size" :type="type" :effect="effect">
    <slot />
  </el-tag>
</template>
