<script setup>
import { ref, computed } from 'vue'

const userInput = ref('')

const score = ref(0)

// computedはリアクティブにscore.valueにアクセス
// 値の変更は常に監視している。変更があれば関数が働く
// 関数とリアクティブな値(evaluation)を連携する仕組みと言える
// 注意点：副作用を及ぼさないように中身はシンプルにしておく
const evaluation1 = computed(() => {
    return score.value > 3 ? 'Good' : 'Bad'
})


function tmp() {
    return score.value > 3 ? 'Good' : 'Bad'
}

// reactive effect
// computed：computedは同期的に呼ばれた内部の関数の値の変化も監視してくれる
// watcher：
// template：値が更新されたら再レンダリングされる
const evaluation2 = computed(() => {
    return tmp()
})


// 関数のvalueが返ってくる
console.log(evaluation1.value)
</script>


<template>
    <p>{{ userInput }}</p>
    <input v-model="userInput" type="text">
    <button @click="userInput = 'hi'">button</button>

    <h1>Computed Section</h1>
    <!-- 値の変更ごとに関数が再レンダリングされるためメモリが省略できる -->
    <p>{{ score > 3 ? 'Good' : 'Bad' }}</p>
    <p>{{ evaluation1 }}</p>
    
    <!-- 関数呼び出しは非推奨。値の変更に関係なく闇雲に再レンダリングされるため。 -->
    <p>{{ tmp() }}</p>

    <p>{{ score }}</p>
    <button @click="score++">+1</button>
    <button @click="score--">-1</button>

</template>