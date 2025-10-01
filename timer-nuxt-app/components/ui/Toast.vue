<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
    message: string
    duration?: number
    onClose?: () => void
}>()
// ref(true) とすると、true という値を持つリアクティブな変数が作られます。booleanな変数を定義した
const isVisible = ref(true)

onMounted(() => {
    // 指定した時間（props.duration。未指定なら 3000ms = 3秒）後に以下の処理を実行します。
    const timer = setTimeout(() => {

        isVisible.value = false
        // onClose が存在する場合のみ呼び出す
        props.onClose?.()
        // props.duration ?? 3000 は、duration が未指定の場合に 3000ms を使う
    }, props.duration ?? 3000)

    // コンポーネントがアンマウント（非表示）されるときに、タイマーをクリア
    onUnmounted(() => clearTimeout(timer))
})
</script>



<template>
    <!-- 直下にあるhtmlタグを <body>直下にテレポートする -->
    <teleport to="body">
        <!-- v-ifはrefオブジェクトがtrueの時だけ表示される -->
        <div
        v-if="isVisible"
        class="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-2 rounded shadow-md animate-fade">
        {{ message }}
    </div>
    </teleport>
</template>



<style>
@keyframes fade {
  0% { opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { opacity: 0; }
}
.animate-fade {
  animation: fade 3s forwards;
}
</style>
