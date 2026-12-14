---
title: "Claude Sheets と Whiteboards"
description: "2026 年 11 月にベータ公開された Claude Sheets（スプレッドシート）と Claude Whiteboards（ホワイトボード）を、実際の画面で解説。会話で頼むだけで数式とグラフの入った表や、意見を整理するボードができる便利さと、Claude の 7 つの成果物タイプ、他社サービスとの違い、使う前の注意点をまとめる。"
order: 15
type: lecture
category: extension
difficulty: beginner
tags: [claude, sheets, whiteboards, artifacts, collaboration]
estimatedMinutes: 15
status: published
---

# Claude Sheets と Whiteboards

「Claude に表を作ってもらったけれど、結局 Excel に貼り付けて直している」「会議のメモはあるのに、整理するのが面倒」。そんな作業を Claude の画面の中で終わらせるのが、2026 年 11 月 10 日にベータ公開された **Claude Sheets**（スプレッドシート）と **Claude Whiteboards**（ホワイトボード）です。

どちらも、会話で頼むと Claude が表やボードを作り、そのまま自分でも直せて、チームのメンバーとも同時に編集できます。このページでは、体験会の参加管理とチーム開発のふりかえりを例に、実際の画面で何ができて何が楽になるのかを見ていきます。

> [!NOTE]
> 本記事の内容は **2026 年 12 月 14 日時点** のものです。対象は claude.ai の Web 版・デスクトップアプリで、**Pro / Max / Ultra / Team / Enterprise プラン**（Free プランでは使えません）を前提にしています。Claude Sheets と Claude Whiteboards は **ベータ版** のため、上限値や機能は今後変わる可能性があります。利用前に [Claude Sheets のヘルプ](https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets) など公式情報も確認してください。

## このページで学べること

- Claude Sheets で何ができて、何が楽になるか（画面つき）
- Claude Whiteboards で何ができて、何が楽になるか（画面つき）
- Claude の 7 つの成果物タイプ（Sheets / Whiteboards / Data / Docs / Slides / Design / Motion）の位置づけ
- ChatGPT・Gemini in Google スプレッドシート・Excel・AWS Quick との違い
- 使う前に知っておきたい上限と注意点

## ひと目で分かる Sheets と Whiteboards

**Claude Sheets** は「Claude に組み込まれたスプレッドシート」、**Claude Whiteboards** は「Claude と一緒に考える共有ボード」です。どちらも Claude の会話から作る「成果物（Artifact）」の一種で、作ったものは最初は自分だけが見られ、必要に応じてチームに共有します。

<!-- 画像（撮影待ち）: Library → New に成果物タイプのタイルが並ぶ画面 -->

| | Claude Sheets | Claude Whiteboards |
| --- | --- | --- |
| ひと言でいうと | 数式・グラフ入りの共有表 | 図形や矢印、セクションでアイデアを並べる共有ボード |
| Claude に頼めること | 表を作る、列を足す、数式やグラフ・色付けを入れる | 意見をテーマごとにまとめる、アクションに絞る、議事録にする |
| 向いている場面 | 名簿、タスク一覧、簡単な集計 | ブレインストーミング、ふりかえり、アイデア整理 |
| 持ち出し先 | .xlsx / CSV、Airtable・Asana・monday.com・Smartsheet | Docs・スライド、PNG、Lucid・Miro・Zoho Vani |

## Claude Sheets：頼むだけで表ができ、そのまま直せる

ここでは、Web 技術体験会の出欠記録（架空のデータ）から参加管理表を作った例で、Sheets の便利なところを 4 つ紹介します。

### 1. 会話で頼むと、数式とグラフの入った表ができる

出欠記録の CSV を添付して「名簿と集計のタブに分けて、欠席率の推移をグラフにして」と頼むだけで、Claude がタブ・数式・書式・グラフを整えた表を作ります。できた表には、そのまま会話で続けて修正を頼めます。

<!-- 画像（撮影待ち）: チャットと参加管理表が左右に並んだ画面 -->

できあがった「集計」タブでは、申込数・出席数・欠席数・欠席率がすべて数式で計算され、欠席率の折れ線グラフもセルの値から描かれています。セルをクリックすれば、数式バーで中身を確かめられます（画面は次の「3.」で紹介します）。

### 2. Claude が変えたところが枠で見え、すぐ取り消せる

