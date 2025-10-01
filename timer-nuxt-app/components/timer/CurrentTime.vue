<!-- 現在時刻を表示するcomponent -->
<template>
  <div class="current-time">{{ time }}</div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref('--:--')

function update() {
    const now = new Date()
    const hh = now.getHours().toString().padStart(2, '0')
    const mm = now.getMinutes().toString().padStart(2, '0')
    time.value = `${hh}:${mm}`
}

// コンポーネントが マウント（画面に表示）された直後 に、指定した関数（コールバック）が実行されます。
onMounted(() => {
    update()
    const id = setInterval(update, 60 * 1000)
    onUnmounted(() => clearInterval(id))
})
</script>