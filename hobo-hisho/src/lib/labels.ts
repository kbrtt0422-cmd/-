import type {
  TodoStatus,
  TodoPriority,
  ProjectStatus,
  SaleStatus,
  InvoiceStatus,
} from "./types";

export const todoStatusLabels: Record<TodoStatus, string> = {
  todo: "未着手",
  doing: "進行中",
  done: "完了",
};

export const todoStatusColors: Record<TodoStatus, string> = {
  todo: "bg-slate-100 text-slate-700",
  doing: "bg-blue-100 text-blue-700",
  done: "bg-emerald-100 text-emerald-700",
};

export const priorityLabels: Record<TodoPriority, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export const priorityColors: Record<TodoPriority, string> = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-sky-100 text-sky-700",
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  active: "進行中",
  paused: "保留",
  done: "完了",
};

export const projectStatusColors: Record<ProjectStatus, string> = {
  active: "bg-blue-100 text-blue-700",
  paused: "bg-amber-100 text-amber-700",
  done: "bg-emerald-100 text-emerald-700",
};

export const saleStatusLabels: Record<SaleStatus, string> = {
  unpaid: "未請求",
  invoiced: "請求済み",
  paid: "入金済み",
};

export const saleStatusColors: Record<SaleStatus, string> = {
  unpaid: "bg-slate-100 text-slate-700",
  invoiced: "bg-amber-100 text-amber-700",
  paid: "bg-emerald-100 text-emerald-700",
};

export const invoiceStatusLabels: Record<InvoiceStatus, string> = {
  unpaid: "未払い",
  paid: "支払い済み",
  overdue: "期限超過",
};

export const invoiceStatusColors: Record<InvoiceStatus, string> = {
  unpaid: "bg-amber-100 text-amber-700",
  paid: "bg-emerald-100 text-emerald-700",
  overdue: "bg-red-100 text-red-700",
};
