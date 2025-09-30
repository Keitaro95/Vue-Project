<script setup>
import { ref, watch, watchEffect } from 'vue'
const count = ref(0)
const count1 = ref(0)
const count2 = ref(0)

// この中の更新差分を監視する
// 監視対象は値の変更と同期的に関数の実行が行われるもの
// 一回だけしか変更しないものとか
// そもそも書かれていないものには起こらない
watchEffect(() => {
    console.log('watchEffect')
    console.log(count.value)
    // count.value = "Hello"
})

// watch(監視対象, 実行したい関数)
// 監視対象の更新だけ監視する
watch(count, () => {
    console.log('watch')
})
// 更新前の古い値と新しい値を追うことができる
watch(count, (newVal, oldVal) => {
    console.log('watch')
    console.log('newVal', newVal)
    console.log('oldVal', oldVal)
})

// 第一引数には関数を指定することができる=watchEffectと同じ動き
// ただし第一引数を関数にした場合は、更新差分がなければ第二引数は実行されない
// しかし、第三引数にある指定をすると、watchEffectと同じように、イニシャライズでも第二引数も実行される
watch(() => {
        console.log("watch first argument")
        return count1.value
    }, (newVal, oldVal) => {
        console.log('watch')
        console.log('newVal', newVal)
        console.log('oldVal', oldVal)
    },
    {
        immediate: true
    }
)

// 第一引数が配列
watch(([count1, () => count2]), (newVal, oldVal) => {
    console.log('watch')
    console.log('newVal', newVal)
    console.log('oldVal', oldVal)
})
</script>


<template>
    <p>{{ count }}</p>
    <button @click="count++">+1</button>

</template>