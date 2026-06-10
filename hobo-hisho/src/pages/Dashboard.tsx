import { fetchDashboard } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { formatCurrency, formatDate } from "../lib/format";
import { priorityColors, priorityLabels } from "../lib/labels";
import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import Badge from "../components/Badge";
import type { Todo } from "../lib/types";

function TodoMiniList({ todos, emptyText }: { todos: Todo[]; emptyText: string }) {
  if (todos.length === 0) {
    return <p className="text-sm text-slate-400">{emptyText}</p>;
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li key={todo.id} className="flex items-center justify-between gap-2 text-sm">
          <span className="truncate text-slate-700">{todo.title}</span>
          <div className="flex shrink-0 items-center gap-1.5">
            {todo.due && <Badge label={formatDate(todo.due)} className="bg-slate-100 text-slate-600" />}
            <Badge label={priorityLabels[todo.priority]} className={priorityColors[todo.priority]} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Dashboard() {
  const { data, loading, error } = useFetch(fetchDashboard);

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">ダッシュボード</h2>
        <p className="mt-1 text-sm text-slate-500">案件・ToDo・売上の状況を一目で確認できます。</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="期限切れToDo"
          value={`${data.overdueTodos.length}件`}
          accent={data.overdueTodos.length > 0 ? "danger" : "default"}
        />
        <StatCard label="今日のToDo" value={`${data.todayTodos.length}件`} accent="warning" />
        <StatCard label="進行中の案件" value={`${data.projectCounts.active}件`} accent="default" />
        <StatCard
          label="未払い請求額"
          value={formatCurrency(data.totalUnpaidInvoices)}
          accent={data.totalUnpaidInvoices > 0 ? "warning" : "success"}
        />
      </div>

      {/* Sales chart */}
      <section className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
        <div className="mb-2 flex items-baseline justify-between">
          <h3 className="text-sm font-bold text-slate-700">売上推移（月別）</h3>
          <p className="text-xs text-slate-400">累計 {formatCurrency(data.totalSales)}</p>
        </div>
        <SalesChart data={data.monthlySales} />
      </section>

      {/* Todo lists */}
      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <h3 className="mb-2 text-sm font-bold text-red-600">⚠️ 期限切れ</h3>
          <TodoMiniList todos={data.overdueTodos} emptyText="期限切れのToDoはありません" />
        </section>
        <section className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <h3 className="mb-2 text-sm font-bold text-amber-600">📅 今日が期限</h3>
          <TodoMiniList todos={data.todayTodos} emptyText="今日が期限のToDoはありません" />
        </section>
        <section className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <h3 className="mb-2 text-sm font-bold text-blue-600">🔜 今週中</h3>
          <TodoMiniList todos={data.upcomingTodos} emptyText="今週中が期限のToDoはありません" />
        </section>
      </div>
    </div>
  );
}
