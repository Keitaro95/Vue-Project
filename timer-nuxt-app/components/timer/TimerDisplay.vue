<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useEditStore } from '../stores/edit'
import { useTimerStore } from '../stores/timer'
import Toast from '../components/Toast.vue'

const props = defineProps<{
    seconds: number
    onSetSeconds?: (s: number) => void
}>()

const edit = useEditStore()
const timer = useTimerStore()
const inputRef = ref<HTMLInputElement | null>(null)
const showToast = ref(false)


const formatted = computed(() => {
    const m = Math.floor(props.seconds / 60).toString().padStart(2, '0')
    const s = (props.seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
})


// 編集モードに入った直後に input にフォーカス
watch(
    () => edit.isEditing,
    (val) => {
        if (val) {
            inputRef.value?.focus()
        }
    }
)

function startEdit() {
    if (props.onSetSeconds) {
    //editオブジェクトのstartEditメソッドを呼び出しています。引数にはprops.seconds（親から渡された秒数）を渡しています。
    // これにより、編集モードが開始され、現在の秒数が編集対象としてセットされます。
        edit.startEdit(props.seconds)
    }
}


function commit() {
    const num = parseInt(edit.inputValue, 10)
    if (isNaN(num) || num < 0) {
        alert('有効な数値を入力してください')
        return
    }
    props.onSetSeconds?.(num)
    edit.cancelEdit()
}

function cancel() {
    edit.cancelEdit()
}

watch(
    () => [timer.mode, props.seconds],
    ([mode, sec]) => {
        // カウントダウンモードで秒数が0になったらトーストを表示
        if (mode === 'down' && sec === 0 ) {
            showToast.value = true
        }
    }
)
</script>

<!-- 現在の秒数を「MM:SS」形式で表示し、クリックすることで編集モードに切り替えます。編集状態は Pinia の edit ストアと連動しており、Enter キーで確定、Esc またはフォーカスアウトでキャンセルします。カウントダウンモードで 0 に到達するとトーストを表示します。 -->

<template>
  <div class="text-7xl font-mono text-center my-4">
    <input
    
        v-if="edit.isEditing && !!onSetSeconds"
        ref="inputRef"
        v-model="edit.inputValue"
        type="number"
        min="0"
        class="w-32 text-center border-b-2 outline-none"
        :placeholder="formatted"
        @keydown.enter.prevent="commit"
        @keydown.esc.prevent="cancel"
        @blur="commit"
        >
        <span v-else @click="startEdit">{{ formatted }}</span>
        <Toast v-if="showToast" message="Finish!" @on-close="showToast = false" />
  </div>
</template>

