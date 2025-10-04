<script lang="ts" setup>
// Docs: https://vxetable.cn/#/demo/list

import { reactive, ref, watch } from 'vue'

import type { VxeGridEvents, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface Props {
  // TODO: 暫定的にanyを使用。型を定義して修正する。
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any[]
  columns?: VxeGridProps['columns']
  loading?: boolean
  height?: string | number
  editRules?: VxeGridProps['editRules']
  // TODO: 暫定的にanyを使用。型を定義して修正する。
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeMethod?: (params: { row: any; column: any }) => boolean
  // セルに適用するCSSクラス名を決める関数
  cellClassName?: VxeGridProps['cellClassName']
  menuConfig?: VxeGridProps['menuConfig']
  headerBgColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
  columns: () => [],
  loading: false,
  height: 'auto',
  editRules: () => ({}),
  activeMethod: undefined,
  cellClassName: '',
  menuConfig: () => ({}),
  headerBgColor: '#d6e5f7',
})

const emit = defineEmits<{
  // TODO: 暫定的にanyを使用。型を定義して修正する。
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (e: 'cell-updated', payload: { row: any; rowIndex: number; column: any }): void
  // TODO: 暫定的にanyを使用。型を定義して修正する。
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (e: 'menu-click' | 'drag-sort' | 'cell-click', params: any): void
}>()

const gridRef = ref<VxeGridInstance>()

const gridOptions = reactive<VxeGridProps>({
  loading: props.loading,
  height: props.height,
  columns: props.columns,
  data: props.data,
  editRules: props.editRules,
  cellClassName: props.cellClassName,
  menuConfig: props.menuConfig,
  border: true,
  stripe: false,
  autoResize: true,
  showOverflow: 'title',
  columnConfig: {
    resizable: true,
  },
  cellConfig: {
    height: 24,
  },
  editConfig: {
    trigger: 'dblclick',
    mode: 'cell',
    showStatus: true,
    showIcon: false,
    beforeEditMethod: props.activeMethod,
  },
  mouseConfig: {
    selected: true,
  },
  validConfig: {
    message: null,
  },
  tooltipConfig: {
    enterable: false,
  },
  keyboardConfig: {
    isArrow: true,
    isDel: true,
    isEnter: true,
    isTab: true,
    isEdit: true,
    isClip: true,
    isChecked: true,
  },
})

watch(
  () => props.data,
  (newData) => {
    gridRef.value?.loadData(newData)
  }
)
watch(
  () => props.columns,
  (newColumns) => {
    gridRef.value?.loadColumn(newColumns)
  }
)
watch(
  () => props.loading,
  (newLoading) => {
    gridOptions.loading = newLoading
  }
)
watch(
  () => props.activeMethod,
  (newMethod) => {
    if (gridOptions.editConfig) gridOptions.editConfig.beforeEditMethod = newMethod
  }
)
watch(
  () => props.cellClassName,
  (newClassName) => {
    gridOptions.cellClassName = newClassName
  }
)
watch(
  () => props.menuConfig,
  (newConfig) => {
    gridOptions.menuConfig = newConfig
  }
)
watch(
  () => props.height,
  (newHeight) => {
    gridOptions.height = newHeight
  }
)

const handleEditClosed: VxeGridEvents.EditClosed = (params) => {
  emit('cell-updated', params)
}

// TODO: 暫定的にanyを使用。型を定義して修正する。
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleMenuClick = (params: any) => {
  emit('menu-click', params)
}

// TODO: 暫定的にanyを使用。型を定義して修正する。
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleDragSort = (params: any) => {
  emit('drag-sort', params)
}

// TODO: 暫定的にanyを使用。型を定義して修正する。
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleCellClick = (params: any) => {
  emit('cell-click', params)
}

defineExpose({
  grid: gridRef,
  validate: () => gridRef.value?.validate(true),
  clearSort: () => gridRef.value?.clearSort(),
  getUpdateRecords: () => gridRef.value?.getUpdateRecords(),
})
</script>

<template>
  <div class="m-grid">
    <ClientOnly>
      <vxe-grid
        ref="gridRef"
        v-bind="gridOptions"
        keep-source
        @edit-closed="handleEditClosed"
        @menu-click="handleMenuClick"
        @drag-sort="handleDragSort"
        @cell-click="handleCellClick"
      >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
          <slot :name="slotName" v-bind="slotProps" />
        </template>
      </vxe-grid>
    </ClientOnly>
  </div>
</template>

<style lang="scss" scoped>
.m-grid {
  --vxe-ui-input-height-default: 20px;
  --vxe-ui-table-cell-padding-default: 2px 4px;

  :deep(.vxe-grid) {
    border-radius: 4px;
  }

  :deep(.vxe-header--column) {
    padding: 0 !important;
  }

  :deep(.vxe-table--header-inner-wrapper) {
    font-size: 12px;
    background-color: v-bind(headerBgColor);

    .vxe-cell {
      min-height: 24px !important;
      font-size: 12px;
    }
  }

  :deep(.vxe-header--column.is--padding .vxe-cell),
  :deep(.vxe-cell) {
    padding: 2px 4px;
    font-size: 12px;
  }

  :deep(.is-readonly) {
    color: #a0a0a0;
    background-color: #f5f5f5;
  }

  :deep(.seq-column) {
    font-weight: bold;
    color: #606266 !important;
    background-color: v-bind(headerBgColor);
  }

  :deep(.is-headline),
  :deep(.is-comment) {
    color: #16a34a;
  }

  :deep(.is-subtotal) {
    color: #1d4ed8;
  }

  :deep(.vxe-context-menu--link-prefix),
  :deep(.vxe-context-menu--link-suffix) {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
    overflow: hidden !important;
  }
}
</style>

<style lang="scss">
.vxe-table--context-menu-wrapper .vxe-context-menu--link-prefix,
.vxe-table--context-menu-wrapper .vxe-context-menu--link-suffix {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
  overflow: hidden !important;
}
</style>
