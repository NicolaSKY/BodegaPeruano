import { useMemo, useState } from "react";
import AdminLayout from "../components/AdminLayout";

const initialForm = {
  productId: "",
  type: "Entrada",
  quantity: 1,
  note: "",
};

function getStockStatus(product) {
  if (product.stock === 0) {
    return {
      label: "Agotado",
      classes: "bg-red-50 text-red-700 ring-red-100",
    };
  }

  if (product.stock <= product.minStock) {
    return {
      label: "Stock bajo",
      classes: "bg-amber-50 text-amber-700 ring-amber-100",
    };
  }

  return {
    label: "Disponible",
    classes: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  };
}

function getMovementClasses(type) {
  if (type === "Entrada") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-100";
  }

  return "bg-red-50 text-red-700 ring-red-100";
}

export default function InventoryPage({
  user,
  onNavigate,
  onLogout,
  products,
  movements,
  registerMovement,
}) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return products;

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.provider.toLowerCase().includes(term)
      );
    });
  }, [products, search]);

  const inventorySummary = useMemo(() => {
    return {
      totalProducts: products.length,
      lowStock: products.filter((product) => product.stock <= product.minStock)
        .length,
      outOfStock: products.filter((product) => product.stock === 0).length,
      totalUnits: products.reduce((acc, product) => acc + product.stock, 0),
    };
  }, [products]);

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

    const result = registerMovement({
      productId: form.productId,
      type: form.type,
      quantity: Number(form.quantity),
      note: form.note,
    });

    setMessage(result.message);

    if (result.ok) {
      setForm(initialForm);
    }
  };

  return (
    <AdminLayout
      title="Inventario"
      subtitle="Controla entradas, salidas y alertas de stock en tiempo real."
      currentPage="inventory"
      onNavigate={onNavigate}
      onLogout={onLogout}
      user={user}
    >
      <div className="space-y-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Productos registrados
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {inventorySummary.totalProducts}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Unidades en stock
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {inventorySummary.totalUnits}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Stock bajo
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {inventorySummary.lowStock}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Productos agotados
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {inventorySummary.outOfStock}
            </p>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.92fr_1.48fr]">
          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Registrar movimiento
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Actualiza el stock con entradas o salidas de mercadería.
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
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} — Stock actual: {product.stock}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Tipo de movimiento
                    </label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    >
                      <option value="Entrada">Entrada</option>
                      <option value="Salida">Salida</option>
                    </select>
                  </div>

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
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Observación
                  </label>
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Ej. Reposición del proveedor / merma / ajuste manual"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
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
                  Guardar movimiento
                </button>
              </form>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Alertas de stock
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Productos que requieren reposición.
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

              <div className="mt-5 space-y-3">
                {products.filter((product) => product.stock <= product.minStock).length > 0 ? (
                  products
                    .filter((product) => product.stock <= product.minStock)
                    .map((product) => {
                      const status = getStockStatus(product);

                      return (
                        <div
                          key={product.id}
                          className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                        >
                          <div>
                            <p className="font-semibold text-slate-800">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              Mínimo: {product.minStock} und. · Actual: {product.stock} und.
                            </p>
                          </div>

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.classes}`}
                          >
                            {status.label}
                          </span>
                        </div>
                      );
                    })
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                    No hay alertas de stock por el momento.
                  </div>
                )}
              </div>
            </article>
          </div>

          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Estado del inventario
                  </h3>
                  <p className="text-sm text-slate-500">
                    Vista general del stock actual por producto.
                  </p>
                </div>

                <div className="w-full lg:w-[320px]">
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar producto, categoría o proveedor"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-left text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Producto</th>
                      <th className="px-5 py-3 font-semibold">Categoría</th>
                      <th className="px-5 py-3 font-semibold">Proveedor</th>
                      <th className="px-5 py-3 font-semibold">Stock</th>
                      <th className="px-5 py-3 font-semibold">Mínimo</th>
                      <th className="px-5 py-3 font-semibold">Estado</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => {
                        const status = getStockStatus(product);

                        return (
                          <tr key={product.id} className="hover:bg-slate-50/80">
                            <td className="px-5 py-4 font-semibold text-slate-800">
                              {product.name}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              {product.category}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              {product.provider}
                            </td>
                            <td className="px-5 py-4 text-slate-700">
                              {product.stock}
                            </td>
                            <td className="px-5 py-4 text-slate-700">
                              {product.minStock}
                            </td>
                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.classes}`}
                              >
                                {status.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-8 text-center text-sm text-slate-500"
                        >
                          No se encontraron productos en inventario.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Historial de movimientos
                </h3>
                <p className="text-sm text-slate-500">
                  Entradas y salidas registradas en el inventario.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-left text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Código</th>
                      <th className="px-5 py-3 font-semibold">Producto</th>
                      <th className="px-5 py-3 font-semibold">Tipo</th>
                      <th className="px-5 py-3 font-semibold">Cantidad</th>
                      <th className="px-5 py-3 font-semibold">Fecha</th>
                      <th className="px-5 py-3 font-semibold">Detalle</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {movements.length > 0 ? (
                      movements.map((movement) => (
                        <tr key={movement.id} className="hover:bg-slate-50/80">
                          <td className="px-5 py-4 font-semibold text-slate-700">
                            {movement.id}
                          </td>
                          <td className="px-5 py-4 text-slate-700">
                            {movement.productName}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getMovementClasses(
                                movement.type
                              )}`}
                            >
                              {movement.type}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-slate-700">
                            {movement.quantity}
                          </td>
                          <td className="px-5 py-4 text-slate-500">
                            {movement.date}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {movement.note || "Sin observación"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-8 text-center text-sm text-slate-500"
                        >
                          No hay movimientos registrados todavía.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}