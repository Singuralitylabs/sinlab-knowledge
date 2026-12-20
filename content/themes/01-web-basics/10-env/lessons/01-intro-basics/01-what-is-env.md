---
title: "環境変数の仕組み"
description: "環境変数の考え方と、ターミナルでの設定・確認方法、プログラムからの読み取り方"
order: 1
type: detail
difficulty: beginner
tags: [env, terminal, nodejs]
estimatedMinutes: 6
status: published
---
# 環境変数の仕組み

## 解説

**環境変数** は、OSがプログラムに渡す `名前=値` の組です。プログラムは起動したときに環境変数の一覧を受け取り、必要な値を名前で取り出します。

```text
[ ターミナル ]                         [ 起動したプログラム ]
  APP_NAME=my-app   ──(起動時にコピー)──>   process.env.APP_NAME
  API_URL=https://...                    process.env.API_URL
```

渡されるのは **コピー** です。プログラムの中で値を書き換えても、元のターミナルの値は変わりません。

### 環境変数に入れるもの

「**環境によって変わる値**」と「**人に見せられない値**」を環境変数にします。どこで動かしても同じ値は、コードに書いて構いません。

| 値 | 例 | 置き場所 |
|----|----|----------|
| 秘密情報 | APIキー、データベースのパスワード | 環境変数 |
| 環境ごとに変わる設定 | 接続先のURL、ログの詳しさ | 環境変数 |
| 常に同じ値 | 1ページの表示件数、消費税率の計算式 | コード |

### 命名のルール

- **大文字とアンダースコア** で書くのが慣習です（例: `DATABASE_URL`）
- 数字で始めることはできません
- ハイフン `-` は使えません（`API-KEY` ではなく `API_KEY`）
- macOS / Linux では大文字と小文字が区別されます

### 値はすべて文字列

環境変数の値は、数字や `true` / `false` を書いても **すべて文字列** として渡されます。数値や真偽値として使うときは、プログラム側で変換します。

---

## サンプル

### ターミナルでの設定と確認

```bash
# 環境変数を設定する（= の前後にスペースを入れない）
export APP_NAME=my-app

# 1つの値を確認する
echo "$APP_NAME"

# 名前の一部で探す（値も画面に表示される点に注意）
env | grep APP_

# 設定を取り消す
unset APP_NAME

# 1回のコマンドにだけ環境変数を渡す
APP_NAME=my-app node index.js
```

### Node.js での読み取り

```js
// 文字列として読み取る
const appName = process.env.APP_NAME;

// 未設定のときの初期値を決めておき、数値に変換する
const port = Number(process.env.PORT ?? 3000);

// "true" という文字列と比較して真偽値にする
const debug = process.env.DEBUG === "true";
```

---

## 実行結果

```text
$ export APP_NAME=my-app
$ node -e 'console.log(process.env.APP_NAME)'
my-app

$ unset APP_NAME
$ node -e 'console.log(process.env.APP_NAME)'
undefined
```

設定されていない環境変数を読むと、エラーではなく `undefined` になります。

---

## よくある間違い

### 1. `=` の前後にスペースを入れる

```text
❌ export APP_NAME = my-app
✅ export APP_NAME=my-app
```

### 2. `export` を付け忘れる

```text
❌ APP_NAME=my-app
   node index.js             ← プログラムには渡らない

✅ export APP_NAME=my-app
   node index.js
```

`export` を付けない値は **シェル変数** と呼ばれ、そのターミナルの中でしか使えません。

### 3. `"false"` を真偽値だと思い込む

```js
// ❌ DEBUG=false でも実行される（"false" は空でない文字列なので真になる）
if (process.env.DEBUG) {
  console.log("デバッグモード");
}

// ✅ 文字列として比較する
if (process.env.DEBUG === "true") {
  console.log("デバッグモード");
}
```

### 4. 別のターミナルでも使えると思い込む

`export` した値は、別のタブやウィンドウには引き継がれません。プロジェクトで使う値は、次の [.envファイルの書き方と読み込み方](/themes/01-web-basics/10-env/intro-basics/dotenv-file) の方法でファイルにまとめておくと、毎回設定せずに済みます。

---

## 実用例

### 必要な環境変数がないときに早めに止める

未設定のまま動き続けると、後の処理で原因のわかりにくいエラーになります。起動直後に確認し、足りない変数の名前を表示して止めましょう。

```js
const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error("環境変数 API_KEY が設定されていません");
}
```

> [!TIP]
> エラーメッセージに書くのは **変数の名前だけ** にします。値を表示すると、ログから秘密情報が漏れる原因になります。

---

## 実習

### 課題1

1. `export GREETING=hello` を実行し、`echo "$GREETING"` で値を確認してください
2. 新しいターミナルを開いて `echo "$GREETING"` を実行し、何も表示されないことを確認してください
3. 元のターミナルで `unset GREETING` を実行し、値が消えたことを確認してください

### 課題2

次の値を「環境変数にするもの」と「コードに書いてよいもの」に分けてください。

- 決済サービスのAPIキー
- 曜日の名前の一覧
- データベースの接続先URL

解答例：

| 値 | 置き場所 | 理由 |
|----|----------|------|
| 決済サービスのAPIキー | 環境変数 | 秘密情報だから |
| 曜日の名前の一覧 | コード | どの環境でも同じ値だから |
| データベースの接続先URL | 環境変数 | 環境ごとに変わり、パスワードを含むこともあるから |
