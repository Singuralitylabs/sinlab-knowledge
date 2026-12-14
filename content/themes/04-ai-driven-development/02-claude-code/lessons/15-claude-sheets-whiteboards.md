---
title: "Claude Sheets と Whiteboards"
description: "2026 年 11 月にベータ公開された Claude Sheets（スプレッドシート）と Claude Whiteboards（ホワイトボード）を中心に、Claude の 7 つの成果物タイプの全体像、基本操作、体験会運営とチーム開発のハンズオン、ChatGPT・Gemini・Excel・AWS Quick との違いを解説。"
order: 15
type: lecture
category: extension
difficulty: beginner
tags: [claude, sheets, whiteboards, artifacts, collaboration]
estimatedMinutes: 20
status: published
---

# Claude Sheets と Whiteboards

2026 年 11 月 10 日、Anthropic は **Claude Sheets**（スプレッドシート）と **Claude Whiteboards**（ホワイトボード）をベータ公開し、同じ日にダッシュボード機能を **Claude Data** と改称して一般提供にしました。これで Claude の会話から作れる「共有できる成果物」は、文書・スライド・デザイン・動画・ダッシュボード・表・ボードの 7 種類になりました。

これまで「Claude に表を作ってもらい、Excel や Google スプレッドシートに貼り付けて直す」という往復をしていた作業が、Claude の画面の中で完結します。しかも同じ表やボードを、チームのメンバーと Claude が同時に編集できます。このページでは、7 つの成果物タイプの全体像を押さえたうえで、Sheets と Whiteboards をシンラボの活動で実際に使ってみます。

> [!NOTE]
> 本記事の内容は **2026 年 12 月 11 日時点** のものです。対象は claude.ai の Web 版・デスクトップアプリで、**Pro / Max / Ultra / Team / Enterprise プラン**（Free プランでは使えません）を前提にしています。Claude Sheets と Claude Whiteboards は **ベータ版** のため、上限値や機能は今後変わる可能性があります。利用前に [Claude Sheets のヘルプ](https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets) など公式情報も確認してください。

## このページで学べること

- Claude の 7 つの成果物タイプ（Sheets / Whiteboards / Data / Docs / Slides / Design / Motion）の役割
- Claude Sheets の基本操作と、上限・未対応機能
- Claude Whiteboards の基本操作と、他ツールへの引き継ぎ方
- ハンズオン: 体験会の参加管理表を Sheets で作る / チーム開発のふりかえりを Whiteboards でまとめる
- ChatGPT・Gemini in Google スプレッドシート・Excel・AWS Quick との違い
- 使いどころと注意点

## Claude の 7 つの成果物タイプ

Claude の成果物（Artifact）は、会話の中で Claude が作り、人が同じ画面で直したりコメントしたりできる「共有できるページ」です。作った成果物は最初は自分だけが見られる状態で、必要に応じてチームに共有します。2026 年 12 月時点では、次の 7 タイプがあります。この 7 つは公式には「テンプレート」と呼ばれ、Claude の画面では **Artifacts** タブにまとまっています（新しい画面デザインでは「Library」→「New」から作ります）。テンプレートを使わずに Claude に作らせた自作ツールやミニアプリも、成果物の一種です。

![Claude の 7 つの成果物タイプ。数式付きの共有表 Sheets（ベータ・有料プラン）、アイデアを並べて整理する共有ボード Whiteboards（ベータ・有料プラン）、データにつないだダッシュボード Data（正式版・有料プラン、旧 Dashboards）、共同編集ドキュメント Docs、プレゼン資料 Slides、Web 画面やバナーのデザイン Design（いずれも Free を含む全プラン）、解説用のアニメーション動画 Motion（ベータ・Team / Enterprise）。それぞれの書き出し形式と置き換えのイメージを添えている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/seven-artifact-types.png)

