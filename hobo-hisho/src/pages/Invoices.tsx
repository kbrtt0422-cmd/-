import { fetchInvoices } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { formatCurrency, formatDate } from "../lib/format";
import { invoiceStatusColors, invoiceStatusLabels } from "../lib/labels";
import Badge from "../components/Badge";

export default function Invoices() {
  const { data, loading, error } = useFetch(fetchInvoices);

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  const sorted = [...data].sort((a, b) => (b.issueDate ?? "").localeCompare(a.issueDate ?? ""));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">請求書</h2>
        <p className="mt-1 text-sm text-slate-500">{data.length}件の請求書があります。</p>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-400">請求書がありません。</p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((invoice) => (
            <li key={invoice.id} className="rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800">{invoice.invoiceNumber}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {invoice.client ?? "（クライアント未設定）"}
                    {invoice.project && ` ・ ${invoice.project}`}
                  </p>
                </div>
                <Badge label={invoiceStatusLabels[invoice.status]} className={invoiceStatusColors[invoice.status]} />
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-500">
                <div className="flex flex-wrap gap-x-4">
                  {invoice.issueDate && <span>発行日: {formatDate(invoice.issueDate)}</span>}
                  {invoice.dueDate && <span>支払期限: {formatDate(invoice.dueDate)}</span>}
                </div>
                <span className="text-sm font-bold text-slate-800">{formatCurrency(invoice.amount)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
