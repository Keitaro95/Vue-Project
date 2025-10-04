<script lang="ts" setup>
export type ActionBarOptions = {
  isShowNew?: boolean
  isShowCsv?: boolean
  isShowText?: boolean
  isShowExcel?: boolean
  isShowDelete?: boolean
  isShowPrint?: boolean
  isShowView?: boolean
  isShowCancel?: boolean
  isShowDisplay?: boolean
  isShowClientApplicationNoSearch?: boolean
  isShowClientSearch?: boolean
  isShowClose?: boolean
  isShowManual?: boolean
  isShowPostMFZ?: boolean
  isShowBulkMFZ?: boolean
  isShowFirst?: boolean
  isShowPrev?: boolean
  isShowNext?: boolean
  isShowLast?: boolean
  isShowSave?: boolean
  isShowSearch?: boolean
  isShowCopy?: boolean
  isShowRestart?: boolean
  isShowInvoiceLoad?: boolean
  isShowAbort?: boolean
  isDisabledNew?: boolean
  isDisabledCsv?: boolean
  isDisabledText?: boolean
  isDisabledExcel?: boolean
  isDisabledDelete?: boolean
  isDisabledPrint?: boolean
  isDisabledView?: boolean
  isDisabledCancel?: boolean
  isDisabledDisplay?: boolean
  isDisabledClientApplicationNoSearch?: boolean
  isDisabledClientSearch?: boolean
  isDisabledClose?: boolean
  isDisabledManual?: boolean
  isDisabledPostMFZ?: boolean
  isDisabledBulkMFZ?: boolean
  isDisabledFirst?: boolean
  isDisabledPrev?: boolean
  isDisabledNext?: boolean
  isDisabledLast?: boolean
  isDisabledSave?: boolean
  isDisabledSearch?: boolean
  isDisabledCopy?: boolean
  isDisabledRestart?: boolean
  isDisabledInvoiceLoad?: boolean
  isDisabledAbort?: boolean
  textLabel?: string
  onNewClick?: () => void
  onCsvClick?: () => void
  onTextClick?: () => void
  onExcelClick?: () => void
  onDeleteClick?: () => void
  onPrintClick?: () => void
  onViewClick?: () => void
  onCancelClick?: () => void
  onDisplayClick?: () => void
  onClientApplicationNoSearchClick?: () => void
  onClientSearchClick?: () => void
  onCloseClick?: () => void
  onManualClick?: () => void
  onPostMFZClick?: () => void
  onBulkMFZClick?: () => void
  onFirstClick?: () => void
  onPrevClick?: () => void
  onNextClick?: () => void
  onLastClick?: () => void
  onSaveClick?: () => void
  onSearchClick?: () => void
  onCopyClick?: () => void
  onRestartClick?: () => void
  onInvoiceLoadClick?: () => void
  onAbortClick?: () => void
}

const defaultOptions: ActionBarOptions = {
  isShowNew: true,
  isShowCsv: true,
  isShowText: false,
  isShowExcel: true,
  isShowDelete: true,
  isShowPrint: true,
  isShowView: true,
  isShowCancel: true,
  isShowDisplay: true,
  isShowClientApplicationNoSearch: false,
  isShowClientSearch: false,
  isShowClose: true,
  isShowManual: true,
  isShowPostMFZ: false,
  isShowBulkMFZ: false,
  isShowFirst: true,
  isShowPrev: true,
  isShowNext: true,
  isShowLast: true,
  isShowSave: true,
  isShowSearch: false,
  isShowCopy: false,
  isShowRestart: false,
  isShowInvoiceLoad: false,
}
const props = defineProps<{ options?: ActionBarOptions }>()
const o = computed(() => ({ ...defaultOptions, ...props.options }))

const group1Visible = computed(() =>
  [
    o.value.isShowNew,
    o.value.isShowSave,
    o.value.isShowCsv,
    o.value.isShowExcel,
    o.value.isShowDelete,
  ].some((flag) => flag === true)
)

const group2Visible = computed(() =>
  [
    o.value.isShowPrint,
    o.value.isShowView,
    o.value.isShowCancel,
    o.value.isShowSearch,
    o.value.isShowCopy,
    o.value.isShowDisplay,
    o.value.isShowClientApplicationNoSearch,
    o.value.isShowClientSearch,
    o.value.isShowClose,
  ].some((flag) => flag === true)
)

const group3Visible = computed(() =>
  [o.value.isShowManual, o.value.isShowPostMFZ, o.value.isShowBulkMFZ].some((flag) => flag === true)
)

const group4Visible = computed(() =>
  [
    o.value.isShowFirst,
    o.value.isShowPrev,
    o.value.isShowNext,
    o.value.isShowLast,
    o.value.isShowRestart,
    o.value.isShowInvoiceLoad,
    o.value.isShowAbort,
  ].some((flag) => flag === true)
)

const isShowSeparator12 = computed(() => group1Visible.value && group2Visible.value)
const isShowSeparator23 = computed(() => group2Visible.value && group3Visible.value)
const isShowSeparator34 = computed(() => group3Visible.value && group4Visible.value)
</script>