| タイプ | 何を作るか | 主な書き出し・連携 | 置き換えのイメージ |
| --- | --- | --- | --- |
| **Sheets** | 数式付きの共有表 | .xlsx / CSV、Airtable・Asana・monday.com・Smartsheet へ送信 | Excel・Google スプレッドシート |
| **Whiteboards** | 図形・矢印・セクションで考えを並べる共有ボード | Docs・スライドへ変換、PNG 書き出し、Lucid・Miro・Zoho Vani へ送信 | Miro・FigJam |
| **Data** | クエリ付きのダッシュボード | データウェアハウスや分析ツールと接続 | Looker・Tableau |
| **Docs** | 共同編集ドキュメント | Word・PDF・Markdown・HTML・テキスト・Google ドキュメント | Word・Google ドキュメント |
| **Slides** | プレゼン資料 | PowerPoint・PDF・Google スライド | PowerPoint |
| **Design** | Web 画面・バナーなどのデザイン | .zip・PDF・PowerPoint・HTML | Figma・Canva |
| **Motion** | 解説用のアニメーション動画 | MP4 | 動画編集ツール |

利用できるプランはタイプごとに異なります。たとえば Docs は Free プランでも使えますが、Sheets・Whiteboards・Data は有料プランのみ、Motion は Team / Enterprise プランのみ（ベータ）です。

Design については [Claude Design との連携](/themes/04-ai-driven-development/02-claude-code/claude-design) で詳しく解説しています。このページでは、新しく加わった **Sheets** と **Whiteboards** を中心に扱います。

成果物の周辺では、次の機能も同じ時期に登場しています。

| 機能 | 公開 | 内容 |
| --- | --- | --- |
| インタラクティブコネクタ | 2026-11-10 | Adobe・Atlassian・Box・Notion などのアプリを会話の横に開き、そのまま操作したり Claude に変更を頼んだりできる |
| Claude Meetings（ベータ） | 2026-11-12 | ビデオ会議に Claude を参加させ、話しながら Docs や Whiteboards を作れる。Google Meet・Team / Enterprise プランが対象 |
| アプリとしてインストール（ベータ） | 2026-11-24 | デスクトップアプリ（Mac・Windows・Linux）で、テンプレートを使わずに作った自作ツールなどを独立したウィンドウのアプリとしてインストールできる。Free を含む全プランが対象。Docs・Slides・Sheets などのテンプレートは対象外 |
| Explore（ベータ） | 2026-12-09 | 成果物を見つけたり、コピーして使ったりできるギャラリー。公開ギャラリーは誰でも閲覧できる（EU・英国を除く）。組織内で共有された成果物を探せるのは Team / Enterprise プラン |

## Claude Sheets の基本

Claude Sheets は「Claude に組み込まれたスプレッドシート」です。会話で「〇〇の表を作って」と頼むと、Claude がタブ・数式・書式を整えた表を作ります。その表は普通のスプレッドシートとして自分でも直接編集でき、Claude にも続けて修正を頼めます。

### できること

| 項目 | 内容 |
| --- | --- |
| 表の機能 | 複数のタブ、タブをまたぐ数式（250 以上の関数）、条件付き書式、プルダウン、チェックボックス、グラフ、並べ替え・フィルタ、検索と置換 |
| 作り方 | Claude に会話で頼む / Artifacts タブの Sheets タイルから作る / CSV・Excel・Google スプレッドシートを取り込む / 空のシートから作る / 表を貼り付ける |
| Claude の編集 | Claude が変更したセルは枠で囲んで表示され、Undo カードで取り消せる（カードは数秒後か、自分がセルを編集すると消える） |
| 共同編集 | 共有したメンバーと Claude が、同じセルを同時に編集できる |
| 履歴 | 版履歴から以前の状態に戻せる（戻した版より後の編集は消える） |
| 書き出し | .xlsx または CSV でダウンロード。「Send to」で Airtable・Asana・monday.com・Smartsheet に送れる |
| 利用環境 | Web・デスクトップアプリ・iOS・Android |

### 上限と未対応の機能

