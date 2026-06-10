import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency, formatMonth } from "../lib/format";

interface SalesChartProps {
  data: { month: string; amount: number }[];
}

export default function SalesChart({ data }: SalesChartProps) {
  const chartData = data.map((d) => ({ ...d, label: formatMonth(d.month) }));

  if (chartData.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-slate-400">
        売上データがありません
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="#94a3b8" />
        <YAxis
          tick={{ fontSize: 12 }}
          stroke="#94a3b8"
          tickFormatter={(value: number) => `${(value / 10000).toLocaleString()}万`}
          width={48}
        />
        <Tooltip formatter={(value: number) => formatCurrency(value)} labelFormatter={(label) => `${label}`} />
        <Bar dataKey="amount" name="売上" fill="#2563eb" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
