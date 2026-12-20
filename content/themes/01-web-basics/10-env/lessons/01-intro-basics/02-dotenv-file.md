---
title: ".envファイルの書き方と読み込み方"
description: ".envファイルの文法と、Node.js・Next.jsでの読み込み方、ファイルの使い分け"
order: 2
type: detail
difficulty: beginner
tags: [dotenv, env, nodejs, nextjs]
estimatedMinutes: 7
status: published
---
# .envファイルの書き方と読み込み方

## 解説

**`.env`**（読み方は「ドットエンブ」など）は、環境変数を `名前=値` の形で1行ずつ書いたテキストファイルです。プロジェクトのルートに置きます。

```text
my-app/
├── .env            ← 環境変数を書くファイル
├── .gitignore
├── index.js
└── package.json
```

### 基本の文法

| 書き方 | 例 | 内容 |
|--------|----|------|
| 基本形 | `APP_NAME=my-app` | `=` の前後にスペースを入れない |
| コメント | `# 開発用の設定` | `#` から行末までが無視される |
| クォート | `MESSAGE="hello world"` | スペースや記号を含む値を囲む |
| 空の値 | `API_KEY=` | 空文字になる |

> [!NOTE]
> `.env` には厳密な統一仕様がなく、クォートやスペースの扱いは読み込むツールによって少し違います。**スペースや `#` を含む値はクォートで囲む** と覚えておくと、違いの影響を受けにくくなります。

### .envは誰が読み込むのか

`.env` はただのテキストファイルなので、OSが自動で読み込むことはありません。次のいずれかが読み込んで、環境変数に変換します。

| 方法 | 使い方 |
|------|--------|
| Node.js の標準機能 | `node --env-file=.env index.js`（20.6 以降） |
| Next.js などのフレームワーク | 起動時に自動で読み込む |
| dotenv などのライブラリ | 標準機能が使えない環境で、コードから読み込む |

同じ名前の環境変数がすでにターミナルで設定されている場合は、Node.js でも Next.js でも **`.env` より既存の環境変数が優先** されます。

### ファイルの使い分け

Next.js では、複数の `.env` ファイルを使い分けられます。上にあるものほど優先されます。

| ファイル | 用途 |
|----------|------|
| `.env.development.local` / `.env.production.local` | 特定の環境で使う、自分のPC専用の値 |
| `.env.local` | 自分のPC専用の値。**APIキーなどはここに書く** |
| `.env.development` / `.env.production` | 特定の環境で使う初期値 |
| `.env` | すべての環境で使う初期値 |

`next dev` では `development`、`next build` と `next start` では `production` の名前が付いたファイルが使われます。

---

## サンプル

### .envファイル

```bash
# アプリの設定
APP_NAME=my-app
PORT=3000

# 外部サービスのAPIキー
API_KEY=dummy-key-12345

# スペースや # を含む値はクォートで囲む
MESSAGE="hello world"
DB_PASSWORD="abc#def"
```

### Node.js で読み込む

```js
// index.js
console.log(process.env.APP_NAME);
console.log(process.env.MESSAGE);
```

```bash
node --env-file=.env index.js
```

`package.json` の `scripts` に書いておくと、毎回オプションを打たずに済みます。

```json
{
  "scripts": {
    "start": "node --env-file=.env index.js"
  }
}
```

---

## 実行結果

```text
$ node --env-file=.env index.js
my-app
hello world

# 先にターミナルで渡した値が優先される
$ APP_NAME=from-shell node --env-file=.env index.js
from-shell
hello world

# ファイルが見つからない場合
$ node --env-file=.env.local index.js
node: .env.local: not found
```

---

## よくある間違い

### 1. `#` を含む値をクォートで囲まない

```text
❌ DB_PASSWORD=abc#def      ← # 以降がコメントとみなされ「abc」になる
✅ DB_PASSWORD="abc#def"
```

### 2. JavaScript や JSON のように書く

```text
❌ const API_KEY = "dummy-key-12345";
❌ "API_KEY": "dummy-key-12345",

✅ API_KEY=dummy-key-12345
```

### 3. 変更した後に再起動していない

```text
❌ .env を書き換えただけで、起動中のプログラムに反映されると思い込む
✅ プログラムを Ctrl + C で止めて、もう一度起動する
```

環境変数は起動時に渡されるため、動作中のプログラムには基本的に反映されません。開発サーバーが変更を検知して読み直すツールもありますが、反映されないときはまず再起動を試しましょう。

### 4. ファイル名や置き場所が違う

```text
❌ env.txt / .env.txt        ← 別のファイルとして扱われる
❌ src/.env                  ← ルートにないため読み込まれない
✅ .env（package.json と同じ階層）
```

> [!TIP]
> `.` で始まるファイルは、`ls` では表示されません。`ls -a` を使うと確認できます。

---

## 実用例

### 開発用と本番用で接続先を切り替える

コードは同じまま、渡す値だけを変えます。

```js
const response = await fetch(`${process.env.API_URL}/users`);
```

| 環境 | 設定する場所 | `API_URL` の値 |
|------|--------------|----------------|
| 自分のPC | `.env.local` | `http://localhost:4000` |
| 本番 | Vercel などの管理画面 | `https://api.example.com` |

本番の値を登録する方法は [Vercelでの環境変数の設定](/themes/01-web-basics/10-env/intro-basics/vercel-env) で解説します。

---

## 実習

### 課題1

1. 練習用のフォルダに `.env` を作り、`USER_NAME` に自分のニックネームを書いてください
2. `index.js` に `console.log("こんにちは、" + process.env.USER_NAME + "さん");` と書いてください
3. `node --env-file=.env index.js` と `node index.js` の結果を比べてください

### 課題2

次の `.env` には2つの問題があります。見つけて直してください。

```text
API-KEY=dummy-key-12345
DB_PASSWORD=pass#word
```

解答例：

```bash
API_KEY=dummy-key-12345
DB_PASSWORD="pass#word"
```

名前にハイフンは使わず、`#` を含む値はクォートで囲みます。
