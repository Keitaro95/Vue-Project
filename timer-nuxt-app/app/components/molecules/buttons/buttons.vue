<template>
  <div class="m-buttons">
    <slot />
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.m-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;

  :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}
</style>