| 項目 | 内容 |
| --- | --- |
| 大きさの上限 | 1 シートに **50 万を超える入力済みセル** を保持できる |
| まだ使えない | 複数選択のプルダウン、PDF での書き出し |
| 対応していない Excel 機能 | マクロ・VBA・Power Query・DAX・印刷レイアウト |
| 外部データ | コネクタから取得したデータをライブで表に流し込むことはできない |
| Claude Code | 公式ヘルプでは「Claude Code では使えない」とされている。ただし、Claude Docs コネクタを使える Claude Code（claude.ai から起動する Web 版など）では、コネクタ経由で Sheets を作成・編集できた（2026 年 12 月 14 日に筆者が確認） |

> [!TIP]
> 公開直後のニュース記事には「上限 10 万セル」「関数 144 個」といった古い数値が残っています。数値は必ず公式ヘルプで確認しましょう。

Anthropic は、Sheets の機能は現時点ではシンプルなもので、Excel の機能がすべて必要な場合は .xlsx / CSV で書き出すか、Excel 上で動く **Claude for Excel** を使うよう案内しています。ファイルを Excel や Google スプレッドシートに置いたまま作業したい場合も、**Claude for Excel** や **Claude for Google Workspace** を使います。

## Claude Whiteboards の基本

Claude Whiteboards は、話す・打ち込む・手描きするといった方法で出したアイデアを、図形や矢印、セクションで並べていく共有ボードです。ブレインストーミングやふりかえりのように「まず意見を出し、あとから整理する」作業に向いています。

| 項目 | 内容 |
| --- | --- |
| Claude による整理 | ばらばらのアイデアをテーマごとにまとめ直したり、手順をタイムラインに並べたり、足りない観点を提案したりできる |
| 範囲を囲んで質問 | ボードの一部をドラッグで囲み、その部分についてだけ Claude に質問できる |
| 共同編集 | 複数のメンバーがリアルタイムに書き込める。メンバーの見ている位置に画面を合わせて追いかけることもできる |
| 引き継ぎ | ボードを Docs やスライドに変換できる。PNG で書き出したり、Lucid・Miro・Zoho Vani へ送ったりもできる |
| 利用環境 | Web・デスクトップアプリ・モバイル |

Claude Whiteboards の整理は **ボードに書かれた内容だけ** をもとに行われます。接続しているアプリ（メールやカレンダーなど）の情報は参照しないため、必要な情報はボードに書き出しておきます。

## ハンズオン1: 体験会の参加管理表を Sheets で作る

![ハンズオン1の流れ。1 CSV から表を作ってもらう、2 欠席 2 回以上を色付け（青木さん・上田さんの行）、3 変更の枠表示と Undo を試す、4 上田さんの第 3 回を自分で出席に書き換え（色付けは青木さんだけ、第 3 回の欠席率は 50% から 25% に）、5 .xlsx でダウンロードして手元のアプリで開く](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/handson-sheets-flow.png)

Web 技術体験会の出欠記録から、回ごとの参加人数と欠席率を集計する表を作ります。実在の個人情報は使わず、次の架空データで試してください。

```csv
氏名,回,出欠
青木 太郎,第1回,出席
青木 太郎,第2回,欠席
青木 太郎,第3回,欠席
井上 花子,第1回,出席
井上 花子,第2回,出席
井上 花子,第3回,出席
上田 次郎,第1回,欠席
上田 次郎,第2回,出席
上田 次郎,第3回,欠席
江藤 さくら,第2回,出席
江藤 さくら,第3回,出席
```

### 手順

1. 上のデータを `attendance.csv` として保存し、Claude の会話に添付します（会話に貼り付けても構いません）。
2. 次のように頼みます。

```text
このCSVから、Claude Sheets で体験会の参加管理表を作ってください。
- 1つ目のタブ「名簿」に元データを入れる
- 2つ目のタブ「集計」に、回ごとの申込数・出席数・欠席率を数式で出す
- 欠席率の推移を折れ線グラフにする
```

3. Claude が表を作ったら、「集計」タブのセルをクリックして、欠席率が数式（例: 欠席数 ÷ 申込数）で計算されていることを確認します。
4. 続けて頼みます。

```text
名簿タブに「欠席回数」の列を追加して、欠席が2回以上の人の行を薄い赤で色付けしてください。
```

