import { useMemo, useState } from "react";
import AdminLayout from "../components/AdminLayout";

const initialForm = {
  productId: "",
  quantity: 1,
  customer: "",
  method: "Efectivo",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2,
  }).format(Number(value || 0));
}

function getStockStatusClasses(product) {
  if (!product) {
    return "bg-slate-100 text-slate-600 ring-slate-200";
  }

  if (product.stock === 0) {
    return "bg-red-50 text-red-700 ring-red-100";
  }

  if (product.stock <= product.minStock) {
    return "bg-amber-50 text-amber-700 ring-amber-100";
  }

  return "bg-emerald-50 text-emerald-700 ring-emerald-100";
}

export default function SalesPage({
  user,
  onNavigate,
  onLogout,
  products,
  sales,
  registerSale,
}) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const selectedProduct = useMemo(() => {
    return products.find((product) => product.id === Number(form.productId));
  }, [products, form.productId]);

  const subtotal = selectedProduct
    ? Number(form.quantity || 0) * selectedProduct.salePrice
    : 0;

  const availableProducts = useMemo(() => {
    return products.filter((product) => product.stock > 0);
  }, [products]);

  const todaySummary = useMemo(() => {
    return {
      totalAmount: sales.reduce((acc, sale) => acc + sale.total, 0),
      totalUnits: sales.reduce((acc, sale) => acc + sale.quantity, 0),
      totalSales: sales.length,
    };
  }, [sales]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.productId) {
      setMessage("Selecciona un producto.");
      return;
    }

    if (Number(form.quantity) <= 0) {
      setMessage("La cantidad debe ser mayor a 0.");
      return;
    }

    const result = registerSale({
      productId: form.productId,
      quantity: Number(form.quantity),
      customer: form.customer,
      method: form.method,
    });

    setMessage(result.message);

    if (result.ok) {
      setForm(initialForm);
    }
  };

  return (
    <AdminLayout
      title="Ventas"
      subtitle="Registra ventas del día y descuenta stock en tiempo real."
      currentPage="sales"
      onNavigate={onNavigate}
      onLogout={onLogout}
      user={user}
    >
      <div className="space-y-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Ventas registradas
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {todaySummary.totalSales}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Unidades vendidas
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {todaySummary.totalUnits}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Monto acumulado
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {formatCurrency(todaySummary.totalAmount)}
            </p>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.5fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Registrar venta
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Selecciona el producto y la cantidad vendida.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Producto
                </label>
                <select
                  name="productId"
                  value={form.productId}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                >
                  <option value="">Selecciona un producto</option>
                  {availableProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} — Stock: {product.stock}
                    </option>
                  ))}
                </select>
              </div>

              {selectedProduct && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {selectedProduct.name}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Precio unitario: {formatCurrency(selectedProduct.salePrice)}
                      </p>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStockStatusClasses(
                        selectedProduct
                      )}`}
                    >
                      Stock: {selectedProduct.stock}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Cantidad
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Método de pago
                  </label>
                  <select
                    name="method"
                    value={form.method}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Yape">Yape</option>
                    <option value="Plin">Plin</option>
                    <option value="Tarjeta">Tarjeta</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Cliente
                </label>
                <input
                  type="text"
                  name="customer"
                  value={form.customer}
                  onChange={handleChange}
                  placeholder="Cliente general"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                />
              </div>

              <div className="rounded-2xl bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-700">Total de venta</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight text-red-800">
                  {formatCurrency(subtotal)}
                </p>
              </div>

              {message && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Confirmar venta
              </button>
            </form>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Historial de ventas
                </h3>
                <p className="text-sm text-slate-500">
                  Últimas ventas registradas en el sistema.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("dashboard")}
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ver dashboard
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Código</th>
                    <th className="px-5 py-3 font-semibold">Producto</th>
                    <th className="px-5 py-3 font-semibold">Cliente</th>
                    <th className="px-5 py-3 font-semibold">Cantidad</th>
                    <th className="px-5 py-3 font-semibold">P. Unitario</th>
                    <th className="px-5 py-3 font-semibold">Total</th>
                    <th className="px-5 py-3 font-semibold">Pago</th>
                    <th className="px-5 py-3 font-semibold">Hora</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {sales.length > 0 ? (
                    sales.map((sale) => (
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
                        <td className="px-5 py-4 text-slate-700">
                          {formatCurrency(sale.unitPrice)}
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
                        colSpan={8}
                        className="px-5 py-8 text-center text-sm text-slate-500"
                      >
                        No hay ventas registradas todavía.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </div>
    </AdminLayout>
  );
}