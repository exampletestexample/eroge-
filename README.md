# 夜明け前の約束 — Cloudflare Workers Visual Novel

HTML/CSS/JavaScriptだけで動くブラウザ向けビジュアルノベルのスターターです。会話送り、選択肢、好感度、2種類のエンディング、AUTO、LOG、ローカルセーブを実装しています。

## GitHub → Cloudflare Workers

1. このZIPを展開し、内容をGitHubの新しいリポジトリのルートへアップロードします。
2. Cloudflare Dashboard の **Workers & Pages** → **Create application** → **GitHub** を選択。
3. GitHubを認証し、このリポジトリを選択します。
4. Root directory は `/`、Build command は空欄、Deploy command は `npx wrangler deploy` にします。
5. `Save and Deploy` を押します。
6. 以後、GitHubの `main` ブランチへpushすると自動デプロイされます。

`wrangler.toml` の `name` は `yoru-no-choice` です。Cloudflare側のWorker名も一致させてください。

## AIイラストの差し替え

`public/assets/` に画像を追加し、`public/index.html` と `public/style.css` の背景・キャラクター表示を差し替えてください。推奨ファイル名:
- `background-rooftop.webp` — 夜景背景
- `rin.png` — 凛の立ち絵（透過PNG推奨）

ゲーム本体は画像がなくても動作します。画像を使う場合は、権利・利用規約を確認したAI生成素材を使用してください。

## ローカル確認

簡易HTTPサーバーで `public/` を配信して `index.html` を開いてください。Cloudflareへ直接デプロイする場合はWorkers BuildsのGit連携を使えます。

## API確認

デプロイ後、`https://<worker名>.<subdomain>.workers.dev/health` にアクセスすると `{ "ok": true, "app": "yoru-no-choice" }` が返ります。
