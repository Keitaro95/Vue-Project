import { createApp } from "vue";

//default インポート
//実際はここでviteによってJSに変換されたものがimportされている
// import App from './App.vue';
// import App2 from './App2.vue';
// import App3 from './App3.vue';
// import App4 from './App4.vue';
import App5 from './App5_watch.vue';


// 単一コンポーネントを引数にとって、アプリをcreateする
// あくまでインターフェイスを作る挙動
// const app = createApp(App)
// const app2 = createApp(App2)
// const app3 = createApp(App3)
const app5 = createApp(App5)
// mountすることによってレンダリングされる
// マウント先はcssセレクタで決定する
// id appのdivタグの中に挿入することができる
// divタグの中は上書きされる
// app.mount('#app')
app5.mount('#app')

