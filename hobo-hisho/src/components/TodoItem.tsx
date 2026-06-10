import type { Todo } from "../lib/types";
import { formatDate } from "../lib/format";
import {
  priorityColors,
  priorityLabels,
  todoStatusColors,
  todoStatusLabels,
} from "../lib/labels";
import Badge from "./Badge";

interface TodoItemProps {
  todo: Todo;
  onToggleDone: (todo: Todo) => void;
}

export default function TodoItem({ todo, onToggleDone }: TodoItemProps) {
  const isDone = todo.status === "done";
  const isOverdue =
    !isDone && !!todo.due && todo.due < new Date().toISOString().slice(0, 10);

  return (
    <li className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
      <button
        type="button"
        onClick={() => onToggleDone(todo)}
        aria-label={isDone ? "未完了に戻す" : "完了にする"}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-xs ${
          isDone
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-slate-300 text-transparent"
        }`}
      >
        ✓
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium ${
            isDone ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {todo.title}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <Badge label={todoStatusLabels[todo.status]} className={todoStatusColors[todo.status]} />
          <Badge label={`優先度: ${priorityLabels[todo.priority]}`} className={priorityColors[todo.priority]} />
          {todo.due && (
            <Badge
              label={formatDate(todo.due)}
              className={isOverdue ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-600"}
            />
          )}
          {todo.project && (
            <Badge label={todo.project} className="bg-violet-100 text-violet-700" />
          )}
          {todo.tags.map((tag) => (
            <Badge key={tag} label={`#${tag}`} className="bg-slate-50 text-slate-500" />
          ))}
        </div>
      </div>
    </li>
  );
}
