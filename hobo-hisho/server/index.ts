import express from "express";
import cors from "cors";
import {
  readMarkdownDir,
  readMarkdownFile,
  writeMarkdownFile,
} from "./fileStore.ts";
import {
  toTodo,
  toProject,
  toNote,
  toSale,
  toInvoice,
  toInboxItem,
} from "./parsers.ts";
import type {
  Todo,
  TodoStatus,
  ProjectStatus,
  SaleStatus,
  DashboardSummary,
} from "../src/lib/types.ts";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

app.use(cors());
app.use(express.json());

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

// --- Todos --------------------------------------------------------------

app.get("/api/todos", (_req, res) => {
  const todos = readMarkdownDir("todos").map(toTodo);
  res.json(todos);
});

app.patch("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const doc = readMarkdownFile("todos", id);
  if (!doc) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  const { status } = req.body as { status?: TodoStatus };
  if (status && !["todo", "doing", "done"].includes(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  const data = { ...doc.data };
  if (status) data.status = status;

  writeMarkdownFile("todos", id, data, doc.content);
  const updated = toTodo({ ...doc, data });
  res.json(updated);
});

// --- Projects -------------------------------------------------------------

app.get("/api/projects", (_req, res) => {
  const projects = readMarkdownDir("projects").map(toProject);
  res.json(projects);
});

// --- Notes -----------------------------------------------------------------

app.get("/api/notes", (_req, res) => {
  const notes = readMarkdownDir("notes").map(toNote);
  res.json(notes);
});

// --- Sales -----------------------------------------------------------------

app.get("/api/sales", (_req, res) => {
  const sales = readMarkdownDir("sales").map(toSale);
  res.json(sales);
});

// --- Invoices ---------------------------------------------------------------

app.get("/api/invoices", (_req, res) => {
  const invoices = readMarkdownDir("invoices").map(toInvoice);
  res.json(invoices);
});

// --- Inbox -------------------------------------------------------------------

app.get("/api/inbox", (_req, res) => {
  const inbox = readMarkdownDir("inbox").map(toInboxItem);
  res.json(inbox);
});

// --- Dashboard summary ---------------------------------------------------------

app.get("/api/dashboard", (_req, res) => {
  const todos = readMarkdownDir("todos").map(toTodo);
  const projects = readMarkdownDir("projects").map(toProject);
  const sales = readMarkdownDir("sales").map(toSale);
  const invoices = readMarkdownDir("invoices").map(toInvoice);

  const today = todayStr();
  const weekAhead = addDays(today, 7);

  const todoCounts: Record<TodoStatus, number> = { todo: 0, doing: 0, done: 0 };
  const overdueTodos: Todo[] = [];
  const todayTodos: Todo[] = [];
  const upcomingTodos: Todo[] = [];

  for (const todo of todos) {
    todoCounts[todo.status] += 1;
    if (todo.status === "done" || !todo.due) continue;

    if (todo.due < today) {
      overdueTodos.push(todo);
    } else if (todo.due === today) {
      todayTodos.push(todo);
    } else if (todo.due <= weekAhead) {
      upcomingTodos.push(todo);
    }
  }

  const sortByDue = (a: Todo, b: Todo) => (a.due ?? "").localeCompare(b.due ?? "");
  overdueTodos.sort(sortByDue);
  upcomingTodos.sort(sortByDue);

  const projectCounts: Record<ProjectStatus, number> = { active: 0, paused: 0, done: 0 };
  for (const project of projects) {
    projectCounts[project.status] += 1;
  }

  const monthlyMap = new Map<string, number>();
  const salesByStatus: Record<SaleStatus, number> = { unpaid: 0, invoiced: 0, paid: 0 };
  let totalSales = 0;

  for (const sale of sales) {
    const month = sale.date.slice(0, 7);
    monthlyMap.set(month, (monthlyMap.get(month) ?? 0) + sale.amount);
    salesByStatus[sale.status] += sale.amount;
    totalSales += sale.amount;
  }

  const monthlySales = Array.from(monthlyMap.entries())
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => a.month.localeCompare(b.month));

  const totalUnpaidInvoices = invoices
    .filter((inv) => inv.status !== "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const summary: DashboardSummary = {
    todoCounts,
    overdueTodos,
    todayTodos,
    upcomingTodos,
    projectCounts,
    monthlySales,
    salesByStatus,
    totalSales,
    totalUnpaidInvoices,
  };

  res.json(summary);
});

app.listen(PORT, () => {
  console.log(`[hobo-hisho] API server listening on http://localhost:${PORT}`);
});
