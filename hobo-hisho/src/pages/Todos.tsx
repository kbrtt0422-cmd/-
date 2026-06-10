import { useMemo, useState } from "react";
import { fetchTodos, updateTodoStatus } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import TodoItem from "../components/TodoItem";
import type { Todo, TodoStatus } from "../lib/types";

type FilterValue = TodoStatus | "all";

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "todo", label: "未着手" },
  { value: "doing", label: "進行中" },
  { value: "done", label: "完了" },
];

export default function Todos() {
  const { data, loading, error, reload } = useFetch(fetchTodos);
  const [filter, setFilter] = useState<FilterValue>("all");

  const sorted = useMemo(() => {
    if (!data) return [];
    const list = filter === "all" ? data : data.filter((todo) => todo.status === filter);
    return [...list].sort((a, b) => {
      if (!a.due && !b.due) return 0;
      if (!a.due) return 1;
      if (!b.due) return -1;
      return a.due.localeCompare(b.due);
    });
  }, [data, filter]);

  const handleToggleDone = async (todo: Todo) => {
    const nextStatus: TodoStatus = todo.status === "done" ? "todo" : "done";
    await updateTodoStatus(todo.id, nextStatus);
    reload();
  };

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">ToDo</h2>
        <p className="mt-1 text-sm text-slate-500">期限が近い順に表示されます。</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              filter === f.value
                ? "bg-brand-600 text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-400">該当するToDoはありません。</p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggleDone={handleToggleDone} />
          ))}
        </ul>
      )}
    </div>
  );
}
