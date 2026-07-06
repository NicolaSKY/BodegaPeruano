import { useMemo, useState } from "react";
import AdminLayout from "../components/AdminLayout";

const reportOptions = [
  { key: "today", label: "Hoy" },
  { key: "week", label: "Semana" },
  { key: "month", label: "Mes" },
  { key: "year", label: "Año" },
];

function normalizeText(value = "") {
  return String(value).toLowerCase().trim();
}

function isTodayLabel(value = "") {
  const text = normalizeText(value);
  return (
    text.includes("am") ||
    text.includes("pm") ||
    text.includes("hoy") ||
    text.includes(new Date().getFullYear().toString())
  );
}

function getDemoGrowth(period) {
  switch (period) {
    case "week":
      return {
        salesAmount: "S/ 4,860.00",
        productsSold: 142,
        movementsCount: 26,
        lowStockCount: 9,
        averageTicket: "S/ 34.22",
        note: "Resumen acumulado de la semana.",
      };
    case "month":
      return {
        salesAmount: "S/ 18,430.00",
        productsSold: 596,
        movementsCount: 104,
        lowStockCount: 11,
        averageTicket: "S/ 30.92",
        note: "Resumen estimado del mes.",
      };
    case "year":
      return {
        salesAmount: "S/ 186,700.00",
        productsSold: 6840,
        movementsCount: 1180,
        lowStockCount: 7,
        averageTicket: "S/ 27.30",
        note: "Resumen anual referencial para exposición.",
      };
    default:
      return null;
  }
}

export default function ReportsPage({
  onNavigate,
  onLogout,
  products = [],
  sales = [],
  movements = [],
}) {
  const [period, setPeriod] = useState("today");

  const todayMetrics = useMemo(() => {
    const todaySales = sales.filter((sale) => isTodayLabel(sale.time || sale.date));
    const todayMovements = movements.filter((movement) =>
      isTodayLabel(movement.date || movement.time)
    );
    const lowStockProducts = products.filter(
      (product) => Number(product.stock) <= Number(product.minStock)
    );

    const salesAmount = todaySales.reduce(
      (acc, sale) => acc + Number(sale.total || 0),
      0
    );

    const productsSold = todaySales.reduce(
      (acc, sale) => acc + Number(sale.quantity || 0),
      0
    );

    const averageTicket =
      todaySales.length > 0 ? (salesAmount / todaySales.length).toFixed(2) : "0.00";

    return {
      salesAmount: `S/ ${salesAmount.toFixed(2)}`,
      productsSold,
      movementsCount: todayMovements.length,
      lowStockCount: lowStockProducts.length,
      averageTicket: `S/ ${averageTicket}`,
      note: "Datos calculados con las operaciones actuales del día.",
      salesList: todaySales,
      movementList: todayMovements,
      criticalProducts: lowStockProducts,
    };
  }, [products, sales, movements]);

  const activeMetrics =
    period === "today"
      ? todayMetrics
      : {
          ...getDemoGrowth(period),
          salesList: sales.slice(0, 5),
          movementList: movements.slice(0, 5),
          criticalProducts: products.filter(
            (product) => Number(product.stock) <= Number(product.minStock)
          ),
        };

  const cards = [
    {
      title: "Ventas del período",
      value: activeMetrics.salesAmount,
      helper: activeMetrics.note,
      icon: "💰",
    },
    {
      title: "Productos vendidos",
      value: activeMetrics.productsSold,
      helper: "Unidades registradas",
      icon: "🛒",
    },
    {
      title: "Movimientos",
      value: activeMetrics.movementsCount,
      helper: "Entradas y salidas",
      icon: "🔄",
    },
    {
      title: "Stock bajo",
      value: activeMetrics.lowStockCount,
      helper: "Productos críticos",
      icon: "⚠️",
    },
    {
      title: "Ticket promedio",
      value: activeMetrics.averageTicket,
      helper: "Promedio por venta",
      icon: "📈",
    },
  ];

  return (
    <AdminLayout
      title="Reportes"
      subtitle="Consulta rápida de ventas, movimientos e indicadores del inventario."
      currentPage="reports"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">
                Filtro de reporte
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                Resumen por período
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Para la demo, “Hoy” usa datos actuales y los demás rangos muestran
                una vista referencial.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {reportOptions.map((option) => {
                const isActive = period === option.key;

                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setPeriod(option.key)}
                    className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-red-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {card.title}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
                    {card.value}
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-xl text-red-600">
                  {card.icon}
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-400">{card.helper}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
          <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h3 className="text-lg font-bold text-slate-900">
                Ventas registradas
              </h3>
              <p className="text-sm text-slate-500">
                Muestra operativa del período seleccionado.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Código</th>
                    <th className="px-5 py-3 font-semibold">Producto</th>
                    <th className="px-5 py-3 font-semibold">Cliente</th>
                    <th className="px-5 py-3 font-semibold">Cantidad</th>
                    <th className="px-5 py-3 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeMetrics.salesList?.length ? (
                    activeMetrics.salesList.map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50/80">
                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {sale.id}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.productName}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.customer}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {sale.quantity}
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-900">
                          S/ {Number(sale.total || 0).toFixed(2)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-5 py-8 text-center text-sm text-slate-400"
                      >
                        No hay ventas registradas para mostrar en este período.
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
                    Productos críticos
                  </h3>
                  <p className="text-sm text-slate-500">
                    Stock igual o menor al mínimo.
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-100">
                  Prioridad
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {activeMetrics.criticalProducts?.length ? (
                  activeMetrics.criticalProducts.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {product.category}
                        </p>
                      </div>
                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 ring-1 ring-red-100">
                        {product.stock} und.
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">
                    No hay productos en estado crítico.
                  </p>
                )}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-[linear-gradient(135deg,#991b1b_0%,#b91c1c_55%,#7f1d1d_100%)] p-5 text-white shadow-sm">
              <p className="text-sm font-semibold text-red-100">
                Vista ejecutiva
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                Reporte {period === "today"
                  ? "del día"
                  : period === "week"
                  ? "semanal"
                  : period === "month"
                  ? "mensual"
                  : "anual"}
              </h3>
              <p className="mt-3 text-sm leading-6 text-red-50/90">
                Este panel resume el comportamiento comercial del período
                seleccionado y destaca el estado del inventario para apoyar la
                toma de decisiones.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-red-100/80">
                    Ventas visibles
                  </p>
                  <p className="mt-2 text-lg font-bold">
                    {activeMetrics.salesList?.length || 0}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-red-100/80">
                    Productos críticos
                  </p>
                  <p className="mt-2 text-lg font-bold">
                    {activeMetrics.criticalProducts?.length || 0}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h3 className="text-lg font-bold text-slate-900">
              Movimientos recientes
            </h3>
            <p className="text-sm text-slate-500">
              Entradas y salidas relacionadas al inventario.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-3">
            {activeMetrics.movementList?.length ? (
              activeMetrics.movementList.slice(0, 6).map((movement) => (
                <article
                  key={movement.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        movement.type === "Entrada"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {movement.type}
                    </span>
                    <span className="text-xs text-slate-400">{movement.id}</span>
                  </div>

                  <h4 className="mt-3 font-bold text-slate-800">
                    {movement.productName}
                  </h4>
                  <p className="mt-1 text-sm text-slate-500">
                    Cantidad: {movement.quantity}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Fecha: {movement.date}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    {movement.note}
                  </p>
                </article>
              ))
            ) : (
              <p className="px-2 text-sm text-slate-400">
                No hay movimientos registrados en este período.
              </p>
            )}
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}