---
title: ".envをGitにコミットしないルール"
description: ".gitignoreの設定、.env.exampleでの共有方法、誤ってコミットしたときの対処"
order: 4
type: detail
difficulty: beginner
tags: [git, gitignore, dotenv, security]
estimatedMinutes: 7
status: published
---
# .envをGitにコミットしないルール

## 解説

Gitは、コミットした内容をすべて **履歴** に残します。`.env` を一度でもコミットすると、次のコミットで削除しても、過去のコミットから誰でも中身を取り出せます。

```text
コミットA: .env を追加      ← APIキーが履歴に残る
    ↓
コミットB: .env を削除      ← 最新版からは消えるが、コミットAには残ったまま
```

### 守るべきルール

1. **最初のコミットより前に** `.gitignore` に `.env` を追加する
2. 実際の値の代わりに、見本の `.env.example` をコミットする
3. コミット前に `git status` で `.env` が含まれていないことを確認する
4. **非公開リポジトリでもコミットしない**（後から公開したり、メンバーが増えたりすることがある）

### .env.example の役割

`.env` をコミットしないと、他の人は「どの環境変数が必要か」がわかりません。そこで、**変数名とダミーの値だけ** を書いた `.env.example` を共有します。

| ファイル | 中身 | コミット |
|----------|------|----------|
| `.env` / `.env.local` | 実際の値 | ❌ しない |
| `.env.example` | 変数名、ダミーの値、取得方法のコメント | ✅ する |

> [!NOTE]
> Next.js のように、秘密でない初期値を `.env` に書いてコミットする使い方もあります。慣れないうちは「`.env.example` 以外はコミットしない」と決めておくのが安全です。

---

## コマンドサンプル

### .gitignore の設定

```bash
# .gitignore
# .env で始まるファイルをすべて無視する
.env*

# 見本のファイルだけは無視しない（必ず .env* より後に書く）
!.env.example
```

### 確認と修正

```bash
# .env が無視されているか、どのルールが効いているかを確認する
git check-ignore -v .env

# 追跡中のファイルに .env が含まれていないか確認する
git ls-files | grep "\.env"

# 過去に .env をコミットしたことがないか、全ブランチの履歴を確認する
git log --all --oneline -- .env

# 追跡済みの .env を、ファイルは残したままGitの管理から外す
git rm --cached .env
```

### .env.example の作成

```bash
# .env.example
# 天気APIのキー（サービスの管理画面で発行する）
WEATHER_API_KEY=your-api-key-here

# データベースの接続先
DATABASE_URL=postgresql://localhost:5432/mydb
```

---

## 実行結果

```text
$ git check-ignore -v .env
.gitignore:3:.env*	.env

$ git ls-files | grep "\.env"
.env.example
```

`git check-ignore` に何も表示されない場合、`.env` は無視されていません。`git ls-files` の結果は、`.env.example` だけになっていれば問題ありません。

---

## よくある間違い

### 1. コミットした後に `.gitignore` へ追加して安心する

```text
❌ .env をコミット済み → .gitignore に追加 → まだ追跡され続ける
✅ .gitignore に追加 → git rm --cached .env → コミット
```

`.gitignore` が効くのは、まだ追跡されていないファイルだけです。また、`git rm --cached` の後も **過去の履歴には残っています**。プッシュ済みなら、後述の手順でキーを無効化してください。

### 2. `.env.example` に本物の値を書く

```text
❌ API_KEY=（.env からコピーした本物の値）
✅ API_KEY=your-api-key-here
```

`.env` をコピーして `.env.example` を作ると、値を消し忘れやすくなります。変数名だけを書き写しましょう。

### 3. `.env` だけを無視して `.env.local` を忘れる

```text
❌ .env           ← .env.local や .env.production は無視されない
✅ .env*
   !.env.example
```

---

## 実用例

### 新しくプロジェクトに参加したとき

```bash
# 見本をコピーして、自分用の .env.local を作る
cp .env.example .env.local
```

コピーした後、`.env.local` に自分の値を書き込みます。すでに `.env.local` があると上書きされるので、先に `ls -a` で確認しましょう。

### .envをコミットしてしまったとき

対処は、プッシュしたかどうかで変わります。

| 状況 | 対処 |
|------|------|
| 直前のコミットに入れてしまい、まだプッシュしていない | 下のコマンドでコミットを作り直す |
| すでにプッシュした | **先にAPIキーを無効化・再発行** し、その後 `git rm --cached .env` で管理から外す |

```bash
# まだプッシュしていない場合：直前のコミットから .env を取り除く
# （先に .gitignore へ .env* を追加しておく）
git rm --cached .env
git add .gitignore
git commit --amend --no-edit
```

> [!CAUTION]
> プッシュした秘密情報は、漏れたものとして扱います。履歴を書き換えても、他の人のクローンやフォーク、GitHub上のキャッシュに残ることがあります。GitHubの公式ドキュメントでも、まず無効化・再発行することが案内されており、無効にしたキーであれば、通常は履歴の書き換えまでは必要ありません。

無効化の手順は [APIキーの安全な管理](/themes/01-web-basics/10-env/intro-basics/api-key-management) を参照してください。

### GitHubのプッシュ保護

GitHubには、秘密情報を含むプッシュを検知して止める **プッシュ保護**（push protection）があります。個人アカウントでは、公開リポジトリへのプッシュに対して標準で有効です。ただし、すべての形式のキーを検知できるわけではないため、`.gitignore` の代わりにはなりません。

---

## 実習

### 課題1

1. 練習用のリポジトリを作り、ダミーの値を書いた `.env` を用意してください
2. `git status` に `.env` が表示されることを確認してください
3. `.gitignore` に `.env*` と `!.env.example` を追加し、`.env` が表示されなくなることを確認してください
4. `.env.example` を作り、こちらは `git status` に表示されることを確認してください

### 課題2

履歴に残ることを、**ダミーの値だけを使って** 体験してください。

1. 別の練習用リポジトリで、`.gitignore` を作らずに `.env` をコミットしてください
2. `git rm --cached .env` を実行し、もう一度コミットしてください
3. `git show HEAD~1:.env` を実行し、過去のコミットから中身が読めることを確認してください
4. 確認が終わったら、練習用のフォルダを削除してください
