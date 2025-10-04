# ディレクトリ設計方針

このプロジェクトでは **feature-based アーキテクチャ** を採用し、機能単位でディレクトリを分割・管理しています。

**目次**

- [ディレクトリ設計方針](#ディレクトリ設計方針)
  - [目的](#目的)
  - [具体例](#具体例)
  - [定義](#定義)
    - [`app/`](#app)
      - [`components`](#components)
      - [`features`](#features)
      - [`middleware`](#middleware)
      - [`pages`](#pages)
    - [`docs/`](#docs)
    - [`public/`](#public)
    - [`server/`](#server)
      - [`api`](#api)
      - [`external`](#external)
      - [`helper`](#helper)
      - [`utils`](#utils)
  - [FAQ](#faq)
  - [参考資料](#参考資料)

## 目的

ディレクトリ構成のルールを明確化することで、以下の状態を実現します：

- **可読性の高い構造**：どこに何があるかを直感的に把握できる
- **機能ごとの責務の分離**：ドメイン単位で自己完結した構造を実現
- **拡張性と保守性の向上**：機能の追加や変更に強いアーキテクチャ
- **チーム全体の共通認識**：属人化を防ぎ、開発・レビュー・オンボーディングを効率化

## 具体例

```
(root)
├── app/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   ├── features/
│   │   ├── invoice-request/
│   │   │   ├── components/
│   │   │   │   ├── index.ts
│   │   │   │   ├── invoice-request-list-base-table/
│   │   │   │   │   └── invoice-request-list-base-table.vue
│   │   │   │   └── ledger-inquiry-modal/
│   │   │   │       └── ledger-inquiry-modal.vue
│   │   │   ├── constants/
│   │   │   └── types/
│   │   └── ...
│   ├── middleware/
│   └── pages/
├── docs/
├── public/
└── server/
    ├── api/
    ├── external/
    ├── helper/
    └── utils/
```

※ `invoice-request` 以下は構成例です。他の feature も同様に `components/<component-name>/<component-name>.vue` + `components/index.ts` で整理します。

## 定義

| ディレクトリ       | 説明                                                                                                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/components/`  | アプリ全体で再利用可能な UI 部品（Atomic Design に基づく）。                                                                                         |
| `app/features/`    | 機能単位で分離されたドメイン固有の構成。UI、型、ロジックなどを自己完結的に配置。`components/` 配下はコンポーネント単位のディレクトリ＋バレルに統一。 |
| `app/middleware/`  | Nuxt ミドルウェア。認証・ルーティング制御などページ遷移前に実行される処理。                                                                          |
| `app/pages/`       | Nuxt のルーティングに対応するページコンポーネント。URL パスに直結した構造。                                                                          |
| `docs/`            | プロジェクトに関する設計資料や構成方針を Markdown で記述。社内外向けの情報共有に使用。                                                               |
| `public/`          | 静的アセット（favicon, OGP 画像など）を配置。ブラウザから直接アクセス可能。                                                                          |
| `server/api/`      | 機能別に API エンドポイントを定義。`defineEventHandler` を使用。                                                                                     |
| `server/external/` | 外部サービスとの連携用 API クライアント。Axios や useFetch などで統一的に設計。                                                                      |
| `server/helper/`   | モックデータ生成や検証用コードなど、開発補助的な内部処理。                                                                                           |
| `server/utils/`    | 軽量かつ汎用的なユーティリティ関数群。特定機能に依存しない純関数を原則とする。                                                                       |

### `app/`

フロントエンドアプリケーション（Nuxt）の主要構成を格納します。

| サブディレクトリ | 説明                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| `components/`    | 共通で再利用されるUIコンポーネント（BaseButton, Modalなど）を配置します。                                     |
| `features/`      | 機能単位（feature-based）でまとめられたドメイン固有のロジック、UI、型定義などを格納します。自己完結型を推奨。 |
| `middleware/`    | Nuxtミドルウェア（認証チェック、ルーティングガードなど）を定義します。ページ遷移時に自動実行されます。        |
| `pages/`         | ルーティングに対応するページコンポーネントを配置します。`/pages/home/index.vue` は `/home` に対応します。     |
|                  |

#### `components`

- **責務**
  アプリケーション全体で共通的に使用される再利用可能なUIコンポーネントを配置します。
  例：`BaseButton`, `Modal`, `FormLabel` など。

- **設計指針**
  - Atomic Designの `Atoms`, `Molecules`, `Organisms`, `Templates` などで構成。
  - 特定の機能に依存しない汎用性のあるUIに限定。
  - 単一責任原則に従い、役割が曖昧なものは `features/` 側に配置を検討する。

#### `features`

- **責務**
  ドメインごとの機能を自己完結的にまとめる機能単位のディレクトリです。

- **設計指針**
  - 各機能（例：`products`, `projects`）はサブディレクトリで管理。
  - サブディレクトリには `components/`, `types/`, `services/`, `composables/` などを必要に応じて構成。
  - `components/` 配下は `components/<component-name>/<component-name>.vue` 形式でコンポーネントごとにディレクトリを切り、ルートの `components/index.ts` から公開する。
  - コンポーネント内でさらにセクションを分割する場合は `_cost-management-tab/` のように接頭辞 `_` を付けたサブディレクトリで名前空間化し、関連ファイルを同居させる。
  - 再利用性よりも機能のまとまり・業務ロジックの一貫性を重視。
  - UIもロジックもこの中に閉じる設計が理想。

```
app/
└── features/
    └── products/
        ├── components/
        ├── types/
        ├── services/
        └── composables/
```

#### `middleware`

- **責務**
  Nuxt のグローバルまたはページ単位のミドルウェア関数を格納します。

- **設計指針**
  - ページ遷移の前処理や制御（認可・リダイレクト・ログ出力等）を担う。
  - ファイル名と処理内容が一致するよう命名する（例：`auth.ts`, `redirectIfLoggedIn.ts`）。
  - ミドルウェアの責務は明確かつ1つに絞る。

#### `pages`

- **責務**
  Nuxt のルーティングに対応するページ単位のVueコンポーネントを配置します。

- **設計指針**
  - ファイル/ディレクトリ構造がURLパスに直結する（例：`pages/about/index.vue` → `/about`）。
  - データの取得や状態管理などのロジックは、`features/` や `composables/` に分離。
  - 表示専用の責務に徹し、UIレイアウトは `components/` や `features/` から読み込む。
  - Templateは `templates/` 配下で共通化することも検討可。

### `docs/`

- このプロジェクトに関するドキュメント（設計資料、運用ルール、仕様書、README拡張など）をMarkdown形式で配置します。
- 社内外向けの資料を含みます。ファイルごとに目的・更新日・作成者を記載することを推奨します。

### `public/`

- 静的アセット（favicon、OGP画像、外部公開用の画像やファイル）を配置します。
- サーバーを通さず直接配信されるファイルが対象です。

### `server/`

- APIエンドポイント、外部連携、ユーティリティなどサーバー側の処理を集約
- `api/` は機能別APIハンドラ
- `external/` は外部サービス連携
- `helper/` はスタブなど内部用の補助処理
- `utils/` は汎用ユーティリティ関数

#### `api`

- **責務**
  サーバーサイドの API エンドポイントを機能単位で配置します。

- **設計指針**
  - 各ルートは Nuxt の `server/api` ディレクトリに対応し、自動でエンドポイントとして認識されます。
  - ドメインごと（例：`order-search`, `user`）にサブディレクトリで整理。
  - APIハンドラは `defineEventHandler` で定義し、GET/POST/PUT/DELETE の各処理を適切に分離。
  - 必要に応じて共通ロジックは `helper` や `utils` に切り出す。

```
server/
└── api/
    └── order-search/
        └── index.ts
```

#### `external`

- **責務**
  外部APIや他サービスとの通信処理をまとめます。

- **設計指針**
  - 外部システム（例：他社API、社内マイクロサービスなど）との連携処理をクライアントとして記述。
  - HTTPクライアントのラッパー（例：`fetch`, `axios`, `useFetch`）として共通のエラーハンドリングを組み込むことが望ましい。
  - ファイル構成はサービス単位で分割（例：`dw-joy-api/`, `auth-api/`）。

```
server/
└── external/
    └── dw-joy-api/
        ├── get-projects/
        │   ├── get-projects.ts
        │   └── index.ts
        └── get-product-by-id.ts
            ├── get-product-by-id.ts
            └── index.ts
```

#### `helper`

- **責務**
  テスト用のスタブデータや開発補助の内部処理などを配置します。

- **設計指針**
  - 本番環境で使用されない補助的なロジックを格納。
  - 自動生成されるモックデータや、ユーティリティの検証用関数などを含む。

```
server/
└── helper/
    └── generate-order-search-project-stub-data/
        ├── generate-order-search-project-stub-data.ts
        └── index.ts
```

#### `utils`

- **責務**
  汎用的なユーティリティ関数や小規模な共通処理を配置します。

- **設計指針**
  - 特定ドメインに依存しない、軽量で副作用の少ない処理に限定。
  - 命名は機能ベースとし、引数・戻り値が明確な純関数を基本とする。
  - 他のロジック層（`api`, `external`, `features`）から呼び出されることを前提とした共通部品群。

```
server/
└── utils/
    └── sleep/
        ├── sleep.ts
        └── index.ts
```

## FAQ

| 質問                                      | 回答                                                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| なぜ feature-based 構成を選択しているの？ | 関連コードをまとめて保つことで、関心の分離と可読性の向上を図るためです。ドメイン単位で責務が明確になります。     |
| 共通部品はどこに置く？                    | 再利用性の高いUI部品は `app/components/` に、機能ごとの部品は `features/xxx/components/` に配置します。          |
| featuresの中には何を置いてよい？          | 必要に応じて `components/`, `types/`, `services/`, `composables/`, `constants/` などを自己完結的に配置できます。 |
| 型定義やユーティリティが共通してきたら？  | `features/shared/` を設けて集約する運用も可能ですが、事前にチーム内で合意を取って整理してください。              |
| ファイルが肥大化したらどうする？          | 原則「1ファイル1責務」とし、適切に分割してください。階層が深くなっても意味ある分離であれば問題ありません。       |
| APIはどこで定義する？                     | サーバー側のAPIは `server/api/` に機能別で定義。外部APIの連携処理は `server/external/` に記述します。            |
| middleware はいつ使う？                   | 認証・リダイレクトなどの画面遷移制御で、Nuxtのミドルウェアとして共通化が必要なケースで利用します。               |
|                                           |

## 参考資料

- [Nuxt公式ドキュメント Nuxt4.0リリースブログ](https://nuxt.com/blog/v4#%EF%B8%8F-new-project-structure)
- [ディレクトリ構成 ~フィーチャーベース編~](https://sreake.com/blog/feature-based-directory-structure-good-practice/)