続けて「欠席回数の列を足して、欠席 2 回以上の人の行を薄い赤にして」と頼むと、Claude が列と条件付き書式を追加します。Claude が変更したセルはオレンジの枠と「Claude」ラベルで囲まれるので、どこが変わったか一目で分かります。

![Claude が変更した直後の名簿タブ。追加された D 列「欠席回数」がオレンジの枠と「Claude」ラベルで囲まれ、欠席 2 回以上の青木さん・上田さんの行が薄い赤で色付けされている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-claude-edit.png)

意図と違う変更だったら、画面に出る Undo カードですぐ取り消せます。Undo カードは数秒後か、自分がセルを編集すると消えますが、その場合も版履歴から以前の状態に戻せます（戻した版より後の編集は消えるので注意しましょう）。

### 3. 自分で直しても、数式と色付けがついてくる

Claude が作った表は、普通のスプレッドシートとして自分でも直接編集できます。たとえば名簿の「上田 次郎」の第 3 回を「出席」に書き換えると、欠席回数が 1 に減って行の色が消え、集計タブの第 3 回の欠席率も 50% から 25% に変わります。グラフも自動で描き直されます。

![上田さんの第 3 回を自分で「出席」に書き換えた後の名簿タブ。上田さんの欠席回数が 1 になり、色付けは青木さんの行だけになっている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-after-manual-edit.png)

![書き換え後の集計タブ。申込数・出席数・欠席数・欠席率が数式で計算され、第 3 回の欠席率が 25% に変わり、欠席率の推移の折れ線グラフも更新されている。選択中の欠席率のセルの数式 =IF(B4=0, "", D4/B4) が数式バーに表示されている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/sheets-summary-chart.png)

「Claude に作ってもらう → 自分で手直しする → また Claude に頼む」を、表を貼り付け直すことなく同じ画面で繰り返せるのが、Sheets のいちばんの利点です。

### 4. チームで同時に編集し、ほかのツールへ持ち出せる

表を共有すると、メンバーと Claude が同じセルを同時に編集できます。体験会なら、受付担当が出欠を入力しながら、別のメンバーが Claude に集計方法の変更を頼む、という分担ができます。Excel などで続きを作業したいときは、.xlsx や CSV でダウンロードするか、「Send to」で Airtable・Asana・monday.com・Smartsheet に送れます。

<!-- 画像（撮影待ち）: .xlsx ダウンロードと Send to が見える書き出しメニュー -->

このほか、複数のタブ、タブをまたぐ数式（250 以上の関数）、プルダウン、チェックボックス、並べ替え・フィルタ、検索と置換にも対応しています。表は会話で頼むほか、Artifacts タブ（新しい画面デザインでは Library →「New」）の Sheets タイルから空の表を作ったり、CSV・Excel・Google スプレッドシートを取り込んだりしても作れます。Web・デスクトップアプリ・iOS・Android で使えます。

## Claude Whiteboards：アイデアを並べて、Claude と一緒にまとめる

次は、チーム開発のスプリント終了後のふりかえりを例に、Whiteboards の便利なところを 3 つ紹介します。

### 1. 意見を付箋のように並べられる

Claude に「ふりかえり用のボードを作って。『良かったこと』『困ったこと』『次にやること』の 3 つのエリアを用意して」と頼むと、エリア分けされたボードができます。メンバーに共有すれば、各自が意見を書き込めます。アイデアは打ち込むだけでなく、話したり手描きしたりして出すこともできます。

![ふりかえりボードに意見を書き込んだ状態。「良かったこと」「困ったこと」「次にやること」の 3 つのエリアがあり、良かったことに 2 枚、困ったことに 4 枚の黄色い付箋が並んでいる](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/whiteboard-retro.png)

### 2. ばらばらの意見を、Claude がテーマごとにまとめ直す

意見が出そろったら「困ったことをテーマごとにまとめて」と頼むだけで、Claude が付箋をグループに分け、見出しをつけて並べ直します。手で動かして分類する手間を大きく減らせます。

![グループ分け後のふりかえりボード。「困ったこと」の付箋が「ルールが決まっていない」（ブランチ名・環境変数）、「情報の置き場がない」（仕様の質問先）、「待ち時間が長い」（テスト）の 3 テーマに分かれている](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/whiteboard-grouped.png)

