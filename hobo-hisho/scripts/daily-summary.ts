import fs from "node:fs";
import path from "node:path";
import {
  dataDir,
  readMarkdownDir,
  writeMarkdownFile,
  moveFile,
  slugify,
} from "../server/fileStore.ts";
import { toTodo, toSale, parseInboxTodos } from "../server/parsers.ts";
import type { Todo } from "../src/lib/types.ts";

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * data/inbox/*.md を読み込み、チェックボックス形式のToDoを
 * data/todos/*.md として書き出す。処理済みのInboxファイルは
 * data/inbox/processed/ に移動する。
 */
function processInbox(): number {
  const inboxDocs = readMarkdownDir("inbox");
  const today = todayStr();
  let createdCount = 0;

  for (const doc of inboxDocs) {
    const parsedTodos = parseInboxTodos(doc.content);

    for (const parsed of parsedTodos) {
      const slug = slugify(parsed.title) || "todo";
      let id = `todo-${today}-${slug}`;
      let suffix = 1;
      while (fs.existsSync(path.join(dataDir("todos"), `${id}.md`))) {
        suffix += 1;
        id = `todo-${today}-${slug}-${suffix}`;
      }

      writeMarkdownFile(
        "todos",
        id,
        {
          title: parsed.title,
          status: "todo",
          due: parsed.due,
          project: parsed.project,
          priority: parsed.priority,
          tags: parsed.tags,
          createdAt: today,
        },
        ""
      );
      createdCount += 1;
      console.log(`  + ToDo作成: ${parsed.title}`);
    }

    moveFile(doc.filePath, "inbox/processed");
    console.log(`  inbox処理済み: ${doc.id}.md -> inbox/processed/`);
  }

  return createdCount;
}

function buildSummaryMarkdown(): string {
  const today = todayStr();
  const weekAhead = addDays(today, 7);

  const todos = readMarkdownDir("todos").map(toTodo);
  const sales = readMarkdownDir("sales").map(toSale);

  const overdue: Todo[] = [];
  const dueToday: Todo[] = [];
  const upcoming: Todo[] = [];

  for (const todo of todos) {
    if (todo.status === "done" || !todo.due) continue;
    if (todo.due < today) overdue.push(todo);
    else if (todo.due === today) dueToday.push(todo);
    else if (todo.due <= weekAhead) upcoming.push(todo);
  }

  const sortByDue = (a: Todo, b: Todo) => (a.due ?? "").localeCompare(b.due ?? "");
  overdue.sort(sortByDue);
  dueToday.sort(sortByDue);
  upcoming.sort(sortByDue);

  const formatTodo = (todo: Todo): string => {
    const project = todo.project ? ` [${todo.project}]` : "";
    const priority = todo.priority === "high" ? " 🔴" : todo.priority === "low" ? " 🔵" : "";
    return `- [ ] ${todo.title}${project} (期限: ${todo.due})${priority}`;
  };

  const thisMonth = today.slice(0, 7);
  const monthlySalesTotal = sales
    .filter((sale) => sale.date.startsWith(thisMonth))
    .reduce((sum, sale) => sum + sale.amount, 0);

  const lines: string[] = [];
  lines.push(`# デイリーサマリー (${today})`);
  lines.push("");

  lines.push("## ⚠️ 期限切れのToDo");
  lines.push(overdue.length > 0 ? overdue.map(formatTodo).join("\n") : "（なし）");
  lines.push("");

  lines.push("## 📅 今日が期限のToDo");
  lines.push(dueToday.length > 0 ? dueToday.map(formatTodo).join("\n") : "（なし）");
  lines.push("");

  lines.push("## 🔜 今週中が期限のToDo");
  lines.push(upcoming.length > 0 ? upcoming.map(formatTodo).join("\n") : "（なし）");
  lines.push("");

  lines.push("## 💰 今月の売上合計");
  lines.push(`¥${monthlySalesTotal.toLocaleString("ja-JP")}`);
  lines.push("");

  return lines.join("\n");
}

function writeSummaryNote(markdown: string): string {
  const today = todayStr();
  const id = `daily-summary-${today}`;
  const bodyStart = markdown.indexOf("\n");
  const body = markdown.slice(bodyStart + 1).trimStart();

  writeMarkdownFile(
    "notes",
    id,
    {
      title: `デイリーサマリー (${today})`,
      project: null,
      tags: ["daily-summary"],
      createdAt: today,
    },
    body
  );

  return path.join("data", "notes", `${id}.md`);
}

function main() {
  console.log("[hobo-hisho] デイリーサマリーを生成しています...");

  const created = processInbox();
  console.log(`[hobo-hisho] Inboxから${created}件のToDoを作成しました。`);

  const summary = buildSummaryMarkdown();
  const outputPath = writeSummaryNote(summary);

  console.log("");
  console.log(summary);
  console.log(`[hobo-hisho] サマリーを ${outputPath} に保存しました。`);
}

main();
