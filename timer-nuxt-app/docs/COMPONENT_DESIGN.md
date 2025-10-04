# コンポーネント設計

本プロジェクトでは、UIコンポーネントを **Atomic Design** の思想に基づいて5つの階層に分類して設計します。ここでは、プロジェクトにおける独自の解釈も含めて分類と責務を定義します。

- [コンポーネント設計](#コンポーネント設計)
  - [目的](#目的)
  - [具体例](#具体例)
  - [定義](#定義)
    - [Atoms](#atoms)
    - [Molecules](#molecules)
    - [Organisms](#organisms)
    - [Templates](#templates)
    - [Pages](#pages)
  - [FAQ](#faq)
  - [参考資料](#参考資料)

## 目的

- UIの構造が明確になり、保守・拡張がしやすくなる。
- コンポーネントの粒度や役割が明確になることで、チーム内での認識を統一しやすい。
- 再利用可能な部品が増えることで、生産性が向上する。

## 具体例

```text
app/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
└── pages/
```

## 定義

| レイヤー  | 粒度・定義                                                                 | 例                                  |
| --------- | -------------------------------------------------------------------------- | ----------------------------------- |
| Atoms     | 単一のタグで構成される最小単位のUIパーツ。IconなどのSVGも含む。            | Button, Input, Icon                 |
| Molecules | 複数のタグやAtomsで構成される小さなUI部品。機能的な要素。                  | TextField（Label + Input）, Tooltip |
| Organisms | プロジェクト固有で抽象度の高いUIセクション。                               | Header, Footer, Sidebar             |
| Templates | Organismsなどをレイアウトに配置し、Pagesからのデータを渡す構造専用の部品。 | AuthLayout, MainLayout              |
| Pages     | 実際にユーザーに表示される画面。データ取得やNuxt特有の処理を行う。         | LoginPage, DashboardPage            |

---

### Atoms

- 粒度：単一のタグで構成される要素。
- 解釈：汎用性が高く、別プロジェクトでも同様に使用できる抽象的で最小限のパーツ。
- 例外：`Icon` コンポーネントのようなSVGで構成されるものもAtomsに含める。
- 責務：スタイル・動作が明確で、再利用しやすいこと。

---

### Molecules

- 粒度：Atomsの組み合わせで構成され、複数のタグを持つ部品。
- 解釈：単体で一定の機能を持つ部品（フォーム、ポップオーバーなど）。
- 例：TextField（Input＋Label）、Tooltip
- 責務：視覚と機能を1つのまとまりで提供する。

---

### Organisms

- 粒度：複数のMoleculesやAtomsを組み合わせた、より大きなUIセクション。
- 解釈：プロジェクトごとに意味が異なる部品。再利用性より文脈性が高い。
- 例：Header、Footer、UserProfileCard、Sidebar
- 責務：特定のプロジェクトに依存する複雑なUIブロック。ユーザーとのインタラクションや状態管理を伴う。

---

### Templates

- 粒度：Organismsなどを組み合わせた画面の構造。
- 解釈：UIのレイアウトと配置専用のレイヤーであり、ページ固有の内容は持たない。
- 責務：Pagesから渡されたデータを適切に配置し、レイアウト全体の構造を提供する。

---

### Pages

- 粒度：ルーティングに紐づいた実際の画面。
- 解釈：テンプレートにデータを渡し、必要なAPI通信や状態管理を担う。
- NuxtJSでは：`useAsyncData` や `server-only` な処理を含め、Client/Serverの境界を担う。
- 責務：ページ単位でのロジックや非同期処理を扱い、Templatesへデータを提供する。

---

## FAQ

| 質問                                       | 回答                                                                                                 |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| AtomsとMoleculesの違いは？                 | Atomsは1つのタグで構成される抽象的な最小単位。MoleculesはAtomsを組み合わせた小規模な機能部品です。   |
| IconはAtomsですか？                        | はい。SVGベースでも単一タグで意味を持つため、Atomsに分類します。                                     |
| TooltipはAtomsですか？                     | いいえ。複数タグで構成されるため、Moleculesに分類します。                                            |
| Organismsはどんな役割？                    | プロジェクト固有のUIセクション（例：Header, Footer）で、状態やインタラクションを含むことが多いです。 |
| Templatesでロジックを扱ってもよい？        | 基本的には扱いません。ロジックや状態はPagesやcomposablesに持たせ、Templatesは構造のみを担います。    |
| Pagesの責務は？                            | データの取得や状態管理、NuxtにおけるClient/Serverの処理を担い、Templatesにデータを渡します。         |
| 再利用性の低いコンポーネントはどこに置く？ | `/pages/_components/` にページローカルな構成で配置することを推奨します。                             |
| 他プロジェクトでも使える部品は？           | AtomsとMoleculesは再利用前提で抽象化されており、他プロジェクトでも変化しにくいことが特徴です。       |
| Atomic Designは厳密に守るべき？            | 運用上の目的（再利用性・保守性）を重視し、チームの合意のもとで柔軟に適用してください。               |

---

## 参考資料

- [Atomic Design Methodology](https://atomicdesign.bradfrost.com/chapter-2/)
- [Atomic Designを分かったつもりになる](https://design.dena.com/design/atomic-design-%E3%82%92%E5%88%86%E3%81%8B%E3%81%A3%E3%81%9F%E3%81%A4%E3%82%82%E3%82%8A%E3%81%AB%E3%81%AA%E3%82%8B)
