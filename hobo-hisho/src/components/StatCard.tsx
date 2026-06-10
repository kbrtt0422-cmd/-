interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  accent?: "default" | "warning" | "danger" | "success";
}

const accentClasses: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "text-slate-900",
  warning: "text-amber-600",
  danger: "text-red-600",
  success: "text-emerald-600",
};

export default function StatCard({
  label,
  value,
  sublabel,
  accent = "default",
}: StatCardProps) {
  return (
    <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${accentClasses[accent]}`}>{value}</p>
      {sublabel && <p className="mt-1 text-xs text-slate-400">{sublabel}</p>}
    </div>
  );
}
