import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "ダッシュボード", icon: "🏠" },
  { to: "/todos", label: "ToDo", icon: "✅" },
  { to: "/projects", label: "案件", icon: "📁" },
  { to: "/sales", label: "売上", icon: "💰" },
  { to: "/invoices", label: "請求書", icon: "🧾" },
  { to: "/notes", label: "メモ", icon: "📝" },
];

function navLinkClass(isActive: boolean, base: string): string {
  return [
    base,
    isActive ? "text-brand-600" : "text-slate-500 hover:text-slate-800",
  ].join(" ");
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex md:w-56 md:flex-col md:border-r md:border-slate-200 md:bg-white md:p-4">
        <h1 className="text-lg font-bold text-brand-700 mb-6 px-2">
          ほぼ秘書
        </h1>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                navLinkClass(
                  isActive,
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                ) + (isActive ? " bg-brand-50" : "")
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Top bar (mobile) */}
      <header className="md:hidden sticky top-0 z-10 flex items-center justify-between bg-white border-b border-slate-200 px-4 py-3">
        <h1 className="text-base font-bold text-brand-700">ほぼ秘書</h1>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 py-4 pb-20 md:p-8 md:pb-8 max-w-5xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Bottom nav (mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-10 grid grid-cols-6 border-t border-slate-200 bg-white">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              navLinkClass(
                isActive,
                "flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium"
              )
            }
          >
            <span className="text-lg leading-none">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