5. Claude が変更したセルが枠で囲まれて表示されることを確認します。試しに Undo カードで取り消し、もう一度頼み直してみましょう。Undo カードは数秒で消えるので、間に合わなかった場合は版履歴から戻せます（戻した版より後の編集は消えるので注意しましょう）。

   ![Claude Sheets の名簿タブ。Claude が追加した D 列「欠席回数」と、欠席 2 回以上の青木さん・上田さんの行が薄い赤で色付けされ、Claude が変更した範囲がオレンジの枠と「Claude」ラベルで示されている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-claude-edit.png)

6. 名簿の「上田 次郎」の第 3 回を「出席」に自分で書き換え、集計と色付けが自動で更新されることを確認します。

   ![上田さんの第 3 回を「出席」に書き換えた後の名簿タブ。上田さんの欠席回数が 1 になり、色付けは青木さんの行だけになっている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-after-manual-edit.png)

   ![書き換え後の集計タブ。申込数・出席数・欠席数・欠席率が数式で計算され、第 3 回の欠席率が 25% に変わり、欠席率の推移の折れ線グラフも更新されている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-summary-chart.png)

7. 最後に .xlsx で書き出し、Excel や Google スプレッドシートで開けることを確認します。

### 確認ポイント

| 確認すること | 期待する結果 |
| --- | --- |
| 集計が数式になっているか | 申込数は第 1〜3 回で 3・4・4 人、欠席率は約 33%・25%・50%。手順 6 の後は第 3 回が 25% に変わる |
| 条件付き書式 | 欠席 2 回以上の行が色付けされる（手順 4 の時点では青木さん・上田さん、手順 6 の後は青木さんのみ） |
| Claude の変更の見え方 | 変更箇所が枠で表示され、Undo できる |
| 書き出し | Excel や Google スプレッドシートで開ける。数式やグラフがどこまで引き継がれるかも確認する（ベータのため挙動が変わる可能性あり） |

> [!TIP]
> 運営メンバーとシートを共有すると、受付担当が出欠を入力しながら、別のメンバーが Claude に集計方法の変更を頼む、という分担ができます。

## ハンズオン2: チーム開発のふりかえりを Whiteboards でまとめる

チーム開発のスプリント終了後に、「良かったこと」「困ったこと」を出し合い、次のアクションまでまとめます。

### 手順

1. Claude に「スプリントのふりかえり用のホワイトボードを作って。『良かったこと』『困ったこと』『次にやること』の 3 つのエリアを用意して」と頼みます。
2. ボードをチームのメンバーに共有し、各自がアイデアを書き込みます。例として、次のような内容を貼ってみてください。

```text
良かったこと: PR のレビューが 1 日以内に返ってきた / デプロイ手順を README にまとめた
困ったこと: ブランチ名のルールがばらばら / テストが遅くて待ち時間が長い / 仕様の質問先が分からない / 環境変数の共有方法が決まっていない
```

![ふりかえりボードに意見を書き込んだ状態。「良かったこと」「困ったこと」「次にやること」の 3 つのエリアがあり、良かったことに 2 枚、困ったことに 4 枚の黄色い付箋が並んでいる](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/whiteboard-retro.png)

3. 意見が出そろったら「困ったことをテーマごとにまとめて」と頼み、Claude が内容をグループに分けることを確認します。

   ![グループ分け後のふりかえりボード。「困ったこと」の付箋が「ルールが決まっていない」（ブランチ名・環境変数）、「情報の置き場がない」（仕様の質問先）、「待ち時間が長い」（テスト）の 3 テーマに分かれている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/whiteboard-grouped.png)

4. 「困ったこと」のエリアをドラッグで囲み、「この中から、次のスプリントで取り組むアクションを 3 つに絞って」と頼みます。
5. できあがったアクション項目を「次にやること」エリアに置き、担当者を書き込みます。
6. 最後に「このボードをふりかえりの議事録として Docs にして」と頼み、文書として残します。

