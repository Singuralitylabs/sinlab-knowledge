---
title: "環境変数と.envファイル入門 基礎編"
description: "環境変数の概念から、.envファイルの書き方、APIキーの安全な管理、Gitへのコミット禁止ルール、Vercelでの設定方法までを解説"
order: 1
type: lecture
difficulty: beginner
tags: [env, dotenv, api-key, security, git, vercel]
estimatedMinutes: 15
status: published
---
# 環境変数と.envファイル入門 基礎編

## はじめに

### 環境変数とは？

**環境変数**（Environment Variable）は、プログラムの **外側** から渡す設定値です。`名前=値` の組でOSが管理し、起動したプログラムはその値を読み取って動作を変えます。

たとえばAPIキーやデータベースの接続先をコードに直接書く代わりに環境変数として渡せば、コードには「`API_KEY` という名前の値を使う」とだけ書いておけます。

```text
コードに直接書く:  const apiKey = "dummy-key-12345";      ← 値がコードに残る
環境変数を使う:    const apiKey = process.env.API_KEY;    ← 値はコードの外にある
```

### なぜ環境変数を学ぶのか？

- **秘密情報を守れる**：APIキーやパスワードをコードから切り離し、GitHubなどへの流出を防ぎます
- **環境ごとに設定を切り替えられる**：同じコードのまま、開発用と本番用で別のデータベースやAPIに接続できます
- **多くのツールで必要になる**：外部APIを使うアプリの開発や、Vercel などへのデプロイでは、環境変数の設定がほぼ必ず登場します

この記事では、環境変数の基本と `.env` ファイルの書き方を押さえたうえで、**APIキーの管理・Gitへのコミット禁止ルール・Vercelでの設定** を解説します。

> [!NOTE]
> コマンド例は macOS / Linux（bash・zsh）を前提にしています。Windows の方は **Git Bash** または **WSL** を使うと、同じコマンドで進められます。コード例には Node.js を使いますが、考え方は他の言語でも同じです。

---

## 環境変数の基本

ターミナルでは `export` で環境変数を設定し、`$名前` で参照します。Node.js のプログラムからは `process.env.名前` で読み取ります。

```bash
# 環境変数を設定する
export APP_NAME=my-app

# 値を確認する
echo "$APP_NAME"

# Node.js から読み取る
node -e 'console.log(process.env.APP_NAME)'
```

`export` で設定した値が有効なのは、**そのターミナルと、そこから起動したプログラムだけ** です。ターミナルを閉じると消えます。

::detail{slug="what-is-env"}

---

## .envファイル

毎回 `export` を打つ代わりに、プロジェクトで使う環境変数をまとめて書いておくのが **`.env` ファイル** です。プロジェクトのルート（`package.json` と同じ階層）に置きます。

```bash
# .env
APP_NAME=my-app
API_KEY=dummy-key-12345
```

`.env` は置いただけでは読み込まれません。Node.js の `--env-file` オプションや、Next.js などのフレームワークの機能によって、起動時に環境変数として読み込まれます。

```bash
node --env-file=.env index.js
```

::detail{slug="dotenv-file"}

---

## APIキーの安全な管理

**APIキー** は、外部サービスを利用するときに「誰の利用か」を示す文字列です。他人に知られると、なりすましや高額請求、データの流出につながるため、パスワードと同じように扱います。

| 原則 | 内容 |
|------|------|
| コードに書かない | 環境変数から読み込む |
| ブラウザに渡さない | APIキーを使う処理はサーバー側で行う |
| 権限を最小限にする | 使う機能・金額・期限を絞って発行する |
| 漏れたらすぐ無効化する | ファイルを消すのではなく、キー自体を無効にする |

> [!WARNING]
> Next.js の `NEXT_PUBLIC_` や Vite の `VITE_` で始まる環境変数は、**ブラウザに配信されるコードに埋め込まれ、誰でも見られます**。秘密のAPIキーには使わないでください。

::detail{slug="api-key-management"}

---

## Gitへのコミット禁止ルール

`.env` は **Gitにコミットしない** のが原則です。一度コミットすると、後でファイルを削除しても履歴に残り続けます。プロジェクトを作ったら、最初のコミットより前に `.gitignore` へ追加しましょう。

```bash
# .gitignore
.env*
!.env.example
```