ボードの一部をドラッグで囲めば、その範囲についてだけ Claude に頼めます。たとえば「困ったこと」を囲んで「次のスプリントで取り組むアクションを 3 つに絞って」と頼めば、アクションの候補を出してくれます。「次にやること」のエリアに置いて担当者を書き込めば完成です。このほか、手順をタイムラインに並べたり、足りない観点を提案したりもできます。

<!-- 画像（撮影待ち）: 「次にやること」に担当者つきのアクションが入った完成ボード -->

### 3. 結論を文書やほかのツールに引き継げる

まとまったボードは「このボードをふりかえりの議事録として Docs にして」と頼めば文書になり、スライドにもできます。PNG で書き出したり、Lucid・Miro・Zoho Vani に送ったりもできるので、チームがふだん使っているツールに結論を残せます。

<!-- 画像（撮影待ち）: ボードから作った議事録の Docs -->

複数のメンバーがリアルタイムに書き込めるほか、メンバーの見ている位置に画面を合わせて追いかけることもできます。Web・デスクトップアプリ・モバイルで使えます。

> [!NOTE]
> Claude による整理は **ボードに書かれた内容だけ** をもとに行われ、接続しているアプリ（メールやカレンダーなど）の情報は参照しません。必要な情報はボードに書き出しておきましょう。

> [!NOTE]
> Claude Meetings（Team / Enterprise プラン、Google Meet）を使うと、ふりかえりの会議中に話しながらボードを作ることもできます。

## 試してみよう

ここまでの例は、次の架空データとプロンプトで再現できます。実在の個人情報は使わないでください。

![Sheets を試す流れ。1 CSV から表を作ってもらう、2 欠席 2 回以上を色付け（青木さん・上田さんの行）、3 変更の枠表示と Undo を試す、4 上田さんの第 3 回を自分で出席に書き換え（色付けは青木さんだけ、第 3 回の欠席率は 50% から 25% に）、5 .xlsx でダウンロードして手元のアプリで開く](/content-assets/04-ai-driven-development/02-claude-code/images/claude-sheets-whiteboards/handson-sheets-flow.png)

**Sheets**：次の CSV を `attendance.csv` として保存して会話に添付し（貼り付けても構いません）、プロンプトを順に送ります。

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

```text
このCSVから、Claude Sheets で体験会の参加管理表を作ってください。
- 1つ目のタブ「名簿」に元データを入れる
- 2つ目のタブ「集計」に、回ごとの申込数・出席数・欠席率を数式で出す
- 欠席率の推移を折れ線グラフにする
```

```text
名簿タブに「欠席回数」の列を追加して、欠席が2回以上の人の行を薄い赤で色付けしてください。
```

集計の申込数が第 1〜3 回で 3・4・4 人、欠席率が約 33%・25%・50% になり、青木さんと上田さんの行が色付けされれば成功です。そのあと上田さんの第 3 回を自分で「出席」に書き換え、色付けが青木さんだけになり、第 3 回の欠席率が 25% に変わることも確かめましょう。最後に .xlsx で書き出して、Excel や Google スプレッドシートで開けるか、数式やグラフがどこまで引き継がれるかも見ておくと安心です（ベータのため挙動が変わる可能性があります）。

**Whiteboards**：ふりかえり用のボードを作ってもらい、次の内容を付箋として書き込んでから、「困ったことをテーマごとにまとめて」と頼みます。

```text
良かったこと: PR のレビューが 1 日以内に返ってきた / デプロイ手順を README にまとめた
困ったこと: ブランチ名のルールがばらばら / テストが遅くて待ち時間が長い / 仕様の質問先が分からない / 環境変数の共有方法が決まっていない
```

## Claude の 7 つの成果物タイプ

Sheets と Whiteboards は、Claude の会話から作れる成果物の 7 タイプのうちの 2 つです。同じ 2026 年 11 月 10 日には、ダッシュボード機能が **Claude Data** と改称されて一般提供になりました。7 タイプは公式には「テンプレート」と呼ばれ、Artifacts タブ（新しい画面デザインでは Library →「New」）から作れます。テンプレートを使わずに Claude に作らせた自作ツールやミニアプリも、成果物の一種です。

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

