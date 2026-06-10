import { useMemo } from "react";
import { fetchSales } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { formatCurrency, formatDate } from "../lib/format";
import { saleStatusColors, saleStatusLabels } from "../lib/labels";
import Badge from "../components/Badge";
import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";

export default function Sales() {
  const { data, loading, error } = useFetch(fetchSales);

  const { sorted, monthly, total, paidTotal } = useMemo(() => {
    if (!data) return { sorted: [], monthly: [], total: 0, paidTotal: 0 };

    const sortedSales = [...data].sort((a, b) => b.date.localeCompare(a.date));

    const monthlyMap = new Map<string, number>();
    let totalAmount = 0;
    let paidAmount = 0;
    for (const sale of data) {
      const month = sale.date.slice(0, 7);
      monthlyMap.set(month, (monthlyMap.get(month) ?? 0) + sale.amount);
      totalAmount += sale.amount;
      if (sale.status === "paid") paidAmount += sale.amount;
    }
    const monthlySales = Array.from(monthlyMap.entries())
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => a.month.localeCompare(b.month));

    return { sorted: sortedSales, monthly: monthlySales, total: totalAmount, paidTotal: paidAmount };
  }, [data]);

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">売上</h2>
        <p className="mt-1 text-sm text-slate-500">月別の売上推移と一覧です。</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="累計売上" value={formatCurrency(total)} />
        <StatCard label="入金済み" value={formatCurrency(paidTotal)} accent="success" />
      </div>

      <section className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-bold text-slate-700">月別売上</h3>
        <SalesChart data={monthly} />
      </section>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-400">売上データがありません。</p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((sale) => (
            <li key={sale.id} className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800">
                  {sale.client ?? "（クライアント未設定）"}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {formatDate(sale.date)}
                  {sale.project && ` ・ ${sale.project}`}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-sm font-bold text-slate-800">{formatCurrency(sale.amount)}</span>
                <Badge label={saleStatusLabels[sale.status]} className={saleStatusColors[sale.status]} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
