export type TodoStatus = "todo" | "doing" | "done";
export type TodoPriority = "high" | "medium" | "low";

export interface Todo {
  id: string;
  title: string;
  status: TodoStatus;
  due: string | null;
  project: string | null;
  priority: TodoPriority;
  tags: string[];
  createdAt: string | null;
  body: string;
}

export type ProjectStatus = "active" | "paused" | "done";

export interface Project {
  id: string;
  name: string;
  client: string | null;
  status: ProjectStatus;
  startDate: string | null;
  deadline: string | null;
  budget: number | null;
  tags: string[];
  body: string;
}

export interface Note {
  id: string;
  title: string;
  project: string | null;
  tags: string[];
  createdAt: string | null;
  body: string;
}

export type SaleStatus = "unpaid" | "invoiced" | "paid";

export interface Sale {
  id: string;
  date: string;
  project: string | null;
  client: string | null;
  amount: number;
  status: SaleStatus;
  body: string;
}

export type InvoiceStatus = "unpaid" | "paid" | "overdue";

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string | null;
  project: string | null;
  amount: number;
  issueDate: string | null;
  dueDate: string | null;
  status: InvoiceStatus;
  body: string;
}

export interface InboxItem {
  id: string;
  title: string;
  createdAt: string | null;
  body: string;
}

export interface DashboardSummary {
  todoCounts: Record<TodoStatus, number>;
  overdueTodos: Todo[];
  todayTodos: Todo[];
  upcomingTodos: Todo[];
  projectCounts: Record<ProjectStatus, number>;
  monthlySales: { month: string; amount: number }[];
  salesByStatus: Record<SaleStatus, number>;
  totalSales: number;
  totalUnpaidInvoices: number;
}
