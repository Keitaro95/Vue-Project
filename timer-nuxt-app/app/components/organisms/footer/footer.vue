<template>
  <div class="o-footer-wrapper">
    <div class="o-footer-wrapper__container">
      <span>（株）アートプレスト</span>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.o-footer-wrapper {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 100;
  display: flex;
  justify-content: flex-end;
  width: 100%;
  color: white;
  background-color: #001a78;

  &__container {
    padding: 4px 12px;
    text-align: right;
  }
}
</style>