> [!NOTE]
> Claude Meetings（Team / Enterprise プラン、Google Meet）を使うと、ふりかえりの会議中に話しながらボードを作ることもできます。

## 他社サービスとの比較

AI が表や文書を作る機能は各社から出ていますが、「AI チャットの中に作業場所を作るか」「既存のオフィスアプリに AI を入れるか」で大きく 2 つに分かれます。

![AI が表や文書を作るサービスの 2 つの方向。AI チャットの中に作業場所を作るタイプは Claude Sheets / Whiteboards、ChatGPT の Space・Pages・Slides、AWS Quick Docs / Sheets / Slides。既存のオフィスアプリに AI を入れるタイプは Gemini in Google スプレッドシート、Copilot in Excel、Claude for Excel](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/ai-office-landscape.png)

| サービス | 公開時期 | 作業する場所 | 特徴 |
| --- | --- | --- | --- |
| **Claude Sheets / Whiteboards** | 2026-11-10（ベータ） | Claude の中 | 表とホワイトボードを人と Claude が同時に編集。有料プランのみ |
| **ChatGPT の Space・Pages・Slides** | 2026-09 発表 | ChatGPT の中 | 人とエージェントの共有ワークスペース、共同編集できる文書とスライド。独立した表計算製品は未提供（Excel・Google スプレッドシート用のアドインは提供） |
| **ChatGPT Work** | 2026-07 | ChatGPT の中 | 接続したアプリの情報から文書・表・スライドを作り、定期的なタスクも実行 |
| **Gemini in Google スプレッドシート** | 2026-04 | Google スプレッドシートの中 | 1 つの指示で表全体（ピボット・数式・グラフ）を作成。公開時は英語のみで、2026 年 6 月に日本語を含む 28 言語が追加 |
| **Copilot in Excel（旧称エージェントモード）** | 2025-12（Web 版で一般提供） | Excel の中 | 編集モードで Copilot がブックを直接作成・編集。現在は Windows・Mac・Web で利用できる。Copilot を使える Microsoft 365 サブスクリプション（Premium や法人向け Copilot など）が必要 |
| **AWS Quick（Quick Docs / Sheets / Slides）** | 2026-11-30 発表 | AWS の AI ワークスペースの中 | 人と AI エージェントが同じファイルを編集し、エージェントは変更履歴付きで編集でき、データ更新は出所付きの提案として表示される。Quick Docs は 2026 年 12 月、Quick Sheets・Slides は 2027 年 1 月にプレビュー開始予定 |

選ぶときは、次の 3 つの軸で考えると分かりやすくなります。

| 軸 | 考え方 |
| --- | --- |
| どこで作業するか | 普段 Claude で作業しているなら Claude Sheets。Excel や Google スプレッドシートが仕事の中心なら、そのアプリの AI 機能が自然 |
| 人と AI が同時に編集できるか | Claude、ChatGPT（Space・Pages）、AWS Quick は、人と AI が同じファイルを編集する前提で作られている |
| 費用・プラン | Claude Sheets / Whiteboards は有料プランのみ、Excel は Copilot を使える Microsoft 365、Gemini は対象の Google Workspace / Google AI プランが必要。体験会などで扱う場合は、参加者のプランを事前に確認する |

なお、今回比較した AI チャット系のサービスの中で、共有ホワイトボードまで備えるのは 2026 年 12 月時点では Claude だけです（Miro や FigJam など専用のホワイトボードツールにも AI 機能はあります）。

## 使いどころと注意点

| 場面 | おすすめ |
| --- | --- |
| 体験会の名簿、タスク一覧、簡単な集計 | Claude Sheets |
| ブレインストーミング、ふりかえり、アイデア整理 | Claude Whiteboards |
| マクロ・VBA・Power Query など Excel 固有の機能が必要な表、Excel のまま扱う必要があるファイル | Excel（必要なら Claude for Excel） |
| 社内データベースの数値を継続的に見る | Claude Data |

