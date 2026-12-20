---
title: "Vercelでの環境変数の設定"
description: "Vercelの管理画面での登録手順、3つの環境の使い分け、ConfigとSecretの違い、CLIでの取得方法"
order: 5
type: detail
difficulty: beginner
tags: [vercel, env, deploy]
estimatedMinutes: 7
status: published
---
# Vercelでの環境変数の設定

## 解説

**Vercel** は、GitHubリポジトリと連携してWebアプリを公開できるサービスです。`.env` はコミットしないため、Vercel がリポジトリからコードを取得しても、環境変数の値は含まれていません。そこで、Vercel の管理画面に値を登録します。

```text
[ 自分のPC ]                [ GitHub ]               [ Vercel ]
  コード      ──(push)──>     コード    ──(連携)──>    コード
  .env.local  ──✕ コミットしない                       環境変数（管理画面で登録）
```

### 3つの環境

環境変数は、どの環境で使うかを選んで登録します。

| 環境 | 使われる場面 |
|------|--------------|
| **Production** | 本番の公開サイト（通常は `main` ブランチへのプッシュ） |
| **Preview** | 本番以外のブランチやプルリクエストの確認用サイト |
| **Development** | 自分のPCでの開発（`vercel dev` や `vercel env pull` で使う） |

Preview で本番のデータベースを操作してしまわないよう、Production とは別の値を登録するのが安全です。

### ConfigとSecret

登録時には値の種類（**Type**）を選びます。

| 種類 | 保存後の値 | 用途 |
|------|------------|------|
| **Config** | 権限のあるメンバーが確認できる | サイト名、公開してよいURLなど |
| **Secret** | 画面で確認できない（書き込み専用） | APIキー、パスワードなど |

Secret は、以前 Sensitive と呼ばれていた種類です。保存した Secret を Config に戻すことはできないため、元の値はパスワード管理ツールなどに保管しておきましょう。

---

## サンプル

### 管理画面での登録手順

1. Vercel のダッシュボードで、対象のプロジェクトを選ぶ
2. サイドバーの **Environment Variables** を開く
3. 変数の名前（例: `WEATHER_API_KEY`）と値を入力する
4. **Type** を選ぶ（APIキーなら **Secret**）
5. 適用する環境を選び、**Save** を押す
6. プロジェクトを再デプロイする

変数が多いときは、`.env` の中身を名前の入力欄に貼り付けるか、**Import .env** でファイルを選ぶと、まとめて登録できます。

> [!NOTE]
> Vercel の画面は更新されることがあります。表示が異なる場合は [公式ドキュメント](https://vercel.com/docs/environment-variables/managing-environment-variables) を確認してください。

### Vercel CLI で操作する

ターミナルから操作できる **Vercel CLI** もあります。

```bash
# Vercel CLI をインストールしてログインする
npm install -g vercel
vercel login

# 今いるフォルダを Vercel のプロジェクトと紐づける
vercel link

# 登録済みの環境変数を一覧表示する
vercel env ls

# 環境変数を追加する（値は実行後に入力する）
vercel env add WEATHER_API_KEY --environment production

# Development の環境変数を .env.local に書き出す
vercel env pull
```

> [!CAUTION]
> `vercel env pull` は `.env.local` に書き込みます。手で書いた値がある場合は、実行前に別の場所へ控えておきましょう。書き出した `.env.local` も **コミットしてはいけません**。

---

## よくある間違い

### 1. 登録した後に再デプロイしていない

```text
❌ 環境変数を登録 → 公開中のサイトを見る → 反映されていない
✅ 環境変数を登録 → 再デプロイ → 反映される
```

環境変数の変更は **新しいデプロイにだけ** 反映されます。デプロイ済みのサイトは古い値のままです。

### 2. 適用する環境を間違える

```text
❌ Production だけに登録し、プルリクエストの確認用サイトで動かない
✅ 確認用サイトでも使う変数は、Preview にも登録する
```

### 3. 変数名が一致していない

```text
❌ コード: process.env.WEATHER_API_KEY / Vercel: WEATHER_APIKEY
✅ 両方とも WEATHER_API_KEY
```

手元では動くのに Vercel で動かないときは、**名前・環境・再デプロイ** の3つを順に確認しましょう。

### 4. Secretなら `NEXT_PUBLIC_` を付けても安全だと思い込む

Secret は、Vercel の画面で値を見えなくする仕組みです。`NEXT_PUBLIC_` を付けた変数はブラウザ用のコードに埋め込まれるため、登録時の種類に関係なく公開されます。

---

## 実用例

### 環境変数を追加するときの流れ

新しい外部APIを使う機能を追加する場合、次の順に進めると設定漏れを防げます。

| 順番 | 作業 | 場所 |
|------|------|------|
| 1 | 開発用のキーを書く | `.env.local` |
| 2 | 変数名を追記してコミットする | `.env.example` |
| 3 | Preview 用・Production 用のキーを登録する | Vercel |
| 4 | プルリクエストを作り、確認用サイトで動作を確かめる | GitHub / Vercel |
| 5 | マージして本番にデプロイする | GitHub / Vercel |

**デプロイより先に** 環境変数を登録しておけば、登録後に改めて再デプロイする必要はありません。

---

## 実習

### 課題1

次の状況の原因として考えられることを挙げてください。

> 自分のPCではAPIからデータを取得できるのに、Vercel の本番サイトでは `process.env.WEATHER_API_KEY` が `undefined` になる。

解答例：

- Vercel に環境変数を登録していない
- Production 以外の環境にだけ登録している
- 登録した後に再デプロイしていない
- 変数名のつづりがコードと違う

### 課題2

Vercel のプロジェクトを持っている場合は、次の操作を試してください。

1. 秘密情報ではない環境変数 `SITE_MESSAGE` を、種類を Config にして Preview と Production に別々の値で登録する
2. サーバー側のコードで `process.env.SITE_MESSAGE` を表示する
3. 確認用サイトと本番サイトで、表示される値が違うことを確認する
4. 確認が終わったら、変数の名前の右にある **⋯** メニューから削除する
