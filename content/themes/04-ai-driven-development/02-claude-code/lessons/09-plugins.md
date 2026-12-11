---
title: "Plugins"
description: "Skills / Hooks / Agents / MCP をパッケージ化する Plugins と、プラグインのカタログである Marketplaces、インストールスコープを解説。"
order: 9
type: lecture
category: extension
difficulty: intermediate
tags: [claude-code, ai-coding, plugins]
estimatedMinutes: 10
status: published
---
# Plugins

Skills、Hooks、サブエージェント、MCP サーバーといった主要な拡張要素（さらに LSP サーバーやバックグラウンドモニターなども）を 1 つのパッケージにまとめて配布できる「Plugins」の仕組みと、プラグインを探して入れるためのカタログである「Marketplaces」を解説します。チームやコミュニティで共通の拡張機能を共有したいときの中核的な仕組みです。

## このページで学べること

- Plugin の構造（マニフェスト、`skills/` / `hooks/` / `agents/` / `.mcp.json` の同梱）
- 名前空間によるスキル参照（`/plugin-name:skill-name`）
- `/plugin` コマンドによる管理と、`--plugin-dir` を使ったローカル開発
- インストールスコープ（user / project / local）とチーム配布の考え方
- Marketplaces の位置付けと信頼区分（official / community / third-party）

## Plugins の概念

Plugin（プラグイン）は、Claude Code の拡張機能を 1 つのインストール可能なパッケージにまとめる仕組みです。主要なコンポーネントとして **Skills、Hooks、サブエージェント、MCP サーバー設定** を 1 つのユニットにバンドルでき、加えて LSP サーバー（`.lsp.json`）、バックグラウンドモニター（`monitors/`）、実行ファイル（`bin/`）、デフォルト設定（`settings.json`）も同梱可能です。さらに、hooks を JavaScript の関数として書ける **hooks モジュール** も同梱でき、Claude Code の画面にペインを描いたりコマンドを追加したりできます。hooks モジュールを持つプラグインは **mod** と呼ばれます。これらをまとめてリポジトリ間で再利用できます。

### プラグインのディレクトリ構造

```text
my-plugin/
├── .claude-plugin/
│   └── plugin.json   # マニフェスト（プラグイン名・バージョン・説明など）
├── skills/
│   ├── review/
│   │   └── SKILL.md  # コードレビュー用スキル
│   └── deploy/
│       └── SKILL.md  # デプロイ用スキル
├── hooks/
│   └── hooks.json    # イベント駆動の自動化ルール
├── agents/
│   └── security.md   # セキュリティ特化サブエージェント
└── .mcp.json         # MCP サーバー接続設定
```

| パス | 内容 |
| --- | --- |
| `.claude-plugin/plugin.json` | プラグインのメタデータ（名前・バージョン・説明など）を定義するマニフェスト |
| `skills/<name>/SKILL.md` | 再利用可能なワークフローやナレッジを定義するスキルディレクトリ |
| `commands/` | 旧形式のフラットな Markdown スキル（互換用。新規プラグインでは `skills/` を推奨） |
| `hooks/hooks.json` | イベント駆動の自動化ルールを定義する設定ファイル。`modules` キーに JavaScript のモジュールを指定すると mod になる |
| `agents/` | 専用のシステムプロンプトとツール制限を持つサブエージェント |
| `.mcp.json` | 外部サービス接続のための MCP サーバー設定 |

### 名前空間によるスキルの参照

プラグイン内のスキルは、プラグイン名をプレフィックスとした名前空間付きで公開されます。これにより、複数のプラグインが同じ名前のスキルを持っていても衝突しません。

```text
/my-plugin:review     ← my-plugin の review スキル
/my-plugin:deploy     ← my-plugin の deploy スキル
/other-plugin:review  ← 別プラグインの review（衝突しない）
```

### インストールとリポジトリ間の再利用

プラグインはパッケージとしてインストールできるため、チーム全体で統一された開発環境を簡単に共有できます。一度作成したプラグインを複数のリポジトリで再利用することで、設定のコピーペーストを排除し、メンテナンスを一元化できます。

```text
Plugin 作成 → 公開 / 共有 → 各リポジトリにインストール
```

プラグインの管理は Claude Code 内のスラッシュコマンド `/plugin` から行います。Marketplace 経由のインストールや一覧表示、削除はインタラクティブに操作できます。開発中のプラグインを動作確認したい場合は、`--plugin-dir` フラグでローカルパスを指定して読み込みます。変更を反映するときはセッション内で `/reload-plugins` を実行すれば、再起動なしで再読み込みできます。

```bash
# Claude Code 内でプラグイン管理 UI を開く
/plugin

# Marketplace のプラグインをインストール（@マーケットプレイス名 が必須）
# 例: 公式マーケットプレイス（claude-plugins-official）から GitHub プラグインを入れる
/plugin install <plugin-name>@<marketplace-name>
/plugin install github@claude-plugins-official

# 開発中のプラグインをローカルから読み込む
claude --plugin-dir ./my-plugin
```

### インストールスコープ

プラグインをインストールするときは **スコープ** を選びます。スコープによって、誰に対して有効になるかが変わります。

