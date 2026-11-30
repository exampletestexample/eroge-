# 星降る放課後 - Cloudflare Pages + GitHub版

Three.jsを使ったブラウザ向け3D恋愛シミュレーションです。
**Python、Node.js、ビルド処理は不要**です。GitHubにアップロードし、Cloudflare Pagesから公開できます。

## 収録ファイル

- `index.html` — ゲーム画面
- `style.css` — UI・レイアウト
- `game.js` — Three.jsとゲーム処理
- `_headers` — Cloudflare Pages用HTTPヘッダー
- `.gitignore` — Git除外設定

## 公開手順（Python不要）

### 1. GitHubにリポジトリを作る

1. https://github.com/new を開く
2. Repository name に `hoshizora-love-sim` と入力
3. Public または Private を選択して **Create repository**
4. このZIPをPC上で展開する
5. GitHubのリポジトリ画面で **Add file → Upload files**
6. 展開したフォルダの中身（`index.html`、`style.css`、`game.js`、`_headers`、`.gitignore`、`README.md`）をまとめてドラッグ＆ドロップ
7. **Commit changes** を押す

※ ZIPファイルそのものではなく、ZIPを展開した中身をアップロードしてください。`index.html` がリポジトリの一番上の階層にある状態にします。

### 2. Cloudflare PagesとGitHubを接続

1. https://dash.cloudflare.com/ にログイン
2. 左メニューの **Workers & Pages** を開く
3. **Create application** → **Pages** → **Connect to Git**
4. GitHubアカウントを接続し、`hoshizora-love-sim` リポジトリを選ぶ
5. ビルド設定を次のようにする

| 設定 | 値 |
|---|---|
| Project name | `hoshizora-love-sim` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | 空欄（設定しない） |
| Build output directory | `/` |

6. **Save and Deploy** を押す

デプロイが完了すると、`https://プロジェクト名.pages.dev` のURLが発行されます。

### 3. 更新方法

ゲームを修正したら、GitHubリポジトリで該当ファイルをアップロードし直すか、ファイルを編集して **Commit changes** します。
`main` ブランチへのコミットをCloudflare Pagesが検知し、自動で再デプロイします。

## ゲーム操作

- 会話：画面下部の選択肢をクリック
- 着せ替え：右上のWARDROBEから衣装を選択
- セーブ：右上の▣ボタン
- セーブデータ：利用中のブラウザのlocalStorageに保存

## 技術メモ

- 静的サイトとして配信します。サーバーサイド処理はありません。
- Three.jsはjsDelivr CDNから読み込みます。利用者のブラウザでインターネット接続が必要です。
- Cloudflare Pagesのビルド工程は不要です。
- キャラクターはThree.jsのプリミティブ形状による仮モデルです。GLB/GLTFモデルなどへ差し替えて拡張できます。
