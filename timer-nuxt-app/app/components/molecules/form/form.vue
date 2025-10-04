<template>
  <client-only>
    <el-form class="m-form">
      <slot />
    </el-form>
  </client-only>
</template>

<style lang="scss" scoped>
.m-form.el-form {
  display: flex;
  flex-direction: column;
  row-gap: 8px;
  padding: 8px;
}
</style>
