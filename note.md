jest: 
https://note.com/happy_avocet7237/n/n8bb969a01ef5
https://typescriptbook.jp/tutorials/jest


https://chatgpt.com/c/68da2a14-88fc-832c-a9ee-8ccb2b27dace


reactive effect
computed：computedは同期的に呼ばれた内部の関数の値の変化も監視してくれる
watcher：
template：値が更新されたら再レンダリングされる



pages/index.vue が / に、pages/foo.vue が /foo に対応

自分のpageのid
<!-- pages/posts/[id].vue -->
<script setup lang="ts">
const route = useRoute()

// /posts/1 にアクセスした際、route.params.id は 1 になる
console.log(route.params.id)
</script>

特定のルートにナビゲートする前にコードを実行する為のミドルウェアを提供しています。
.global.ts：globalに働く
特定のpageで作用：definePageMeta({
  middleware: ['hello'], //middleware/hello.tsが作用
})

export default defineNuxtRouteMiddleware((to) => {
  // skip middleware on server (if (import.meta.client) { ... } でも同様)
  if (import.meta.server)
    return
こうすることでserverサイドでの挙動をスキップします。
return　nothingしています

  // some processing
  それ以外の時何かしら処理加えてます
  window.localStorage.setItem('key', 'value')
})


### ユニバーサルレンダリング
Nuxt が HTML をサーバー上で生成するために Vue.js のコードをサーバー上で実行し、その後ブラウザでも同じjsコードを実行する

利点
- パフォーマンス
サーバーサイドで HTML を生成し、それをブラウザが読み込むため、ブラウザ上で JavaScript によってコンテンツを生成するよりも高速です。
- 検索エンジン最適化 (SEO)
Web クローラはページのコンテンツを直接インデックスできるため、SEO に有利です。
欠点
- 開発の制約
サーバーサイドとクライアントサイドでシームレスに動作するコードを書くためにいくつかの制約があります。
- コスト
サーバーを必要とするため、サーバーの稼働コストがかかります。

### クライアントサイドレンダリング
クライアントサイドレンダリングでは、アプリケーションをブラウザ上でレンダリングします。
ブラウザが現在のインターフェイスを作成するための命令を含むすべての JavaScript コードをダウンロードして解析した後、HTML 要素を生成します。

### ハイブリッドレンダリング
Nuxt ではルートのルールを設定することにより、ルートごとに異なるキャッシュ ルールとレンダリングモードを選択することができます。

## API接続
### useAsyncData
静的なデータ取得。
サーバーからデータを取ってきて初期画面のレンダリングをする。

### useFetch 
は、コンポーネントのセットアップ関数でデータのフェッチを処理する最も簡単な方法です。

### $fetch 
動的なデータ取得。
ユーザーがPOST, PUTリクエストを押したら
送るようなリクエストを行うのに最適です。



emit は「子→親」のイベント通知
Vueのemitは、子コンポーネントから親コンポーネントへイベント通知を行う仕組みです。
例えばボタンが押された時など、子側で何か処理が発生した際に、親へ「イベントが起きた」と伝えるために使います。

データの流れは「子→親」の一方通行です。
親は子コンポーネントのイベントを受け取り、必要な処理を実行できます。
この機能により、コンポーネント間の疎結合な通信が可能になります。
const emit = defineEmits<{
  (e: 'click'): void
}>()

function handleClick() {
  無効状態なら何もしない
  if (props.disabled) return
  
  親にクリックイベントを通知
  emit('click')
}