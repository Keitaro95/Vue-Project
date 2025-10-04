<script lang="ts">
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bottom,
  Check,
  CircleCheck,
  CircleClose,
  Clock,
  Close,
  CopyDocument,
  DArrowLeft,
  DArrowRight,
  Delete,
  Document,
  DocumentAdd,
  DocumentChecked,
  Download,
  Edit,
  EditPen,
  Hide,
  Key,
  Monitor,
  Notebook,
  Printer,
  Reading,
  RefreshLeft,
  Search,
  Setting,
  Share,
  SwitchButton,
  Top,
  Upload,
} from '@element-plus/icons-vue'

export const iconMap = {
  search: Search,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowDown: ArrowDown,
  dArrowLeft: DArrowLeft,
  dArrowRight: DArrowRight,
  check: Check,
  close: Close,
  circleCheck: CircleCheck,
  copyDocument: CopyDocument,
  document: Document,
  documentAdd: DocumentAdd,
  editPen: EditPen,
  edit: Edit,
  monitor: Monitor,
  reading: Reading,
  delete: Delete,
  documentChecked: DocumentChecked,
  hide: Hide,
  switchButton: SwitchButton,
  download: Download,
  upload: Upload,
  top: Top,
  bottom: Bottom,
  printer: Printer,
  share: Share,
  refreshLeft: RefreshLeft,
  notebook: Notebook,
  circleClose: CircleClose,
  clock: Clock,
  key: Key,
  setting: Setting,
}
</script>
<script lang="ts" setup>
export type IconName = keyof typeof iconMap

// Docs: https://element-plus.org/en-US/component/icon.html
type Props = {
  name: IconName
  size?: number | 'small' | 'default' | 'large'
  color?: string
}
const props = defineProps<Props>()

const icon = computed(() => iconMap[props.name])
</script>

<template>
  <el-icon class="a-icon" :size="props.size" :color="props.color">
    <component :is="icon" />
  </el-icon>
</template>
