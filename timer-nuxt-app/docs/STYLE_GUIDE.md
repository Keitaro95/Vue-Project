# スタイル設計

- [スタイル設計](#スタイル設計)
  - [目的](#目的)
  - [具体例](#具体例)
    - [スタイル設計の基本方針](#スタイル設計の基本方針)
    - [変数管理（\_variables）](#変数管理_variables)
    - [Stylelint（BEM/構文ルール）](#stylelintbem構文ルール)
    - [app/components配下のCSS命名規則](#appcomponents配下のcss命名規則)
    - [app/features配下のCSS命名規則](#appfeatures配下のcss命名規則)
    - [コンポーネント命名ルール](#コンポーネント命名ルール)
  - [FAQ](#faq)
  - [参考資料](#参考資料)

## 目的

- スタイルと命名の一貫性を高め、保守・拡張を容易にする。
- Atomic Design 前提の構造と、BEMによる役割の明確化。
- SFC の `<style lang="scss" scoped>` による局所管理と、変数による横断値の一元化。
- Stylelintによる機械的な品質保証と例外の最小化。
- コンポーネント命名や単位・構文の共通ルールを明文化してチームで共有。

## 具体例

### スタイル設計の基本方針

- デザインはAtomic Designを採用。
- SCSSは各SFCの `<style lang="scss" scoped>` で局所管理し、横断値はvariablesで一元化。
- 命名はBEM記法で統一。
- 補足: mixin/utilityは現状保留（必要に応じて追加）。

### 変数管理（\_variables）

- 目的: 色の一元管理とトンマナの一貫性。
- 管理方法: カラーコード中心にSCSS変数として定義。必要に応じて余白/サイズも追加。
- 命名規則: **SCSS変数はケバブケース（kebab-case）で統一**。CSSカスタムプロパティとの一貫性を保つ。

```scss
// layouts
$site-base: #22c55e;
$site-primary: #f59e0b;

// button
$button-primary: #ccc;
$button-secondary: #ef4444;

// border
$border-color: #999;
```

### Stylelint（BEM/構文ルール）

- 目的: 記法ばらつきを抑え、BEMのルールを機械化。
- 運用:
  - Lint対象に `**/*.vue`, `**/*.{scss,css}` を含める。
  - SFCの `<style scoped>` も対象（`customSyntax: postcss-html`）。
  - 例外は最小限。ライブラリ上書きは `:deep()` 併用で必要範囲に限定。
  - インラインCSSは基本的にNG。
- `husky / lint-staged`によりプレコミット時にlintチェックを行っています。
- `npm run stylelint:fix`コマンドを使用し、解消されないエラーは手直ししてください。

### app/components配下のCSS命名規則

- 基本方針: `app/components`配下は以下のルールに基づく。
- 推奨プレフィックス:
  - `a-...`（Atoms）: 最小単位の再利用部品（例: ボタン、入力、ラベル）
  - `m-...`（Molecules）: Atomの組み合わせ（例: フォーム行、カード、アコーディオン）
  - `o-...`（Organisms）: 複合セクション（例: ヘッダー、フッター、ナビ）
  - `t-...`（Templates）: ページ雛形（レイアウト＋領域）
  - `p-...`（Pages）: 画面専用要素
  - `is-...` / `has-...`: 状態（`is-active`, `has-error`）
- ブロック: `a-button`、要素: `a-button__label`、修飾子: `a-button--primary`
- 命名規則:
  - **ケバブケース（kebab-case）**を基本とする
  - BEM記法推奨
  - 状態クラス: `is-...` / `has-...` は引き続き使用可
  - ライブラリクラス: `el-...`（Element Plus）、`vxe-...`（VXE Table）等は許可

```vue
<template>
  <button class="a-button a-button--primary">
    <span class="a-button__label">テキスト</span>
  </button>
</template>

<style lang="scss" scoped>
.a-button {
  padding: 10px;

  &__label {
    font-size: 12px;
  }

  &--primary {
    background: $color-primary;
  }
}
</style>
```

### app/features配下のCSS命名規則

- 基本方針: `app/features`配下は以下のルールに基づく。
- 命名規則:
  - **ケバブケース（kebab-case）**を基本とする
  - BEM記法推奨
  - Atomic Design接頭辞（a-/m-/o-/t-/p-）は不要
  - 状態クラス: `is-...` / `has-...` は引き続き使用可
  - ライブラリクラス: `el-...`（Element Plus）、`vxe-...`（VXE Table）等は許可
- 例:

```vue
<template>
  <div class="project-detail-form">
    <div class="project-detail-form__header">
      <h2 class="form-title">プロジェクト詳細</h2>
    </div>
    <div class="project-info is-readonly">
      <!-- 機能に応じた自由な命名 -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
.project-detail-form {
  padding: 10px;

  &__header {
    border-bottom: 1px solid #ccc;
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

- ポイント: 機能開発の速度を重視し、厳格なプレフィックスルールは適用しない。ただしケバブケース（kebab-case）は必須。

### コンポーネント命名ルール

- 命名の正典は [NAMING_CONVENTIONS.md](./NAMING_CONVENTIONS.md) を参照してください。粒度や責務は [COMPONENT_DESIGN.md](./COMPONENT_DESIGN.md) を参照してください。
- 本書では重複を避け、詳細の記載は行いません（方針の要約のみ）。
- 要約: コンポーネント名はkebab-case、インポート名はPascalCase、CSS クラスは BEM（scoped）。

## FAQ

| 質問                                                         | 回答                                                                                                                                                                                          |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SFCのスタイルは常にscopedにすべき？                          | はい。基本は `<style lang="scss" scoped>`。ライブラリ上書きが必要な場合のみ `:deep()` を限定的に使用します。                                                                                  |
| Stylelintの例外設定は？                                      | `:deep`, `:global`, `v-deep`, `v-bind` など必要最小限を許可。ルール例は本書の設定例を参照し、プロジェクトで合意します。                                                                       |
| mixin/utilityの扱いは？                                      | 現状は保留。必要になった時点で `_mixins.scss` / `_utilities.scss` を追加し、過剰設計は避けます。                                                                                              |
| 変数はCSS varsとSCSSどちらを使う？                           | `:root` にCSSカスタムプロパティを定義し、SCSS変数は参照用にエイリアスを置く運用を推奨します。                                                                                                 |
| コンポーネントのファイル名はPascalCaseとkebab-caseのどちら？ | 本ドキュメントは雛形としてPascalCass例を示しています。既存運用や [NAMING_CONVENTIONS.md](./NAMING_CONVENTIONS.md) に合わせて最終決定してください（kebab-case 運用のプロジェクトもあります）。 |
| Atomic Designは厳密運用？                                    | 目的（再利用性・保守性）重視で柔軟に。厳密さよりチーム合意と一貫性を優先します。                                                                                                              |

## 参考資料

- [COMPONENT_DESIGN.md](./COMPONENT_DESIGN.md)
- [NAMING_CONVENTIONS.md](./NAMING_CONVENTIONS.md)
- Stylelint: https://stylelint.io/
- stylelint-config-standard-scss: https://github.com/stylelint-scss/stylelint-config-standard-scss
- BEM: https://getbem.com/
- Atomic Design: https://atomicdesign.bradfrost.com/
