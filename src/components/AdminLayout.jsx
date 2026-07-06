import { useState } from "react";

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: "📊" },
  { key: "sales", label: "Ventas", icon: "🧾" },
  { key: "inventory", label: "Inventario", icon: "📦" },
  { key: "products", label: "Productos", icon: "🛒" },
  { key: "reports", label: "Reportes", icon: "📈" },
];

export default function AdminLayout({
  title,
  subtitle,
  currentPage,
  onNavigate,
  onLogout,
  user,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userName = user?.name || "Usuario";
  const userRole = user?.role || "Empleado";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col bg-[linear-gradient(180deg,#8f0f1f_0%,#b41224_50%,#7e0d18_100%)] px-5 py-6 text-white shadow-2xl transition-transform duration-300 md:static md:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-8 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl shadow-lg backdrop-blur-md ring-1 ring-white/30">
                🏪
              </div>

              <div>
                <h1 className="text-xl font-extrabold leading-tight">
                  Bodega El Peruano
                </h1>
                <p className="mt-1 text-sm text-red-100/90">
                  Sistema de gestión
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white md:hidden"
            >
              ✕
            </button>
          </div>

          <div className="mb-6 rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-100/80">
              Panel administrativo
            </p>
            <p className="mt-2 text-sm leading-6 text-red-50/90">
              Gestiona ventas, productos e inventario desde una sola plataforma.
            </p>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = currentPage === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    onNavigate(item.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-white text-red-700 shadow-lg"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <p className="text-sm font-semibold">Usuario activo</p>
              <p className="mt-1 text-sm text-red-100/90">{userName}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-red-200/80">
                {userRole}
              </p>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <span>↩</span>
              <span>Cerrar sesión</span>
            </button>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 md:hidden"
                >
                  ☰
                </button>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                    Sistema de ventas e inventario
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                    {title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                </div>
              </div>

              <div className="hidden items-center gap-3 md:flex">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-50 text-lg text-red-600">
                    👤
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-slate-800">
                      {userName}
                    </p>
                    <p className="text-xs text-slate-500">{userRole}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1400px]">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}