| スコープ | 有効になる範囲 | 設定の保存先 |
| --- | --- | --- |
| user（既定） | 自分の、このパソコン上のすべてのプロジェクト | ユーザー設定 |
| project | このリポジトリで作業する全員 | コミットする `.claude/settings.json` |
| local | 自分の、このリポジトリだけ | `.claude/settings.local.json`（コミットしない） |

チームで同じプラグインを使うなら **project スコープ** が中心になります。ただし、`.claude/settings.json` へのコミットで有効になるのは設定だけで、プラグイン本体は各メンバーのマシンにダウンロードされません。各メンバーはクローンごとに 1 回、インストールを実行します。

```bash
# シェルから project スコープでインストール（セットアップスクリプトにも書ける）
claude plugin install <plugin-name>@<marketplace-name> --scope project
```

> [!NOTE]
> user / local スコープで手元に入れたプラグインは、claude.ai/code などのクラウドセッションでは使えません。

> [!IMPORTANT]
> Plugins は Skills / Hooks / Agents / MCP を「束ねて配る」レイヤーです。個別に配布すると散らかりやすい拡張資産を、バージョン付きのパッケージとしてまとめられる点が価値の中核になります。

## Marketplaces（マーケットプレイス）

Marketplace（マーケットプレイス）は、`.claude-plugin/marketplace.json` を置いたリポジトリやディレクトリで、**プラグインの一覧と、それぞれの取得元を載せたカタログ** です。公式ドキュメントも「カタログであって、ホスティングするストアではない」と明記しています。プラグイン本体は、カタログに書かれた取得元（GitHub リポジトリなど）から取得されます。

マーケットプレイスは一度追加すれば、そこに載っているプラグインを名前で入れられます。公式マーケットプレイス（`claude-plugins-official`）は、ターミナルで初めて対話セッションを始めたときに自動で追加されます。

```bash
# マーケットプレイスを追加する（GitHub の owner/repo を指定）
/plugin marketplace add your-org/plugins

# 追加したマーケットプレイスからインストールする（@ の後ろはマーケットプレイスが登録された名前）
/plugin install formatter@your-org
```

| 役割 | 説明 |
| --- | --- |
| プラグインのカタログ | 作成したプラグインを一覧に登録し、他のユーザーやチームが `/plugin` の **Discover** タブで見つけてインストールできるようにします。配布物そのものは各プラグインの取得元に置きます |
| チーム / 組織での管理 | 組織用のマーケットプレイスに承認済みのプラグインを載せ、メンバー全員の環境を統一できます。管理者は managed settings で、マーケットプレイスの許可・禁止やプラグインの強制インストールも設定できます |
| 標準化された開発環境 | フォーマッター設定、lint ルール、デプロイ手順などをプラグインとして統一配布します |

### 信頼区分とエコシステム

マーケットプレイスは名前によって 3 つの区分に分かれます。

| 区分 | 例 |
| --- | --- |
| Official | `claude-plugins-official` など、Anthropic の公式マーケットプレイス |
| Community | `claude-community` など、Anthropic が運営するコミュニティ向けマーケットプレイス |
| Third-party | それ以外のすべて。同僚や自分の組織が公開するマーケットプレイスもここに入る |

どの区分でも、インストールしたプラグインはあなたの権限でコードを実行できます。入れる前に中身を確認しましょう。

プラグインを取り巻く仕組みも整ってきています。

- **[Claude Marketplace](https://claude.com/marketplace/plugins)**：公式マーケットプレイスの内容を Web で閲覧できるサイト（`/plugin marketplace add` で追加するマーケットプレイスとは別物です）
- **Context cost の表示**：公式マーケットプレイスのプラグインは、`/plugin` でインストール前に、コンテキストをどれだけ消費するかの目安を確認できます
- **`claude plugin eval`**：テストケースと採点基準でプラグインの効果を評価し、変更やモデル更新による劣化を検出できます

> [!TIP]
> まとめ: [Hooks](/themes/04-ai-driven-development/02-claude-code/hooks) は「LLM を介さない決定論的な自動化」、Plugins は「拡張機能のパッケージ化と配布」、Marketplaces は「プラグインを探して入れるためのカタログ」です。まずは `settings.json` に 1 つだけ Hooks を追加するところから始め、チームで共有したくなったら Plugin 化を検討しましょう。

## 関連ページ

- [Claude Cowork](/themes/04-ai-driven-development/02-claude-code/cowork) — 同じ Plugins の基盤の上に、業務領域別プラグインを揃えた「Knowledge Work」マーケットプレイスが用意されている
- [Plugins overview（公式ドキュメント）](https://code.claude.com/docs/en/plugins/overview)
- [Install and manage plugins（公式ドキュメント）](https://code.claude.com/docs/en/plugins/install)
- [Create a marketplace（公式ドキュメント）](https://code.claude.com/docs/en/plugins/create-marketplace)
- [Test plugins with evals（公式ドキュメント）](https://code.claude.com/docs/en/plugin-evals)
- [Skills（Plugin にバンドルして配布する）](https://code.claude.com/docs/en/skills)
