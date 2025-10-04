# 命名規則

本プロジェクトでは、可読性と一貫性の確保を目的として、用途に応じた命名ルールを定めています。

- [命名規則](#命名規則)
  - [目的](#目的)
  - [具体例と定義](#具体例と定義)
    - [ディレクトリ名](#ディレクトリ名)
    - [ファイル名](#ファイル名)
    - [コンポーネント名](#コンポーネント名)
    - [CSS クラス名](#css-クラス名)
      - [app/components配下](#appcomponents配下)
      - [app/features配下](#appfeatures配下)
    - [関数名](#関数名)
    - [プライベート関数](#プライベート関数)
    - [定数名](#定数名)
    - [変数名](#変数名)
  - [FAQ](#faq)
  - [参考資料](#参考資料)

## 目的

命名規則は、以下の目的で運用されます：

- チーム全体での**認識の統一**と**開発効率の向上**
- コンポーネントや関数の**役割・責務の明確化**
- **保守性と再利用性の高いコード**の実現
- 新規参加者への**オンボーディングコストの削減**

命名がコードの可読性や認知コストに与える影響は大きいため、本ガイドラインを共通言語として運用していきます。

## 具体例と定義

| 項目               | 命名方法                              |
| ------------------ | ------------------------------------- |
| ディレクトリ名     | kebab-case                            |
| ファイル名         | kebab-case                            |
| コンポーネント名   | PascalCase                            |
| CSS クラス名       | BEM　※ scopedで影響範囲を限定すること |
| 関数名             | camelCase                             |
| プライベートな関数 | プレフィックス( \_ )                  |
| 定数名             | UPPER_SNAKE_CASE                      |
| 変数名             | camelCase                             |
|                    |

### ディレクトリ名

- **kebab-case** （ケバブケース）で命名

**例:**

```
components/
user-profile/
```

### ファイル名

- **kebab-case** （ケバブケース）で命名

**例:**

```
login-form.ts
```

### コンポーネント名

Atomic Designのレイヤと整合するコンポーネント命名・配置の指針です。

- コンポーネント名 / インポート名: PascalCase（例: `UserProfileCard`）
- ディレクトリ: `app/components/{atoms,molecules,organisms,templates}` に準拠して配置
- CSS クラス: BEM 記法 + `<style scoped>` を基本とする
- 補足: `<script setup>` で表示名を固定したい場合は `defineOptions({ name: 'UserProfileCard' })` を利用可

例:

```vue
<script setup lang="ts">
// Nuxtのコンポーネント自動インポートを利用する場合、importは不要
// import Button from '@/app/components/atoms/button/button.vue'
</script>

<template>
  <Button />
</template>
```

コンポーネントの粒度・責務の定義は [COMPONENT_DESIGN.md](COMPONENT_DESIGN.md) を参照してください。

### CSS クラス名

基本方針：**ケバブケース（kebab-case）のBEM記法**を基本とし、`<style lang="scss" scoped>`でスコープを限定する。

#### app/components配下

- **BEM記法**を使用
- **Atomic Design接頭辞**を推奨：`a-`, `m-`, `o-`, `t-`, `p-`
- 状態クラス：`is-`, `has-`は使用可

**例:**

```vue
<template>
  <button class="a-button a-button--primary">
    <span class="a-button__label">ボタン</span>
  </button>
</template>

<style lang="scss" scoped>
.a-button {
  padding: 10px;

  &__label {
    font-weight: bold;
  }

  &--primary {
    background: #007bff;
  }
}
</style>
```

#### app/features配下

- **ケバブケース（kebab-case）のBEM記法**を推奨
- **Atomic Design接頭辞**は不要
- 機能に応じた自由な命名が可能

**例:**

```vue
<template>
  <div class="project-detail-form">
    <div class="project-detail-form__header">
      <h2 class="form-title">プロジェクト詳細</h2>
    </div>
    <div class="project-info is-readonly">
      <!-- 機能固有の命名 -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
.project-detail-form {
  border: 1px solid #ccc;

  &__header {
    font-weight: bold;
  }
}

.form-title {
  font-size: 18px;
}

.project-info {
  &.is-readonly {
    background-color: #f5f5f5;
  }
}
</style>
```

- [STYLE_GUIDE.md](./STYLE_GUIDE.md)

---

### 関数名

- **camelCase** （キャメルケース）で命名

**例:**

```js
function fetchData() {
  // データ取得処理
}
```

---

### プライベート関数

- 関数名の前に **アンダースコア（\_）** を付ける

**例:**

```js
function _handleInternalProcess() {
  // 内部処理
}

export function process() {
  _handleInternalProcess()
}
```

---

### 定数名

- **UPPER_SNAKE_CASE** （大文字スネークケース）で命名

**例:**

```js
const API_BASE_URL = 'https://api.example.com'
```

### 変数名

- **camelCase** （キャメルケース）で命名

**例:**

```js
let userName = ''
```

## FAQ

| 質問                                                  | 回答                                                                                                                                                              |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BEM記法は必須ですか？                                 | はい。CSSクラス名はBEMを基本とし、`scoped`を併用することで影響範囲を制限します。                                                                                  |
| プレフィックスの`_`を使う関数はどのようなもの？       | 他のファイルから直接呼び出さず、内部的な処理に限定される関数に付けます。                                                                                          |
| 型やEnumの命名規則はありますか？                      | 型・Enum は基本的にPascalCaseで命名します（例：`UserRole`、`ResponseStatus`）。必要に応じて拡張可能です。                                                         |
| Reactや他フレームワークでもこの命名規則は適用できる？ | ベースの考え方は汎用的ですが、プロジェクトによっては `usePrefix`（React Hooks）や `Base` コンポーネントなど、フレームワーク特有のルールも組み込む必要があります。 |
|                                                       |

## 参考資料

- [BEMを参考にしたCSS設計](https://qiita.com/mrd-takahashi/items/07dc3b4bad027daa2884)
- [【命名規則】BEMを使った書き方についてまとめてみた【CSS】](https://qiita.com/takahirocook/items/01fd723b934e3b38cbbc)
