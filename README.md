# blog-design

はてなブログのデザイン（CSS）および共通 UI コンポーネント（HTML / JavaScript）を管理するリポジトリです。  
GitHub でバージョン管理し、GitHub Pages を通じてはてなブログ側から読み込む構成を採用しています。

- **ブログ URL**: https://mashiko1019.hatenablog.com/
- **配信元（GitHub Pages）**: https://kotaromashiko.github.io/blog-design/
- **記事管理リポジトリ**: `my-blog`（非公開）

---

## システム構成

記事データとデザインをリポジトリ単位で分離することで、デザイン変更時に記事本文を編集する必要がない構成にしています。

```mermaid
flowchart LR
    A[ローカル / エディタ] -->|git push| B[blog-design / GitHub]
    B --> C[GitHub Pages]
    C -->|CSS / JS / HTML| D[はてなブログ]
    E[my-blog / Markdown] -->|GitHub Actions / AtomPub API| D
```

| リポジトリ | 公開設定 | 役割 |
| --- | --- | --- |
| `blog-design` | Public | 公開用の CSS、JavaScript、HTML コンポーネントの管理・配信 |
| `my-blog` | Private | Markdown 記事・下書きの管理、GitHub Actions によるはてなブログ同期 |

---

## ディレクトリ構成

```text
blog-design/
├── style.css              # 全体スタイル・デザイン変数・レスポンシブ対応
├── script.js              # パスに応じた HTML コンポーネントの動的読み込み
├── components/
│   ├── header.html        # 共通ナビゲーション（ホーム用コンテナを含む）
│   ├── home.html          # トップページ（/）用ヒーローセクション
│   ├── profile.html       # プロフィールページ（/about）用コンテンツ
│   └── footer.html        # 共通フッター
└── README.md
```

---

## コンポーネント読み込みの仕組み

`script.js` は GitHub Pages（`https://kotaromashiko.github.io/blog-design`）から各 HTML ファイルを非同期（`fetch`）で取得し、現在のパスに応じて DOM へ挿入します。

| 対象パス | 挿入先要素 ID | 読み込むファイル | 役割 |
| --- | --- | --- | --- |
| 全ページ | `#custom-header` | `components/header.html` | 共通ナビゲーションの表示 |
| `/`（トップページ） | `#custom-home` | `components/home.html` | ヒーローセクションの表示（読み込み成功時に `hidden` を解除） |
| `/about` | `#main-inner` | `components/profile.html` | プロフィール・外部リンクの表示 |
| 全ページ | `#custom-footer` | `components/footer.html` | 共通フッターの表示 |

> `#custom-home` は `components/header.html` 内に初期状態 `hidden` で配置されており、トップページでのみ表示されます。

---

## 主なデザイン仕様

- **1 カラムレイアウト**: 標準サイドバー（`#box2`）を非表示にし、最大幅 `960px` の中央寄せレイアウトを採用
- **ページ役割の分離**: ホーム（`/`）、記事一覧（`/archive`）、プロフィール（`/about`）をナビゲーションで整理
- **カード型記事表示**: 各記事（`article.entry`）に角丸とシャドウを適用し、可読性を確保
- **記事本文のスタイル統一**: 見出し（`h2` / `h3`）、表、画像・動画埋め込み、コードブロック（横スクロール対応）を統一設計
- **スマートフォン最適化（`@media (max-width: 600px)`）**:
  - 余白・フォントサイズの縮小調整
  - 表の `table-layout: fixed` と自動折り返し（`overflow-wrap: anywhere`）による画面はみ出し防止
  - コードブロックの横スクロール維持

### デザイン変数（`style.css` `:root`）

配色やサイズなどの主要トークンは `style.css` の `:root` で一元管理しています。

