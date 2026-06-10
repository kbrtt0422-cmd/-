import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { dataDir } from "../server/fileStore.ts";

interface SeedFile {
  dir: string;
  id: string;
  data: Record<string, unknown>;
  body: string;
}

function todayOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const files: SeedFile[] = [
  // --- Projects ---------------------------------------------------------
  {
    dir: "projects",
    id: "client-a-website",
    data: {
      name: "クライアントA Webサイト制作",
      client: "株式会社クライアントA",
      status: "active",
      startDate: todayOffset(-30),
      deadline: todayOffset(20),
      budget: 500000,
      tags: ["Web制作", "コーポレートサイト"],
    },
    body: "トップページ・会社概要・サービス紹介・お問い合わせフォームの制作。\n月1回の定例ミーティングあり。",
  },
  {
    dir: "projects",
    id: "client-b-lp",
    data: {
      name: "クライアントB ランディングページ制作",
      client: "株式会社クライアントB",
      status: "active",
      startDate: todayOffset(-10),
      deadline: todayOffset(7),
      budget: 200000,
      tags: ["LP", "広告連携"],
    },
    body: "新商品キャンペーン用のLP制作。広告運用チームと連携してCV改善を行う。",
  },
  {
    dir: "projects",
    id: "client-c-app",
    data: {
      name: "クライアントC 業務アプリ開発",
      client: "株式会社クライアントC",
      status: "done",
      startDate: todayOffset(-120),
      deadline: todayOffset(-15),
      budget: 800000,
      tags: ["業務アプリ", "受託開発"],
    },
    body: "在庫管理アプリの開発・納品が完了。保守契約は別途検討中。",
  },

  // --- Todos --------------------------------------------------------------
  {
    dir: "todos",
    id: "todo-001",
    data: {
      title: "クライアントAへ提案資料を送付する",
      status: "todo",
      due: todayOffset(-2),
      project: "client-a-website",
      priority: "high",
      tags: ["提案"],
      createdAt: todayOffset(-5),
    },
    body: "デザイン案A/Bの2パターンを送付し、フィードバックをもらう。",
  },
  {
    dir: "todos",
    id: "todo-002",
    data: {
      title: "クライアントBのLPコピーを最終確認する",
      status: "todo",
      due: todayOffset(0),
      project: "client-b-lp",
      priority: "high",
      tags: ["原稿チェック"],
      createdAt: todayOffset(-3),
    },
    body: "クライアント確定版のキャッチコピーをLPへ反映する。",
  },
  {
    dir: "todos",
    id: "todo-003",
    data: {
      title: "クライアントAサイトのレスポンシブ対応",
      status: "doing",
      due: todayOffset(5),
      project: "client-a-website",
      priority: "medium",
      tags: ["実装"],
      createdAt: todayOffset(-7),
    },
    body: "スマホ表示時のヘッダーメニューとフッターの崩れを修正する。",
  },
  {
    dir: "todos",
    id: "todo-004",
    data: {
      title: "請求書（クライアントC）を発行する",
      status: "todo",
      due: todayOffset(3),
      project: "client-c-app",
      priority: "medium",
      tags: ["請求"],
      createdAt: todayOffset(-1),
    },
    body: "納品完了分の請求書を作成し、メールで送付する。",
  },
  {
    dir: "todos",
    id: "todo-005",
    data: {
      title: "今月の経費精算をまとめる",
      status: "done",
      due: todayOffset(-10),
      project: null,
      priority: "low",
      tags: ["経理"],
      createdAt: todayOffset(-15),
    },
    body: "交通費・ソフトウェア利用料のレシートを整理して会計ソフトに入力済み。",
  },

  // --- Notes ----------------------------------------------------------------
  {
    dir: "notes",
    id: "meeting-2026-06-09",
    data: {
      title: "クライアントA定例ミーティングメモ",
      project: "client-a-website",
      tags: ["議事録"],
      createdAt: todayOffset(-1),
    },
    body:
      "- トップページのデザイン案について合意\n" +
      "- お問い合わせフォームの項目を追加で2つ依頼あり\n" +
      "- 次回定例は来月初旬を予定",
  },
  {
    dir: "notes",
    id: "idea-pricing",
    data: {
      title: "新メニュー：保守プランの料金検討メモ",
      project: null,
      tags: ["アイデア", "料金"],
      createdAt: todayOffset(-4),
    },
    body: "月額固定の軽微な修正対応プランを検討。月3時間まで¥30,000で提案してみる。",
  },

  // --- Sales ----------------------------------------------------------------
  {
    dir: "sales",
    id: "sale-2026-03",
    data: {
      date: "2026-03-20",
      project: "client-c-app",
      client: "株式会社クライアントC",
      amount: 300000,
      status: "paid",
    },
    body: "業務アプリ開発 第1回中間金。",
  },
  {
    dir: "sales",
    id: "sale-2026-04",
    data: {
      date: "2026-04-25",
      project: "client-c-app",
      client: "株式会社クライアントC",
      amount: 300000,
      status: "paid",
    },
    body: "業務アプリ開発 第2回中間金。",
  },
  {
    dir: "sales",
    id: "sale-2026-05",
    data: {
      date: "2026-05-28",
      project: "client-c-app",
      client: "株式会社クライアントC",
      amount: 200000,
      status: "paid",
    },
    body: "業務アプリ開発 納品時最終金。",
  },
  {
    dir: "sales",
    id: "sale-2026-06-a",
    data: {
      date: "2026-06-05",
      project: "client-b-lp",
      client: "株式会社クライアントB",
      amount: 100000,
      status: "invoiced",
    },
    body: "LP制作 着手金。",
  },
  {
    dir: "sales",
    id: "sale-2026-06-b",
    data: {
      date: "2026-06-08",
      project: "client-a-website",
      client: "株式会社クライアントA",
      amount: 250000,
      status: "unpaid",
    },
    body: "Webサイト制作 着手金（請求準備中）。",
  },

  // --- Invoices ---------------------------------------------------------------
  {
    dir: "invoices",
    id: "invoice-2026-001",
    data: {
      invoiceNumber: "INV-2026-001",
      client: "株式会社クライアントC",
      project: "client-c-app",
      amount: 200000,
      issueDate: "2026-05-28",
      dueDate: "2026-06-30",
      status: "unpaid",
    },
    body: "業務アプリ開発 最終金分の請求書。",
  },
  {
    dir: "invoices",
    id: "invoice-2026-002",
    data: {
      invoiceNumber: "INV-2026-002",
      client: "株式会社クライアントB",
      project: "client-b-lp",
      amount: 100000,
      issueDate: "2026-06-05",
      dueDate: "2026-06-20",
      status: "unpaid",
    },
    body: "LP制作 着手金分の請求書。",
  },
  {
    dir: "invoices",
    id: "invoice-2026-003",
    data: {
      invoiceNumber: "INV-2025-099",
      client: "株式会社クライアントC",
      project: "client-c-app",
      amount: 300000,
      issueDate: "2026-03-20",
      dueDate: "2026-04-10",
      status: "paid",
    },
    body: "業務アプリ開発 中間金分の請求書（入金済み）。",
  },

  // --- Inbox -----------------------------------------------------------------
  {
    dir: "inbox",
    id: `${todayOffset(0)}-memo`,
    data: {
      title: "AI秘書への伝言メモ",
      createdAt: todayOffset(0),
    },
    body:
      "今日聞いた内容をToDoに整理してください。\n\n" +
      `- [ ] クライアントDへ見積もりを送る (due: ${todayOffset(2)}) [client-d] !high #見積もり\n` +
      `- [ ] ブログ記事の構成案を作成する (due: ${todayOffset(6)}) #ブログ\n` +
      "- [ ] 名刺デザインのアイデアをまとめる #アイデア\n" +
      "- [x] 確定申告の書類を提出した（完了済みなので無視されます）",
  },
];

function writeSeedFile(file: SeedFile) {
  const dir = dataDir(file.dir);
  const filePath = path.join(dir, `${file.id}.md`);
  const content = matter.stringify(`\n${file.body}\n`, file.data);
  fs.writeFileSync(filePath, content, "utf-8");
  console.log(`  created ${path.relative(process.cwd(), filePath)}`);
}

function main() {
  console.log("[hobo-hisho] サンプルデータを生成しています...");
  for (const file of files) {
    writeSeedFile(file);
  }
  console.log("[hobo-hisho] 完了しました。`npm run dev` で確認できます。");
}

main();
