# コーディング規約

本ドキュメントは、プロジェクトにおける TypeScript と Nuxt/Vue のコーディング規約を定めたものです。一貫性のあるコードで開発効率と保守性を高めることを目的とします。

- [コーディング規約](#コーディング規約)
  - [目的](#目的)
  - [具体例](#具体例)
    - [命名規則](#命名規則)
    - [型定義](#型定義)
    - [コーディングスタイル](#コーディングスタイル)
  - [FAQ](#faq)
  - [参考資料](#参考資料)

## **目的**

- 静的型付けのメリットを最大限に活かし、堅牢で保守性の高いコードベースを構築する。
- 命名規則やコーディングスタイルを統一し、コードの可読性を高め、チーム開発を円滑にする。
- 広く一般的に受け入れられているベストプラクティスを共有し、プロジェクト横断での一貫性を担保する。
- コードの可読性と保守性を高め、チーム開発を円滑にする。
- Nuxt3 と Composition API (`<script setup>`) のベストプラクティスを共有し、一貫性のあるコードベースを維持する。
- プロジェクト参加者が迷わずに実装を進められる、最低限かつ柔軟な共通ルールを定める。

## **具体例**

### **命名規則**

- **型、インターフェース、クラス、Enum**
  - 命名規則: `PascalCase`
  - 良い例: `interface UserProfile`
  - 悪い例: `interface userProfile`

- **変数、関数**
  - 命名規則: `camelCase`
  - 良い例: `const userName = ...`
  - 悪い例: `const user_name = ...`

- **定数（再代入されない値）**
  - 命名規則: `UPPER_SNAKE_CASE`
  - 良い例: `const MAX_CONNECTIONS = 10;`
  - 悪い例: `const maxConnections = 10;`

- **真偽値（boolean）**
  - 命名規則: `is`, `has`, `can`, `should` プレフィックス
  - 良い例: `const isVisible = true;`
  - 悪い例: `const visible = true;`

- **private なプロパティ/メソッド**
  - 命名規則: `_` プレフィックス（推奨）
  - 良い例: `private _calculate() { ... }`
  - 悪い例: `private calculate() { ... }`


**補足**

- インターフェース名に `I` プレフィックス（例: `IUser`）は付けません。
- 配列やリストなど、複数の要素を格納する変数には複数形（例: `users`）を、単一の要素を格納する変数には単数形（例: `user`）を使用します。
- ループカウンタ（`i`, `j`）や慣用的な短縮形（`v`（value）, `s`（string）, `o`（object）, `d`（data）, `p`（parameter）, `n`（number）, `e`（event））などを除き、意味の推測が困難な一文字の変数名は避けます。

### **型定義**

#### **interface と type の使い分け**

- `interface`: オブジェクトの構造を定義する場合に第一選択とします。拡張性（`extends`）があり、宣言のマージが可能です。
- `type`: プリミティブ型、ユニオン型、タプル型、または複雑な型（`utility types` を利用した型など）のエイリアスとして使用します。

```typescript
// 良い: オブジェクトの構造定義
interface User {
  id: number
  name: string
}

// 良い: ユニオン型の定義
type UserRole = 'admin' | 'editor' | 'viewer'
```

#### **any は原則使用しない**

- `any` は TypeScript の型チェックを無効にするため、使用を原則禁止します。
- 型が不明な場合は `unknown` を使用し、型ガード（`typeof` や `instanceof`）で型を特定してから扱います。

#### **readonly の活用**

- 変更されるべきでないプロパティや配列には `readonly` を付与し、イミュータブル（不変）な設計を心がけます。

### **コーディングスタイル**

#### **フォーマット**

- **セミコロン**: 原則として文末にセミコロンを付けません。
- **引用符**: 文字列は原則としてシングルクォート (`'`) を使用します。文字列内に変数を埋め込む場合はテンプレートリテラル (`` ` ``) を使用します。

#### **変数の宣言**

- 変数の宣言には `const` を第一選択とし、再代入が必要な場合にのみ `let` を使用します。`var` は使用しません。

#### **関数の定義**

- 関数やメソッドの引数、および返り値には、型推論が可能な場合でも明示的に型を注釈することを推奨します。

#### **モジュール**

- モジュールのインポート/エクスポートには ES Modules (`import`/`export`) を使用します。
- `export default` は、インポート時に名前が任意に変わってしまう可能性があるため、特別な理由がない限りは名前付きエクスポート (`export`) の利用を推奨します。

#### **非 null アサーション ! の回避**

- `!` (Non-null assertion operator) は、コンパイラに対して「この値は絶対に `null` や `undefined` ではない」と伝えるものですが、安全性を損なうため、極力使用を避けます。代わりに、`if` 文などによる null チェック（型ガード）を行います。

#### **コメント**

- `TODO`、`FIXME`、`NOTE` などのアノテーションコメントは、開発中の目印として必要に応じて使用します。
- コードの意図を補足するためのコメントは歓迎しますが、不要になったコメントは速やかに削除し、常にコードと一致する最新の状態を保ちます。

#### **基本的なスクリプト構文**

- コンポーネントのスクリプトは、原則として `<script setup lang="ts">` を使用します。

#### **推奨ツール**

- **ESLint**: `typescript-eslint` プラグインを導入し、コードの静的解析を行います。
- **Prettier**: コードフォーマッターとして Prettier を導入し、スタイルを自動で統一します。
- **tsconfig.json**: `compilerOptions` で `strict: true` を設定し、型チェックを厳格に行います。

#### **SFC (.vueファイル) の構成**

- `.vue` ファイル内のトップレベルタグは `<script>`, `<template>`, `<style>` の順で記述します。

#### **スクリプト内の記述順序**

コードの可読性を高めるため、`<script setup>` 内の記述は以下の順序を推奨します。論理的なまとまりごとに適切な改行（空行）を入れます。

1. **Props / Emit**: `defineProps`, `defineEmits`
2. **型定義**: コンポーネント固有の `interface`, `type`
3. **定数・変数**: `const`, `ref`, `reactive`, `computed` など
4. **内部処理関数**: イベントハンドラや内部ロジック
5. **ライフサイクルメソッド**: `onMounted` など

**記述順序の例:**

```vue
<script setup lang="ts">
// 1. Props / Emit
interface Props {
  title: string
  isActive?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  isActive: false,
})

const emit = defineEmits<{
  update: [value: string]
}>()

// 2. 型定義
interface User {
  id: number
  name: string
}

// 3. 定数・変数
const internalCount = ref(0)

// 4. 内部処理関数
const increment = () => {
  internalCount.value++
  emit('update', 'updated!')
}

// 5. ライフサイクルメソッド
onMounted(() => {
  console.log('Component mounted.')
})
</script>

<template>
  <div>...</div>
</template>

<style scoped>
/* ... */
</style>
```

#### **Props の定義**

- `defineProps` を使用し、型は `interface` で宣言することを必須とします。
- Props にデフォルト値を持たせる場合は `withDefaults` を併用します。

#### **Emit の定義**

- `defineEmits` を使用し、イベントとその引数の型を明示します。
- 型ベースの定義を使用し、配列形式は避けます。

```typescript
// 良い: 型ベースの定義
const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string, oldValue: string]
}>()

// 悪い: 配列形式（廃止予定）
const emit = defineEmits(['update:modelValue', 'change'])
```

## **FAQ**
### **よくある質問と回答**

- **`class` は使うべきですか？**  
  状態とロジックをカプセル化したい場合や、特定のデザインパターンで有効です。  
  目的に応じて関数や `interface` と使い分けます。

- **`enum` は使うべきですか？**  
  文字列リテラル型のユニオン（`type Role = 'admin' | 'user'`）の方が、  
  トランスパイル後のコードがシンプルになるため推奨されます。

- **なぜ `export default` を避けるのですか？**  
  インポート側で自由に名前を付けられるため、プロジェクト全体で命名の揺らぎが  
  発生しやすくなるためです。

- **なぜ `<script setup>` を使うのですか？**  
  より少ない記述量でコンポーネントが書けるだけでなく、実行時パフォーマンスの向上、  
  より優れた型推論、エディタサポートの向上といったメリットがあるため、  
  Nuxt 3では標準的な記法として推奨されています。

- **Props の型定義に `type` ではなく `interface` を使うのはなぜですか？**  
  `interface` の方が拡張性に優れ、エディタでのエラーメッセージも分かりやすいため、  
  チーム開発での一貫性を目指し推奨しています。

- **複雑なロジックはどこに書くべきですか？**  
  コンポーネントが肥大化する場合は、ロジックを `composables/` ディレクトリに切り出す  
  （コンポーザブル化する）ことを強く推奨します。

- **グローバルな型定義はどこに置きますか？**  
  プロジェクト全体で利用する型は、ルートディレクトリの `types.ts` や `types/` ディレクトリ  
  などにまとめて定義すると管理しやすくなります。


## **参考資料**

- [TypeScript - Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Vue.js - スタイルガイド](https://ja.vuejs.org/style-guide/)
- [Nuxt - Directory Structure: Components](https://nuxt.com/docs/guide/directory-structure/components)
- [Nuxt - Composables](https://nuxt.com/docs/guide/directory-structure/composables)
