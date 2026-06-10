import type { MarkdownDoc } from "./fileStore.ts";
import type {
  Todo,
  TodoStatus,
  TodoPriority,
  Project,
  ProjectStatus,
  Note,
  Sale,
  SaleStatus,
  Invoice,
  InvoiceStatus,
  InboxItem,
} from "../src/lib/types.ts";

const TODO_STATUSES: TodoStatus[] = ["todo", "doing", "done"];
const PRIORITIES: TodoPriority[] = ["high", "medium", "low"];
const PROJECT_STATUSES: ProjectStatus[] = ["active", "paused", "done"];
const SALE_STATUSES: SaleStatus[] = ["unpaid", "invoiced", "paid"];
const INVOICE_STATUSES: InvoiceStatus[] = ["unpaid", "paid", "overdue"];

function asString(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  return String(value);
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (typeof value === "string" && value.trim()) return [value.trim()];
  return [];
}

function asNumber(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function toTodo(doc: MarkdownDoc): Todo {
  const status = TODO_STATUSES.includes(doc.data.status) ? doc.data.status : "todo";
  const priority = PRIORITIES.includes(doc.data.priority) ? doc.data.priority : "medium";

  return {
    id: doc.id,
    title: asString(doc.data.title) ?? doc.id,
    status,
    due: asString(doc.data.due),
    project: asString(doc.data.project),
    priority,
    tags: asStringArray(doc.data.tags),
    createdAt: asString(doc.data.createdAt),
    body: doc.content,
  };
}

export function toProject(doc: MarkdownDoc): Project {
  const status = PROJECT_STATUSES.includes(doc.data.status) ? doc.data.status : "active";

  return {
    id: doc.id,
    name: asString(doc.data.name) ?? doc.id,
    client: asString(doc.data.client),
    status,
    startDate: asString(doc.data.startDate),
    deadline: asString(doc.data.deadline),
    budget: doc.data.budget !== undefined ? asNumber(doc.data.budget, 0) : null,
    tags: asStringArray(doc.data.tags),
    body: doc.content,
  };
}

export function toNote(doc: MarkdownDoc): Note {
  return {
    id: doc.id,
    title: asString(doc.data.title) ?? doc.id,
    project: asString(doc.data.project),
    tags: asStringArray(doc.data.tags),
    createdAt: asString(doc.data.createdAt),
    body: doc.content,
  };
}

export function toSale(doc: MarkdownDoc): Sale {
  const status = SALE_STATUSES.includes(doc.data.status) ? doc.data.status : "unpaid";

  return {
    id: doc.id,
    date: asString(doc.data.date) ?? doc.id,
    project: asString(doc.data.project),
    client: asString(doc.data.client),
    amount: asNumber(doc.data.amount, 0),
    status,
    body: doc.content,
  };
}

export function toInvoice(doc: MarkdownDoc): Invoice {
  const status = INVOICE_STATUSES.includes(doc.data.status) ? doc.data.status : "unpaid";

  return {
    id: doc.id,
    invoiceNumber: asString(doc.data.invoiceNumber) ?? doc.id,
    client: asString(doc.data.client),
    project: asString(doc.data.project),
    amount: asNumber(doc.data.amount, 0),
    issueDate: asString(doc.data.issueDate),
    dueDate: asString(doc.data.dueDate),
    status,
    body: doc.content,
  };
}

export function toInboxItem(doc: MarkdownDoc): InboxItem {
  return {
    id: doc.id,
    title: asString(doc.data.title) ?? doc.id,
    createdAt: asString(doc.data.createdAt),
    body: doc.content,
  };
}

/**
 * Inbox の本文中にある `- [ ] タスク (due: YYYY-MM-DD) [project-slug] !priority`
 * 形式のチェックボックス行を ToDo 候補としてパースする。
 */
export interface ParsedInboxTodo {
  title: string;
  due: string | null;
  project: string | null;
  priority: TodoPriority;
  tags: string[];
}

const CHECKBOX_LINE = /^[-*]\s*\[( |x|X)\]\s*(.+)$/;
const DUE_PATTERN = /\(due:\s*([0-9]{4}-[0-9]{2}-[0-9]{2})\)/;
const PROJECT_PATTERN = /\[([a-z0-9\-]+)\]/i;
const PRIORITY_PATTERN = /!(high|medium|low)/i;
const TAG_PATTERN = /#([^\s#]+)/g;

export function parseInboxTodos(body: string): ParsedInboxTodo[] {
  const todos: ParsedInboxTodo[] = [];

  for (const rawLine of body.split("\n")) {
    const line = rawLine.trim();
    const match = line.match(CHECKBOX_LINE);
    if (!match) continue;
    if (match[1].toLowerCase() === "x") continue; // 完了済みは無視

    let rest = match[2];

    const dueMatch = rest.match(DUE_PATTERN);
    const due = dueMatch ? dueMatch[1] : null;
    if (dueMatch) rest = rest.replace(dueMatch[0], "");

    const projectMatch = rest.match(PROJECT_PATTERN);
    const project = projectMatch ? projectMatch[1] : null;
    if (projectMatch) rest = rest.replace(projectMatch[0], "");

    const priorityMatch = rest.match(PRIORITY_PATTERN);
    const priority: TodoPriority = priorityMatch
      ? (priorityMatch[1].toLowerCase() as TodoPriority)
      : "medium";
    if (priorityMatch) rest = rest.replace(priorityMatch[0], "");

    const tags: string[] = [];
    let tagMatch: RegExpExecArray | null;
    while ((tagMatch = TAG_PATTERN.exec(rest)) !== null) {
      tags.push(tagMatch[1]);
    }
    rest = rest.replace(TAG_PATTERN, "");

    const title = rest.trim();
    if (!title) continue;

    todos.push({ title, due, project, priority, tags });
  }

  return todos;
}
