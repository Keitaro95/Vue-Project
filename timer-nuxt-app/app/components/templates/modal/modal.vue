<script lang="ts" setup>
// Docs: https://element-plus.org/en-US/component/dialog.html
// TODO: ボタンなどは共通コンポーネントの置き換える
// TODO: スタイルは共通化のタイミングでほぼなくなる想定

import type { DialogBeforeCloseFn } from 'element-plus'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  width: {
    type: String,
    default: '',
  },
  /**
   * closeOnClickModalは背景クリックでモーダルが閉じないようにするProps
   * 入力系などで使うとUX良さそう
   */
  closeOnClickModal: {
    type: Boolean,
    default: true,
  },
  showFooter: {
    type: Boolean,
    default: true,
  },
  printButtonText: {
    type: String,
    default: '印刷',
  },
  syncButtonText: {
    type: String,
    default: '担当同期',
  },
  csvButtonText: {
    type: String,
    default: 'CSV',
  },
  saveButtonText: {
    type: String,
    default: '選択',
  },
  closeButtonText: {
    type: String,
    default: '閉じる',
  },
  beforeClose: {
    type: Function as PropType<DialogBeforeCloseFn>,
    default: () => {},
  },
  lockScroll: {
    type: Boolean,
    default: true,
  },
  isShowPrint: {
    type: Boolean,
    default: false,
  },
  isShowSync: {
    type: Boolean,
    default: false,
  },
  // TODO: defaultをfalseにする
  isShowCsv: {
    type: Boolean,
    default: true,
  },
  isShowSave: {
    type: Boolean,
    default: true,
  },
  isShowClose: {
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits<{
  print: []
  sync: []
  csv: []
  save: []
  close: []
}>()
const style = ref({
  width: props.width,
})

const print = () => emit('print')
const sync = () => emit('sync')
const csv = () => emit('csv')
const save = () => emit('save')
const close = () => emit('close')
</script>

<template>
  <el-dialog
    class="o-modal"
    :title="title"
    :style="style"
    :close-on-click-modal="closeOnClickModal ?? true"
    :before-close="beforeClose"
    :lock-scroll="lockScroll"
    align-center
  >
    <template #header>
      <slot name="header" />
    </template>

    <template #default>
      <slot />
    </template>

    <template #footer>
      <div v-if="showFooter" class="o-modal__footer">
        <div class="o-modal__footer__container">
          <Button v-if="isShowPrint" type="info" size="small" @click="print">{{
            printButtonText
          }}</Button>
          <Button v-if="isShowSync" type="info" size="small" @click="sync">{{
            syncButtonText
          }}</Button>
        </div>
        <div class="o-modal__footer__container">
          <Button v-if="isShowCsv" type="info" icon="document" size="small" @click="csv">{{
            csvButtonText
          }}</Button>
          <Button v-if="isShowSave" type="success" icon="check" size="small" @click="save">{{
            saveButtonText
          }}</Button>
          <Button v-if="isShowClose" type="danger" icon="close" size="small" @click="close">{{
            closeButtonText
          }}</Button>
        </div>
      </div>
      <template v-else>
        <slot name="footer" />
      </template>
    </template>
  </el-dialog>
</template>

<style lang="scss">
.o-modal {
  max-height: 648px;
  padding: 12px;

  .el-dialog {
    &__header {
      padding-bottom: 12px;
      border-bottom: 1px solid #ddd;
    }

    &__title {
      font-size: 16px;
      font-weight: bold;
    }

    &__headerbtn {
      font-size: 20px;
    }

    &__body {
      max-height: 520px;
      margin: 12px 0;
    }
  }

  .el-overlay-dialog {
    padding: 12px;
  }
}

.o-modal__footer {
  display: flex;
  column-gap: 12px;
  justify-content: space-between;

  &__container {
    display: flex;
    column-gap: 4px;

    .el-button + .el-button {
      margin-left: 0;
    }

    .el-button {
      display: flex;
      column-gap: 4px;
      align-items: center;
      padding: 0 15px;

      & > [class*='el-icon'] + span {
        margin-left: 0;
      }

      &.el-button--small {
        padding: 0 11px;
      }
    }
  }
}
</style>
