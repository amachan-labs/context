# Portfolio

Next.js 15 + TypeScript + Tailwind CSS で作ったポートフォリオサイト。

## 開発

```bash
npm install
npm run dev
```

開発サーバーは http://localhost:3000 で起動します。

## ビルド

```bash
npm run build
npm start
```

## 主な構成

- `src/app/` — App Router ベースのページ
  - `page.tsx` — Home
  - `about/` — About
  - `works/` — Works 一覧 + 個別ページ（動的ルート）
  - `contact/` — Contact
- `src/components/` — 共通コンポーネント（Nav / Footer）
- `src/data/works.ts` — 作品データ。ここを編集すれば作品が増減します。

## デプロイ

Vercel または Netlify にそのままデプロイできます。
GitHub 連携でこのブランチを指定すれば、自動でビルド・公開されます。

### Vercel

1. https://vercel.com/new からこのリポジトリを import
2. Framework は自動で Next.js が選択されます
3. Deploy ボタンを押すだけ

### Netlify

`@netlify/plugin-nextjs` が自動で適用されます。
ビルドコマンドは `npm run build`、公開ディレクトリは `.next` です。

## 作品の追加・編集

`src/data/works.ts` の `works` 配列に項目を追加してください。
画像ではなくグラデーションで仮のビジュアルを表示しています。
実画像に置き換える場合は、`color` を画像 URL に変更し、
`<div style={{ background: ... }}>` を `<Image>` に差し替えてください。
