import AdminLayout from "../components/AdminLayout";

function formatCurrency(value) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2,
  }).format(value || 0);
}

function getStockBadgeClasses(product) {
  if (product.stock === 0) {
    return "bg-red-50 text-red-700 ring-red-100";
  }

  if (product.stock <= product.minStock) {
    return "bg-amber-50 text-amber-700 ring-amber-100";
  }

  return "bg-emerald-50 text-emerald-700 ring-emerald-100";
}

function getMovementBadgeClasses(type) {
  if (type === "Entrada") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-100";
  }

  return "bg-red-50 text-red-700 ring-red-100";
}

export default function DashboardPage({
  user,
  onNavigate,
  onLogout,
  products,
  sales,
  movements,
  dashboardData,
}) {
  const recentSales = sales.slice(0, 5);
  const recentMovements = movements.slice(0, 5);
  const lowStockProducts = dashboardData?.lowStockProducts || [];
  const totalProducts = products.length;
  const totalSalesCount = sales.length;

  const stats = [
    {
      title: "Ventas del día",
      value: formatCurrency(dashboardData?.totalSalesAmount || 0),
      detail: "Total vendido hoy",
      icon: "💰",
      tone: "red",
    },
    {
      title: "Productos vendidos",
      value: String(dashboardData?.totalProductsSold || 0),
      detail: "Unidades vendidas hoy",
      icon: "🧾",
      tone: "amber",
    },
    {
      title: "Stock bajo",
      value: String(lowStockProducts.length),
      detail: "Productos por reponer",
      icon: "📦",
      tone: "orange",
    },
    {
      title: "Valor inventario",
      value: formatCurrency(dashboardData?.inventoryValue || 0),
      detail: `${totalProducts} productos registrados`,
      icon: "🏪",
      tone: "slate",
    },
  ];

  const toneClasses = {
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    orange: "bg-orange-50 text-orange-600",
    slate: "bg-slate-100 text-slate-700",
  };

  return (
    <AdminLayout
      title="Dashboard"
      subtitle="Resumen general de ventas, inventario y alertas del sistema."
      currentPage="dashboard"
      onNavigate={onNavigate}
      onLogout={onLogout}
      user={user}
    >
      <div className="space-y-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {item.title}
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                    {item.value}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${toneClasses[item.tone]}`}
                >
                  {item.icon}
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500">{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
          <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Ventas recientes
                </h3>
                <p className="text-sm text-slate-500">
                  Últimas ventas registradas en el sistema.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("sales")}
                className="rounded-2xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Ir a ventas
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Código</th>
                    <th className="px-5 py-3 font-semibold">Producto</th>
                    <th className="px-5 py-3 font-semibold">Cliente</th>
                    <th className="px-5 py-3 font-semibold">Cant.</th>
                    <th className="px-5 py-3 font-semibold">Monto</th>
                    <th className="px-5 py-3 font-semibold">Pago</th>
                    <th className="px-5 py-3 font-semibold">Hora</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {recentSales.length > 0 ? (
                    recentSales.map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50/80">
                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {sale.id}
                        </td>
                        <td className="px-5 py-4 text-slate-700">
                          {sale.productName}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.customer}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.quantity}
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-900">
                          {formatCurrency(sale.total)}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.method}
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {sale.time}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-8 text-center text-sm text-slate-500"
                      >
                        Aún no hay ventas registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Alerta de stock
                  </h3>
                  <p className="text-sm text-slate-500">
                    Productos en nivel mínimo o crítico.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate("inventory")}
                  className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Ver inventario
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {lowStockProducts.length > 0 ? (
                  lowStockProducts.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Mínimo: {product.minStock} und.
                        </p>
                      </div>

                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStockBadgeClasses(
                          product
                        )}`}
                      >
                        Stock: {product.stock}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
                    No hay productos con stock bajo en este momento.
                  </div>
                )}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Movimientos recientes
                  </h3>
                  <p className="text-sm text-slate-500">
                    Entradas y salidas del inventario.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {recentMovements.length > 0 ? (
                  recentMovements.map((movement) => (
                    <div
                      key={movement.id}
                      className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-800">
                            {movement.productName}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {movement.note}
                          </p>
                        </div>

                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getMovementBadgeClasses(
                            movement.type
                          )}`}
                        >
                          {movement.type}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                        <span>Cantidad: {movement.quantity}</span>
                        <span>{movement.date}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
                    No hay movimientos registrados aún.
                  </div>
                )}
              </div>
            </article>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Estado general del catálogo
                </h3>
                <p className="text-sm text-slate-500">
                  Resumen de productos registrados en la bodega.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("products")}
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ver productos
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-500">
                  Total productos
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  {totalProducts}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-500">
                  Ventas registradas
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  {totalSalesCount}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-500">
                  Movimientos
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  {movements.length}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-3xl bg-[linear-gradient(135deg,#991b1b_0%,#b91c1c_55%,#7f1d1d_100%)] p-5 text-white shadow-sm">
            <p className="text-sm font-semibold text-red-100">
              Resumen operativo
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
              Control centralizado
            </h3>
            <p className="mt-3 text-sm leading-6 text-red-50/90">
              Este panel resume ventas, stock y movimientos usando una sola
              fuente de datos, lo que permite mantener coherencia entre módulos.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-red-100/80">
                  Productos críticos
                </p>
                <p className="mt-2 text-lg font-bold">
                  {lowStockProducts.length}
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-red-100/80">
                  Ventas del día
                </p>
                <p className="mt-2 text-lg font-bold">
                  {formatCurrency(dashboardData?.totalSalesAmount || 0)}
                </p>
              </div>
            </div>
          </article>
        </section>
      </div>
    </AdminLayout>
  );
}