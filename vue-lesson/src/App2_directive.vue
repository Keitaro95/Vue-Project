<script setup>
import { ref } from 'vue';
const count = ref(2)
const count2 = ref(4)

// templateで使う変数定数は関数屋敷の中にあると使えない
// if (true) {
//     const count = ref(2)
// }
// function func() {
//     const count2 = ref(4)
// }

const message = ref('<h1>Hello</h1>')
const vueURL = ref('https://vuejs.org')
const vueId = ref('vue-link')


</script>

<template>
    <!-- <div>{{ count + count2 }}</div>
    <div>{{ count > 3 ? 'Yes' : 'No' }}</div> -->
    <!-- 文は書けない -->
    <!-- <div>{{ if (true) {}}}</div> -->

    <!-- ディレクティブ -->
    <div>{{ count }}</div>
    <div v-text="count"></div>

    <!-- htmlコードの内容でXSS攻撃にあうリスクあり -->
    <div v-html="message"></div>

    <!-- 属性値を参照するために使う v-bind -->
    <a v-bind:id="vueId" v-bind:href="vueURL">Vue.js1</a>
    <br>
    <!-- 複数属性にv-bind -->
    <a v-bind="{id: vueId, href: vueURL}">Vue.js2</a>
    <br>
    <a :id="vueId" :href="vueURL">Vue.js3</a>
    <br>
    <!-- 属性ごと消える -->
    <a :id="undefined" :href="null">Vue.js4</a>
    <br>
    <!-- 真偽値判定にfalse加えたので表示される-->
    <button :disabled="false">button</button>
    <button :disabled="NaN">button</button>
    <button :disabled="0">button</button>
    <button :disabled="''">button</button>

</template>