<template>
  <div class="o-action-bar">
    <ActionButton
      v-if="o.isShowNew"
      icon="documentAdd"
      label="新規"
      :disabled="o.isDisabledNew"
      @click="o.onNewClick"
    />
    <ActionButton
      v-if="o.isShowSave"
      icon="circleCheck"
      label="保存"
      :disabled="o.isDisabledSave"
      @click="o.onSaveClick"
    />
    <ActionButton
      v-if="o.isShowCsv"
      icon="download"
      label="CSV"
      :disabled="o.isDisabledCsv"
      @click="o.onCsvClick"
    />
    <ActionButton
      v-if="o.isShowText"
      icon="download"
      :label="o.textLabel ?? 'Text'"
      :disabled="o.isDisabledText"
      @click="o.onTextClick"
    />
    <ActionButton
      v-if="o.isShowExcel"
      icon="download"
      label="EXCEL"
      :disabled="o.isDisabledExcel"
      @click="o.onExcelClick"
    />
    <ActionButton
      v-if="o.isShowDelete"
      icon="delete"
      label="削除"
      :disabled="o.isDisabledDelete"
      @click="o.onDeleteClick"
    />

    <div v-if="isShowSeparator12" class="o-action-bar__separator" />

    <ActionButton
      v-if="o.isShowPrint"
      icon="printer"
      label="印刷"
      :disabled="o.isDisabledPrint"
      @click="o.onPrintClick"
    />
    <ActionButton
      v-if="o.isShowView"
      icon="documentChecked"
      label="ﾋﾞｭｰ"
      :disabled="o.isDisabledView"
      @click="o.onViewClick"
    />
    <ActionButton
      v-if="o.isShowCancel"
      icon="close"
      label="取消"
      :disabled="o.isDisabledCancel"
      @click="o.onCancelClick"
    />
    <ActionButton
      v-if="o.isShowSearch"
      icon="search"
      label="検索"
      :disabled="o.isDisabledSearch"
      @click="o.onSearchClick"
    />
    <ActionButton
      v-if="o.isShowCopy"
      icon="copyDocument"
      label="複製"
      :disabled="o.isDisabledCopy"
      @click="o.onCopyClick"
    />
    <ActionButton
      v-if="o.isShowClientApplicationNoSearch"
      icon="search"
      label="申請No."
      :disabled="o.isDisabledClientApplicationNoSearch"
      @click="o.onClientApplicationNoSearchClick"
    />
    <ActionButton
      v-if="o.isShowClientSearch"
      icon="search"
      label="取引先"
      :disabled="o.isDisabledClientSearch"
      @click="o.onClientSearchClick"
    />
    <ActionButton
      v-if="o.isShowDisplay"
      icon="monitor"
      label="表示"
      :disabled="o.isDisabledDisplay"
      @click="o.onDisplayClick"
    />
    <ActionButton
      v-if="o.isShowClose"
      icon="switchButton"
      label="終了"
      :disabled="o.isDisabledClose"
      @click="o.onCloseClick"
    />

    <div v-if="isShowSeparator23" class="o-action-bar__separator" />

    <ActionButton
      v-if="o.isShowManual"
      icon="reading"
      label="ﾏﾆｭｱﾙ"
      :disabled="o.isDisabledManual"
      @click="o.onManualClick"
    />

    <ActionButton
      v-if="o.isShowPostMFZ"
      icon="share"
      label="MFZ"
      :disabled="o.isDisabledPostMFZ"
      @click="o.onPostMFZClick"
    />

    <ActionButton
      v-if="o.isShowBulkMFZ"
      icon="share"
      label="一括処理"
      :disabled="o.isDisabledBulkMFZ"
      @click="o.onBulkMFZClick"
    />

    <div v-if="isShowSeparator34" class="o-action-bar__separator" />

    <ActionButton
      v-if="o.isShowFirst"
      icon="dArrowLeft"
      label="先頭"
      :disabled="o.isDisabledFirst"
      @click="o.onFirstClick"
    />
    <ActionButton
      v-if="o.isShowPrev"
      icon="arrowLeft"
      label="前"
      :disabled="o.isDisabledPrev"
      @click="o.onPrevClick"
    />
    <ActionButton
      v-if="o.isShowNext"
      icon="arrowRight"
      label="次"
      :disabled="o.isDisabledNext"
      @click="o.onNextClick"
    />
    <ActionButton
      v-if="o.isShowLast"
      icon="dArrowRight"
      label="最後"
      :disabled="o.isDisabledLast"
      @click="o.onLastClick"
    />
    <ActionButton
      v-if="o.isShowRestart"
      icon="refreshLeft"
      label="やり直す"
      :disabled="o.isDisabledRestart"
      @click="o.onRestartClick"
    />
    <ActionButton
      v-if="o.isShowInvoiceLoad"
      icon="notebook"
      label="請求依頼No.読込"
      :disabled="o.isDisabledInvoiceLoad"
      @click="o.onInvoiceLoadClick"
    />
    <ActionButton
      v-if="o.isShowAbort"
      icon="circleClose"
      label="中止"
      :disabled="o.isDisabledAbort"
      @click="o.onAbortClick"
    />
  </div>
</template>

<style lang="scss" scoped>
.o-action-bar {
  display: flex;
  column-gap: 8px;
  align-items: center;
  justify-content: start;
  padding: 4px 12px;
  background-color: #fff;

  &__separator {
    width: 1px;
    height: 40px;
    background-color: #ddd;
  }
}
</style>