Docs・Slides・Design は Free プランでも使えますが、Sheets・Whiteboards・Data は有料プランのみ、Motion は Team / Enterprise プランのみ（ベータ）です。Design については [Claude Design との連携](/themes/04-ai-driven-development/02-claude-code/claude-design) で詳しく解説しています。

成果物の周辺では、次の機能も同じ時期に登場しています。

| 機能 | 公開 | 内容 |
| --- | --- | --- |
| インタラクティブコネクタ | 2026-11-10 | Adobe・Atlassian・Box・Notion などのアプリを会話の横に開き、そのまま操作したり Claude に変更を頼んだりできる |
| Claude Meetings（ベータ） | 2026-11-12 | ビデオ会議に Claude を参加させ、話しながら Docs や Whiteboards を作れる。Google Meet・Team / Enterprise プランが対象 |
| アプリとしてインストール（ベータ） | 2026-11-24 | デスクトップアプリ（Mac・Windows・Linux）で、テンプレートを使わずに作った自作ツールなどを独立したウィンドウのアプリとしてインストールできる。Free を含む全プランが対象。Docs・Slides・Sheets などのテンプレートは対象外 |
| Explore（ベータ） | 2026-12-09 | 成果物を見つけたり、コピーして使ったりできるギャラリー。公開ギャラリーは誰でも閲覧できる（EU・英国を除く）。組織内で共有された成果物を探せるのは Team / Enterprise プラン |

## 他社サービスとの違い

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

普段 Claude で作業しているなら Claude Sheets、Excel や Google スプレッドシートが仕事の中心ならそのアプリの AI 機能、と「どこで作業するか」で選ぶのが分かりやすい考え方です。ファイルを Excel や Google スプレッドシートに置いたまま Claude を使いたい場合は、**Claude for Excel** や **Claude for Google Workspace** があります。また、今回比較した AI チャット系のサービスの中で、共有ホワイトボードまで備えるのは 2026 年 12 月時点では Claude だけです（Miro や FigJam など専用のホワイトボードツールにも AI 機能はあります）。

## 使う前に知っておきたいこと

| 項目 | 内容 |
| --- | --- |
| Sheets の大きさ | 1 シートに **50 万を超える入力済みセル** を保持できる |
| Sheets でまだ使えないもの | 複数選択のプルダウン、PDF での書き出し |
| Excel 固有の機能 | マクロ・VBA・Power Query・DAX・印刷レイアウトには対応していない。必要なら .xlsx / CSV で書き出すか、Claude for Excel を使う |
| 外部データ | コネクタから取得したデータをライブで表に流し込むことはできない |
| Claude Code | 公式ヘルプでは「Claude Code では使えない」とされている。ただし、Claude Docs コネクタを使える Claude Code（claude.ai から起動する Web 版など）では、コネクタ経由で Sheets を作成・編集できた（2026 年 12 月 14 日に筆者が確認） |
| プラン | 有料プランのみ。Team プランでは最初から有効、Enterprise プランでは管理者が有効にするまで使えない |

> [!TIP]
> 公開直後のニュース記事には「上限 10 万セル」「関数 144 個」といった古い数値が残っています。数値は必ず公式ヘルプで確認しましょう。

> [!WARNING]
> - **ベータ版** のため、機能や上限が予告なく変わることがあります。大切なデータは .xlsx などで書き出して手元にも残しておきましょう。
> - 使用量は契約プランの利用上限に数えられます。
> - HIPAA 対応の構成の組織では使えません。ゼロデータ保持（ZDR）の組織ではチャットと Cowork で使えますが、作った Sheets や Whiteboards は ZDR の対象外です。業務データを扱う場合は組織のルールを確認してください。

## まとめ

- **Claude Sheets** は、会話で頼むだけで数式・グラフ・色付けの入った表ができる共有スプレッドシート。Claude の変更は枠で見え、すぐ取り消せる。自分で直しても数式がついてくるので、貼り付け直しの往復がなくなる
- **Claude Whiteboards** は、付箋で並べた意見を Claude がテーマごとにまとめ、アクションや議事録にまでしてくれる共有ボード
- どちらもチームと Claude で同時に編集でき、.xlsx や Docs などでほかのツールに持ち出せる
- Claude の成果物は **Sheets / Whiteboards / Data / Docs / Slides / Design / Motion** の 7 タイプ
- 有料プラン限定のベータ版。マクロなど Excel 固有の機能が必要な表は Excel に任せる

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
