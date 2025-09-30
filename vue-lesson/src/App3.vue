<script setup>
import { ref } from 'vue';
const count = ref(0)

function countUp(event) {
    console.log(event)
    count.value = event.clientX
    // count.value++
}

function countUp2(event, times) {
    // count.value = event.clientX * times
    count.value += times
}


const eventName = 'keyup'

</script>

<template>
    <p>{{ count }}</p>
    <!-- DOMで働くv-on -->
    <!-- インライン記法で書く -->
    <button v-on:click="count++">button</button>
    <button @click="count++">button</button>
    <button @click="count = $event.clientX">buttonX</button>
    <!-- メソッドハンドラ：関数をかく -->
    <button @click="countUp">button</button>
    <br>
    <button @click="countUp2($event, 5)">button2</button>

    <h1>イベント修飾子Section</h1>
    <!-- preventDefault：デフォルトの挙動を防ぐ -->
    <button @click="$event.preventDefault()">button</button>
    <!-- stopPropagation：伝播を防ぐ-->
    <button @click="$event.stopPropagation()">button</button>

    <p>{{ count }}</p>
    <div @click="count++">
        <!-- この中のクリックは親に伝播しない。 -->
        <!-- <button @click="$event.stopPropagation()">button</button> -->
        <button @click.stop="count = 30">button</button>
    </div>
    <a href="https://vuejs.org" @click.prevent="">Vue.js</a>
    <!-- 両方働く -->
    <a href="https://vuejs.org" @click.prevent.stop>Vue.js</a>


    <h1>Section: キーボードイベント key修飾子</h1>
    <p>{{ count }}</p>
    <input type="text" @keyup.space.delete="count++">
    <input type="text" @[eventName].space.delete="count++"></input>
</template>