> [!WARNING]
> - **ベータ版** のため、機能や上限が予告なく変わることがあります。大切なデータは .xlsx などで書き出して手元にも残しておきましょう。
> - 使用量は契約プランの利用上限に数えられます。
> - HIPAA 対応の構成の組織では使えません。ゼロデータ保持（ZDR）の組織ではチャットと Cowork で使えますが、作った Sheets や Whiteboards は ZDR の対象外です。業務データを扱う場合は組織のルールを確認してください。
> - Team プランでは最初から有効ですが、Enterprise プランでは管理者が有効にするまで使えません。

## まとめ

- Claude の成果物は **Sheets / Whiteboards / Data / Docs / Slides / Design / Motion** の 7 タイプ。2026 年 11 月に Sheets と Whiteboards がベータで加わった
- **Claude Sheets** は数式・条件付き書式・グラフを備えた共有表。Claude の変更は枠で表示され、Undo と版履歴で戻せる。.xlsx / CSV で書き出せる
- **Claude Whiteboards** はアイデアの整理やまとめ直しを Claude に任せられる共有ボード。Docs やスライドに変換して記録に残せる
- 他社は「AI チャットの中に作業場所を作る」（ChatGPT・AWS Quick）と「既存アプリに AI を入れる」（Gemini・Excel）に分かれる
- 有料プランのみ・ベータ版である点に注意し、マクロなど Excel 固有の機能が必要な表は Excel に任せる

## 関連ページ

- [Claude Design との連携](/themes/04-ai-driven-development/02-claude-code/claude-design) — 7 タイプの 1 つ、Design の使い方と Claude Code への引き継ぎ
- [Claude Cowork](/themes/04-ai-driven-development/02-claude-code/cowork) — 資料作成などの知識労働を Claude に任せる仕組み
- [Claude Code Projects](/themes/04-ai-driven-development/02-claude-code/projects) — 複数の作業を並列で進める仕組み

## 参考リソース

- [Introducing Claude Whiteboards, Claude Sheets, and Claude Data (Anthropic)](https://claude.com/blog/sheets-whiteboards-data)
- [More ways to work with Claude Sheets, Whiteboards, and interactive connectors (Anthropic)](https://claude.com/resources/articles/more-ways-to-work-with-claude-sheets-whiteboards-and-interactive-connectors)
- [Get started with Claude Sheets (Claude Help Center)](https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets)
- [Get started with Claude Whiteboards (Claude Help Center)](https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards)
- [What are artifacts and how do I use them? (Claude Help Center)](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
- [Introducing Claude Meetings (Anthropic)](https://claude.com/blog/claude-meetings)
- [Install an artifact as an app (Claude Help Center)](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)
- [Explore is now in beta (Anthropic)](https://claude.com/changelog/explore-is-now-in-beta)
- [DevDay 2026 Recap (OpenAI)](https://openai.com/index/devday-2026-recap/)
- [ChatGPT for your most ambitious work (OpenAI)](https://openai.com/index/chatgpt-for-your-most-ambitious-work)
- [ChatGPT for Excel (OpenAI)](https://openai.com/index/chatgpt-for-excel/)
- [OpenAI takes on Microsoft with ChatGPT's own office suite (TechCrunch)](https://techcrunch.com/2026/09/29/openai-takes-on-microsoft-with-the-launch-of-what-feels-a-whole-lot-like-chatgpts-own-office-suite/)
- [Expanded language support for building and editing spreadsheets with Gemini (Google Workspace Updates)](https://workspaceupdates.googleblog.com/2026/06/expanded-language-support-for-gemini-in-sheets.html)
- [Build and edit complex spreadsheets with Gemini in Google Sheets (Google Workspace Updates)](https://workspaceupdates.googleblog.com/2026/04/build-and-edit-complex-spreadsheets-with-Gemini-in-Google-Sheets.html)
- [Frequently asked questions about Copilot in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/frequently-asked-questions-about-copilot-in-excel)
- [Agent Mode in Excel is now generally available on Excel for web (Microsoft)](https://techcommunity.microsoft.com/blog/excelblog/agent-mode-in-excel-is-now-generally-available-on-excel-for-web/4476092)
- [AWS Quick: AI for work (About Amazon)](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)
