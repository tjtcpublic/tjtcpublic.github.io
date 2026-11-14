# Welcome | TypeScript + Vite

TypeScript と Vite で作った、GitHub Pages 向けのサンプルページです。

## ローカルで動かす

Node.js 20.19 以降を用意してから、次を実行します。

```sh
npm install
npm run dev
```

型チェックと本番ビルドは `npm run build`、ビルド結果の確認は `npm run preview` で行えます。

## GitHub Pages に公開する

`main` または `master` ブランチへ push すると、GitHub Actions がビルドして GitHub Pages にデプロイします。リポジトリの **Settings → Pages → Build and deployment** で **GitHub Actions** を選択してください。

Vite の base path は `/welcome/` に設定しているため、公開先は `https://tjtcpublic.github.io/welcome/` です。
