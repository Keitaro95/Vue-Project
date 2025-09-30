<template>
  <button 
    class="px-4 py-2 rounded text-white font-medium"
    :class="disabled ? 'bg-gray-400 cursor-not-allowed' : 'hover:bg-blue-700'" 
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
// props は「親→子」のデータのみ
const props = defineProps<{
  disabled?: boolean
}>()

// emit は「子→親」のイベント通知
// Vueのemitは、子コンポーネントから親コンポーネントへイベント通知を行う仕組みです。
// 例えばボタンが押された時など、子側で何か処理が発生した際に、親へ「イベントが起きた」と伝えるために使います。

// データの流れは「子→親」の一方通行です。
// 親は子コンポーネントのイベントを受け取り、必要な処理を実行できます。
// この機能により、コンポーネント間の疎結合な通信が可能になります。
const emit = defineEmits<{
  (e: 'click'): void
}>()

function handleClick() {
  // 無効状態なら何もしない
  if (props.disabled) return
  
  // 親にクリックイベントを通知
  emit('click')
}
</script>
