<script setup>
import { ref, reactive } from 'vue';

const userName = 'Keitaro'
const title = ref('Vue.js Course')

// ref関数適用でreactivity(相互作用性)があるオブジェクトになる: reactiveなオブジェクト
let price = ref(9.99)

function increment() {
  // price += 1
  // valueの要素に対して行う
  price.value += 1
  instructor.age += 1
  instructor.bio = 'hi'
  instructor.sns.x = 'I have no X account.'
  instructor.email = 'info@examle.com'
  // emailにあるrefオブジェクトそのものを書き換えたいときはこうする
  instructor.email = ref('info@examle.com')
  console.log(price.value)
}

// 厳密にはref関数は JSのgetter, setterを使っている
const info = ref({
  students: 1000,
  rating: 4
})
// オブジェクトはreactiveになっている。reactive関数と同じProxy関数を使っている
console.log(info.value.students)

// 厳密にはreactive関数はJSのProxy関数を使っている
// オブジェクトをリアクティブにする
const instructor = reactive({
  name: 'Kei',
  age: 25,
  sns: {
    x: '@ksasakibiz',
    youtube: '@it-biz',
    children: {
      a: 'a',
      b: 'b'
    }
  },
  email: ref('skeisky21@gmail.com')
})

// 新しいプロパティを追加してみる
instructor.bio = 'hello'

console.log(instructor.age)
console.log(instructor.sns)
// refオブジェクトなので.valueが必要な気がするが、いらない
// なぜならvueはreactiveオブジェクトのプロパティにアクセスするときは、いつもそれがrefオブジェクトかどうかを判断するから。
// この場合はrefオブジェクトなのでデフォルトでvalue要素が表示される
console.log(instructor.email)


// 配列に対しては.valueで値を取り出すこと必要
const items = reactive([ref(1), ref(2), ref(3), 4])
items.reverse()
console.log(items[0].value)

// オブジェクトの中にあるrefオブジェクトには.value必要
// vueは先頭にあるオブジェクトで判定する
// 先頭にあるオブジェクトそのものがrefオブジェクトだったらvalueを自動でつける
// しかし先頭にあるオブジェクトにrefがついていなければrefオブジェクトではない
// refオブジェクトでないものにはvalueをつける必要がある
const courseInfo = {
  sections: ref(10),
  language: ref('Japanese')
}
// refオブジェクトがついたsectionsを取ってくる
const sections = courseInfo.sections
console.log(courseInfo.sections.value)


</script>

<!-- この部分は必ず必要 -->
<template>
  <h1>TITLE: {{ title }}</h1>
  <!-- 変数はreactiveにすることで再びレンダリング：reactivityになる -->
  <!-- refにしたオブジェクトはデフォルトでvalue要素が表示される -->
  <h2>price: ${{ price - 1 }}</h2>
  <h2>Students: {{ info.students }}</h2>
  <!-- reactiveオブジェクト -->
  <h2>Instructor age : {{ instructor.age }}</h2>
  <h2>Instructor bio: {{ instructor.bio }}</h2>
  <h2>Instructor sns X: {{ instructor.sns.x }}</h2>
  <h2>Instructor sns X: {{ instructor.email }}</h2>
  <!-- 先頭にあるcourseInfoにrefがついていないのでvalueをつける必要がある -->
  <h2>Course Info Sections: {{ courseInfo.sections.value }}</h2>
  <!-- そのまま使える -->
  <h2>Course Info Sections: {{ sections }}</h2>
  <div>Hi! I am {{ userName }}</div>
  <button @click="increment">button</button>
</template>

<style>
h1 {
  color: red;
}
</style>