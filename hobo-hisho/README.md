# ほぼ秘書

ローカルファーストの案件管理アプリです。Markdownファイルを軽量データベースとして扱い、ToDo・案件・メモ・売上・請求書をダッシュボードで見える化します。

## できること

- 📋 **ToDo管理**: `data/todos/` のMarkdownを期限・ステータス・優先度で一覧表示。ダッシュボードでは期限切れ／今日／今週中に自動分類されます。
- 📁 **案件管理**: `data/projects/` で案件ごとのクライアント・予算・納期を管理。
- 📝 **メモ**: `data/notes/` に議事録やアイデアを自由形式で保存。
- 💰 **売上の見える化**: `data/sales/` のレコードを月別グラフで表示。
- 🧾 **請求書管理**: `data/invoices/` で発行・入金状況を確認。
- 🤖 **AI秘書のInbox連携**: `data/inbox/` にAI秘書（Claudeなど）が整理したToDoメモを置くと、`npm run daily-summary` でToDoへ自動変換し、デイリーサマリーを生成します。

## セットアップ

```bash
npm install
```

## 開発サーバーの起動

フロントエンド（Vite）とAPIサーバー（Express）を同時に起動します。

```bash
npm run dev
```

- フロントエンド: http://localhost:5173
- APIサーバー: http://localhost:3001 （`/api` 経由でフロントエンドからプロキシされます）

## サンプルデータの投入

初回起動時にダッシュボードを試すためのサンプルデータを生成できます。

```bash
npm run seed
```

## デイリーサマリーの生成

`data/inbox/` 内のMarkdownファイルを解析し、ToDoを自動作成してサマリーノートを生成します。

```bash
npm run daily-summary
```

### Inboxの書式

`data/inbox/` に置くMarkdownの本文に、以下の形式でチェックボックスを書くとToDoとして取り込まれます。

```markdown
- [ ] クライアントAへ見積もりを送る (due: 2026-06-15) [client-a] !high #見積もり
```

| 記法 | 説明 |
| --- | --- |
| `(due: YYYY-MM-DD)` | 期限日 |
| `[project-slug]` | 紐づける案件のID（`data/projects/<id>.md`） |
| `!high` / `!medium` / `!low` | 優先度（省略時は `medium`） |
| `#タグ名` | タグ（複数可） |

処理済みのInboxファイルは `data/inbox/processed/` に移動されます。

### 毎朝9時に自動実行する

OSのcronやタスクスケジューラから以下を実行するように設定すると、毎朝自動でToDoが整理されます。

```cron
0 9 * * * cd /path/to/hobo-hisho && npm run daily-summary
```

## データ形式（Markdown + Frontmatter）

すべてのデータはYAML Frontmatter付きのMarkdownファイルです。

### `data/todos/*.md`

```markdown
---
title: "クライアントAへの提案書作成"
status: "todo"      # todo | doing | done
due: "2026-06-12"
project: "client-a-website"
priority: "high"     # high | medium | low
tags: ["提案書"]
createdAt: "2026-06-09"
---
本文メモ
```

### `data/projects/*.md`

```markdown
---
name: "クライアントA Webサイト制作"
client: "株式会社クライアントA"
status: "active"     # active | paused | done
startDate: "2026-05-01"
deadline: "2026-07-31"
budget: 500000
tags: []
---
案件の詳細メモ
```

### `data/sales/*.md`

```markdown
---
date: "2026-06-01"
project: "client-a-website"
client: "株式会社クライアントA"
amount: 150000
status: "paid"        # unpaid | invoiced | paid
---
```

### `data/invoices/*.md`

```markdown
---
invoiceNumber: "INV-2026-001"
client: "株式会社クライアントA"
project: "client-a-website"
amount: 150000
issueDate: "2026-06-01"
dueDate: "2026-06-30"
status: "unpaid"      # unpaid | paid | overdue
---
```

### `data/notes/*.md`

```markdown
---
title: "クライアントA定例ミーティングメモ"
project: "client-a-website"
tags: ["議事録"]
createdAt: "2026-06-09"
---
メモ本文
```

## ディレクトリ構成

```text
hobo-hisho/
  data/
    inbox/      # AI秘書からのメモ（daily-summaryで処理）
    todos/      # ToDo
    projects/   # 案件
    notes/      # メモ
    sales/      # 売上レコード
    invoices/   # 請求書
  scripts/
    daily-summary.ts     # Inbox処理 & デイリーサマリー生成
    seed-sample-data.ts  # サンプルデータ投入
  server/
    index.ts     # Express APIサーバー
    fileStore.ts # Markdownファイルの読み書き
    parsers.ts   # Frontmatter -> 型付きデータへの変換
  src/
    main.tsx
    App.tsx
    components/
    pages/
    lib/
    styles/
```