| CSS 変数 | 値 | 用途 |
| --- | --- | --- |
| `--primary` | `#142438` | メインカラー（ナビ、フッター、見出し、コードブロック背景など） |
| `--accent` | `#007e80` | アクセントカラー（リンクホバー、ボタン、見出し左線など） |
| `--background` | `#f1f5f9` | ページ背景色・`h2` 背景色 |
| `--surface` | `#ffffff` | カード・プロフィール背景色 |
| `--text` | `#334155` | 本文テキスト色 |
| `--text-muted` | `#64748b` | 補助テキスト色 |
| `--border` | `#e2e8f0` | 表の枠線・コードブロック文字色 |
| `--max-width` | `960px` | コンテンツ領域の最大幅 |
| `--radius` | `12px` | ナビゲーション・フッターの角丸 |
| `--radius-lg` | `16px` | 記事カード・ヒーロー・プロフィールの角丸 |
| `--shadow` | `0 4px 18px rgba(15, 23, 42, 0.06)` | 記事カードのシャドウ |
| `--image-max-width` | `600px` | 記事内フォトライフ画像の最大表示幅 |

### 記事内画像の表示ルール

はてなフォトライフの画像（`img.hatena-fotolife`）は、元ファイルを変更せずに最大表示幅を `600px` に制限し、中央揃えで表示します。画面幅が狭い場合は本文幅に合わせて自動縮小されます。

```css
.entry-content img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
}

.entry-content img.hatena-fotolife {
    max-width: min(100%, var(--image-max-width));
    display: block;
    margin: 20px auto;
}
```

個別に小さく表示したい場合は、記事側（Markdown）ではてなフォトライフ記法の幅指定（例: `:w300`）を使用します。

```markdown
[f:id:ユーザーID:画像ID:image:w300]
```

- `600px` を超える幅を指定しても CSS の上限（`--image-max-width`）が優先されます。
- はてなブログは幅を明示しない画像にも HTML の `width` 属性を付与するため、`:not([width])` による選別は使用していません。

---

## セットアップ

### 1. GitHub Pages の公開設定

リポジトリの **Settings → Pages** で以下のように設定します。

- **Source**: Deploy from a branch
- **Branch**: `main` / `/ (root)`

公開 URL: `https://kotaromashiko.github.io/blog-design/`

> このリポジトリは公開（Public）です。API キーや個人情報などの秘密情報は含めないでください。

### 2. はてなブログ側の読み込み設定

はてなブログの管理画面（**デザイン → カスタマイズ** / **設定 → 詳細設定**）から、GitHub Pages 上の CSS・JS とコンポーネント挿入先の要素を配置します。

- **`<head>` 要素への追加**（スタイルシート）:
  ```html
  <link rel="stylesheet" href="https://kotaromashiko.github.io/blog-design/style.css">
  ```
- **ヘッダ（タイトル下など）**:
  ```html
  <div id="custom-header"></div>
  ```
- **フッタ**:
  ```html
  <div id="custom-footer"></div>
  <script src="https://kotaromashiko.github.io/blog-design/script.js" defer></script>
  ```

---

## デザインの更新フロー

1. ローカルの `blog-design` リポジトリで `style.css`、`script.js`、または `components/*.html` を編集します。
2. 差分を確認してコミットし、`main` ブランチへ push します。

```bash
git status
git diff
git add style.css
git commit -m "デザインを更新"
git push
```

3. GitHub Pages のデプロイ完了後、はてなブログの表示を確認します。反映されない場合はブラウザでスーパーリロード（`Ctrl + F5` / `Cmd + Shift + R`）を行ってください。

---

## トラブルシューティング

### CSS やコンポーネントの変更が反映されない

1. GitHub リポジトリの **Actions** タブで GitHub Pages のデプロイが成功しているか確認する。
2. ブラウザでキャッシュを無視して再読み込み（`Ctrl + F5`）する。
3. 開発者ツールの **Network** タブで `style.css` / `script.js` / `components/*.html` が `200` で取得されているか確認する。
4. **Console** タブに `Component load failed:` などのエラーが出ていないか確認する。
5. **Elements** の **Styles / Computed** で適用されているセレクターや実寸を確認する（プレビュー画面と本番ページの両方で確認を推奨）。

### 変更を以前のコミット状態に戻す

`git restore` は対象ファイルの未コミット変更を上書きするため、実行前に `git status` で作業ツリーを確認してください。

```bash
git log --oneline
# 復元したいコミット ID を指定して戻す（例: style.css）
git restore --source=<コミットID> -- style.css
git diff -- style.css
git add style.css
git commit -m "CSSを以前の状態に戻す"
git push
```