代わりに、変数名だけを書いた見本の **`.env.example`** をコミットし、必要な環境変数をチームで共有します。

| ファイル | 内容 | コミット |
|----------|------|----------|
| `.env` / `.env.local` | 実際の値 | ❌ しない |
| `.env.example` | 変数名とダミーの値 | ✅ する |

::detail{slug="git-ignore-env"}

---

## Vercelでの設定

`.env` をコミットしないので、GitHub経由でデプロイした **Vercel には値が届きません**。Vercel の管理画面で、同じ名前の環境変数を別途登録します。

1. Vercel のダッシュボードでプロジェクトを選ぶ
2. サイドバーの **Environment Variables** を開く
3. 名前と値を入力し、適用する環境（Production / Preview / Development）を選んで **Save** を押す
4. **再デプロイする**（変更は新しいデプロイにだけ反映される）

::detail{slug="vercel-env"}

---

## 基本操作まとめ

| やりたいこと | 方法 |
|--------------|------|
| 環境変数を設定する | `export APP_NAME=my-app` |
| 値を確認する | `echo "$APP_NAME"` |
| Node.js から読む | `process.env.APP_NAME` |
| `.env` を読み込んで起動する | `node --env-file=.env index.js` |
| `.env` が無視されているか確認する | `git check-ignore -v .env` |
| 追跡済みの `.env` をGitの管理から外す | `git rm --cached .env` |
| Vercel の開発用の値を取得する | `vercel env pull` |

---

## 実践演習：.envを使う小さなプログラムを作る

練習用の値だけを使い、`.env` の作成からコミットまでを通して体験します（Node.js 20.6 以降と Git が必要です）。

1. 練習用のフォルダを作り、Gitリポジトリにする

   ```bash
   mkdir env-practice
   cd env-practice
   git init
   ```

2. **最初に** `.gitignore` を作る

   ```bash
   printf '.env*\n!.env.example\n' > .gitignore
   ```

3. `.env`・`.env.example`・`index.js` を作る

   ```bash
   echo 'API_KEY=dummy-key-12345' > .env
   echo 'API_KEY=your-api-key-here' > .env.example
   echo 'console.log(process.env.API_KEY ? "API_KEY: 設定済み" : "API_KEY: 未設定");' > index.js
   ```

4. `.env` を読み込む場合と読み込まない場合の違いを確認する

   ```text
   $ node --env-file=.env index.js
   API_KEY: 設定済み

   $ node index.js
   API_KEY: 未設定
   ```

5. `git status` を実行し、`.env.example` は表示されるのに **`.env` は表示されない** ことを確認してからコミットする

   ```bash
   git status
   git add .
   git commit -m "環境変数の練習用プログラムを追加"
   ```

---

## まとめ

- **環境変数** は、プログラムの外側から渡す `名前=値` の設定値
- **`.env` ファイル** に環境変数をまとめて書き、起動時に読み込ませる
- **APIキー** はコードに書かず、ブラウザにも渡さない。漏れたらまず無効化する
- `.env` は **Gitにコミットせず**、見本の `.env.example` を共有する
- **Vercel** では管理画面で環境変数を登録し、変更したら再デプロイする

### 次のステップ

- [Git](/themes/01-web-basics/02-git) の [ファイルの管理](/themes/01-web-basics/02-git/intro-advanced/gitignore) で、`.gitignore` のパターンの書き方を詳しく学びましょう
- [ターミナル](/themes/01-web-basics/04-terminal) の [環境変数とPATH](/themes/01-web-basics/04-terminal/intro-advanced/env-and-path) で、コマンドの検索に使われる `PATH` の仕組みを確認しましょう
- AIツールを使って開発する場合は、[AI駆動開発のセキュリティとsecrets管理](/themes/04-ai-driven-development/03-development-practice/ai-security-secrets) で、AIに `.env` を読ませない方法も確認しましょう

### 参考リソース

- [Node.js: Environment Variables](https://nodejs.org/api/environment_variables.html)：`process.env` と `.env` ファイルの公式リファレンス（英語）
- [GitHub Docs: リポジトリからの機微なデータの削除](https://docs.github.com/ja/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)：秘密情報をコミットしてしまったときの対処
- [Vercel Docs: Environment Variables](https://vercel.com/docs/environment-variables)：Vercel の環境変数の公式ドキュメント（英語）
