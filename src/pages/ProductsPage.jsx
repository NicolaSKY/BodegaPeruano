import { useMemo, useState } from "react";
import AdminLayout from "../components/AdminLayout";

const initialForm = {
  name: "",
  category: "",
  provider: "",
  purchasePrice: "",
  salePrice: "",
  stock: "",
  minStock: "",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2,
  }).format(Number(value || 0));
}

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

export default function ProductsPage({
  user,
  onNavigate,
  onLogout,
  products,
  addProduct,
  deleteProduct,
}) {
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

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

  const summary = useMemo(() => {
    return {
      total: products.length,
      lowStock: products.filter((product) => product.stock <= product.minStock)
        .length,
      totalStock: products.reduce((acc, product) => acc + product.stock, 0),
      inventoryValue: products.reduce(
        (acc, product) => acc + product.stock * product.purchasePrice,
        0
      ),
    };
  }, [products]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.category.trim() ||
      !form.provider.trim() ||
      !form.purchasePrice ||
      !form.salePrice ||
      !form.stock ||
      !form.minStock
    ) {
      setMessage("Completa todos los campos del producto.");
      return;
    }

    const purchasePrice = Number(form.purchasePrice);
    const salePrice = Number(form.salePrice);
    const stock = Number(form.stock);
    const minStock = Number(form.minStock);

    if (
      purchasePrice < 0 ||
      salePrice < 0 ||
      stock < 0 ||
      minStock < 0
    ) {
      setMessage("Los valores numéricos no pueden ser negativos.");
      return;
    }

    if (salePrice < purchasePrice) {
      setMessage(
        "El precio de venta no debe ser menor al precio de compra."
      );
      return;
    }

    addProduct({
      name: form.name.trim(),
      category: form.category.trim(),
      provider: form.provider.trim(),
      purchasePrice,
      salePrice,
      stock,
      minStock,
    });

    setForm(initialForm);
    setMessage("Producto registrado correctamente.");
  };

  return (
    <AdminLayout
      title="Productos"
      subtitle="Gestiona el catálogo principal de la bodega y sus datos base."
      currentPage="products"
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
              {summary.total}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Stock total
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {summary.totalStock}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Productos con alerta
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {summary.lowStock}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Valor del inventario
            </p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {formatCurrency(summary.inventoryValue)}
            </p>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.95fr_1.45fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Registrar producto
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Ingresa la información principal del producto.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Nombre del producto
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ej. Arroz Costeño 5kg"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Categoría
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Ej. Abarrotes"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Proveedor
                  </label>
                  <input
                    type="text"
                    name="provider"
                    value={form.provider}
                    onChange={handleChange}
                    placeholder="Ej. Alicorp"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Precio de compra
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="purchasePrice"
                    value={form.purchasePrice}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Precio de venta
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="salePrice"
                    value={form.salePrice}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Stock actual
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Stock mínimo
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="minStock"
                    value={form.minStock}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  />
                </div>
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
                Guardar producto
              </button>
            </form>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Catálogo de productos
                </h3>
                <p className="text-sm text-slate-500">
                  Lista central de productos registrados en el sistema.
                </p>
              </div>

              <div className="w-full lg:w-[320px]">
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar por nombre, categoría o proveedor"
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
                    <th className="px-5 py-3 font-semibold">Compra</th>
                    <th className="px-5 py-3 font-semibold">Venta</th>
                    <th className="px-5 py-3 font-semibold">Stock</th>
                    <th className="px-5 py-3 font-semibold">Estado</th>
                    <th className="px-5 py-3 font-semibold">Acciones</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => {
                      const status = getStockStatus(product);

                      return (
                        <tr key={product.id} className="hover:bg-slate-50/80">
                          <td className="px-5 py-4">
                            <div>
                              <p className="font-semibold text-slate-800">
                                {product.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                Mínimo: {product.minStock} und.
                              </p>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-slate-600">
                            {product.category}
                          </td>

                          <td className="px-5 py-4 text-slate-600">
                            {product.provider}
                          </td>

                          <td className="px-5 py-4 text-slate-700">
                            {formatCurrency(product.purchasePrice)}
                          </td>

                          <td className="px-5 py-4 font-semibold text-slate-900">
                            {formatCurrency(product.salePrice)}
                          </td>

                          <td className="px-5 py-4 text-slate-700">
                            {product.stock}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.classes}`}
                            >
                              {status.label}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-5 py-8 text-center text-sm text-slate-500"
                      >
                        No se encontraron productos.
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