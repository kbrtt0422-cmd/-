import type {
  Todo,
  TodoStatus,
  Project,
  Note,
  Sale,
  Invoice,
  InboxItem,
  DashboardSummary,
} from "./types";

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API request failed: ${url} (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function fetchDashboard(): Promise<DashboardSummary> {
  return getJson<DashboardSummary>("/api/dashboard");
}

export function fetchTodos(): Promise<Todo[]> {
  return getJson<Todo[]>("/api/todos");
}

export async function updateTodoStatus(id: string, status: TodoStatus): Promise<Todo> {
  const res = await fetch(`/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    throw new Error(`Failed to update todo: ${id}`);
  }
  return res.json() as Promise<Todo>;
}

export function fetchProjects(): Promise<Project[]> {
  return getJson<Project[]>("/api/projects");
}

export function fetchNotes(): Promise<Note[]> {
  return getJson<Note[]>("/api/notes");
}

export function fetchSales(): Promise<Sale[]> {
  return getJson<Sale[]>("/api/sales");
}

export function fetchInvoices(): Promise<Invoice[]> {
  return getJson<Invoice[]>("/api/invoices");
}

export function fetchInbox(): Promise<InboxItem[]> {
  return getJson<InboxItem[]>("/api/inbox");
}
