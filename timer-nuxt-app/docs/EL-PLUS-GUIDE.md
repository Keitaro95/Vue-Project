
# コーディング規約（Nuxt × Vue 3 × TS × Element Plus）

## 1) 基本スタンス

* `<script setup lang="ts">` を標準とする。
* Props/Emit は **型付き**で宣言し、IDE 補完とビルド時検証を効かせる。
* ラップ用 UI は「Propsで受け、Emitで返す」を徹底（透過的に v-model 連携）。

## 2) Props の型付け

* `interface` または `type` で **公開 API を明示**。既定値は `withDefaults` で付与可。
* スタイルは `CSSProperties`、外部 CSS 併用時はクラス優先・インラインは最小限。

```ts
interface DatePickerProps {
  modelValue: Date | [Date, Date];
  type?: 'date' | 'daterange' | 'datetime' | 'datetimerange';
  defaultValue?: Date;
  startPlaceholder?: string;
  endPlaceholder?: string;
  icon?: 'search' | 'clear';
  style?: CSSProperties;
}
const props = defineProps<DatePickerProps>();
```

## 3) Emit / v-model の扱い

* v-model は `modelValue` / `update:modelValue` を原則とする（修飾子不要なら 1本化）。
* 子→親の伝播は **受けたまま返す**：値を加工する場合は別イベント名に分離。

```ts
const emit = defineEmits<{
  (e: 'update:modelValue', v: Date | [Date, Date]): void;
}>();
```

## 4) スタイリング方針

* 条件付きスタイルは **computed のオブジェクト**で構築し、配列でマージ。
* 可読性を下げる三項演算子の **多段ネストは禁止**。1段なら許容。

```ts
const styleObject = computed<CSSProperties>(() =>
  props.type === 'daterange'
    ? { backgroundColor: '#e0f7fa' }
    : { backgroundColor: 'white' }
);
// テンプレート: :style="[styleObject, props.style]"
```

## 5) computed の使い所

* 表示・クラス・アイコン切替など **派生値**は computed。一時的な UI 状態は ref。
* 例：`const buttonIcon = computed(() => props.icon ? iconMap[props.icon] : undefined)`

  * これは「`props.icon` があればマップから該当アイコン、無ければ非表示」を返す算出値。

```ts
const iconMap = { search: 'el-icon-search', clear: 'el-icon-circle-close' } as const;
const buttonIcon = computed<keyof typeof iconMap | undefined>(() =>
  props.icon ? iconMap[props.icon] : undefined
);
```

## 6) Element Plus を wrap する時の約束

* **受けた Props をそのまま渡す**のが原則（命名や型をむやみに変えない）。
* 範囲系（`daterange`/`datetimerange`）は `startPlaceholder` / `endPlaceholder` をサポート。
* `default-value` は **初期表示**用途。フォーム初期値は **modelValue を親で管理**。

```vue
<template>
  <el-date-picker
    v-model="props.modelValue"
    class="m-date-picker"
    :type="props.type"
    :default-value="props.defaultValue"
    :start-placeholder="props.startPlaceholder"
    :end-placeholder="props.endPlaceholder"
    :prefix-icon="buttonIcon"
    :style="[styleObject, props.style]"
    @update:model-value="v => emit('update:modelValue', v)"
  />
</template>
```

## 7) 例外・禁止事項

* 目的が不明確な **Props の横流し禁止**（内部実装都合は露出しない）。
* インライン style の **!important** 禁止。テーマ/クラスで解決する。
* ラップ側で **非互換な型変換をしない**（日付→文字列などは別コンポーネントで）。

## 8) 型安全とメンテ

* 公開 Props/Emit は **破壊的変更を避ける**。変更時はメジャーバージョンアップ。
* 共通 UI 断片（`iconMap` など）は `/components/_internals` 等に集約。
* ESLint + Prettier を適用（`vue`, `@typescript-eslint`, `unused-imports` 推奨）。

---

### テンプレ実装（貼って使える最小形）

```vue
<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';

interface DatePickerProps {
  modelValue: Date | [Date, Date];
  type?: 'date' | 'daterange' | 'datetime' | 'datetimerange';
  defaultValue?: Date;
  startPlaceholder?: string;
  endPlaceholder?: string;
  icon?: 'search' | 'clear';
  style?: CSSProperties;
}
const props = defineProps<DatePickerProps>();
const emit = defineEmits<{ (e: 'update:modelValue', v: Date | [Date, Date]): void }>();

const iconMap = { search: 'el-icon-search', clear: 'el-icon-circle-close' } as const;
const buttonIcon = computed(() => (props.icon ? iconMap[props.icon] : undefined));

const styleObject = computed<CSSProperties>(() =>
  props.type === 'daterange' ? { backgroundColor: '#e0f7fa' } : { backgroundColor: 'white' }
);
</script>

<template>
  <el-date-picker
    v-model="props.modelValue"
    class="m-date-picker"
    :type="props.type"
    :default-value="props.defaultValue"
    :start-placeholder="props.startPlaceholder"
    :end-placeholder="props.endPlaceholder"
    :prefix-icon="buttonIcon"
    :style="[styleObject, props.style]"
    @update:model-value="v => emit('update:modelValue', v)"
  />
</template>
```



Medical References:
1. None — DOI: file-AZYuCm4SpazjoLorRYHjne