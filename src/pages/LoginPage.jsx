import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onLogin(form);

    if (!ok) {
      setError("Usuario o contraseña incorrectos");
      return;
    }

    setError("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#8B0E16]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_28%),linear-gradient(135deg,#9f1020_0%,#c1121f_45%,#7f0d17_100%)]" />
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-black/10 blur-3xl" />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-2">
        <div className="hidden items-center px-16 lg:flex xl:px-24">
          <div className="max-w-xl text-white">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 text-4xl shadow-2xl backdrop-blur-md ring-1 ring-white/30">
              🏪
            </div>

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-red-100/90">
              Sistema de gestión
            </p>

            <h1 className="text-5xl font-black leading-tight xl:text-6xl">
              Bodega El Peruano
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-red-50/90">
              Plataforma para administrar ventas, inventario y productos
              principales de la bodega con una interfaz clara, rápida y segura.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md shadow-lg">
                <p className="text-3xl font-extrabold">+500</p>
                <p className="mt-1 text-sm text-red-50/85">Ventas registradas</p>
              </div>

              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md shadow-lg">
                <p className="text-3xl font-extrabold">24/7</p>
                <p className="mt-1 text-sm text-red-50/85">Control del negocio</p>
              </div>

              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md shadow-lg">
                <p className="text-3xl font-extrabold">100%</p>
                <p className="mt-1 text-sm text-red-50/85">Gestión centralizada</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-16">
          <div className="w-full max-w-md rounded-[32px] border border-white/40 bg-white/90 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-10">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600 text-3xl text-white shadow-lg lg:hidden">
                🏪
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Bienvenido
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Inicia sesión para acceder al sistema de ventas e inventario.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Usuario
                </label>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                  placeholder="Ingresa tu usuario"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    Contraseña
                  </label>
                  <button
                    type="button"
                    className="text-sm font-medium text-red-600 transition hover:text-red-700 hover:underline"
                  >
                    Olvidé mi contraseña
                  </button>
                </div>

                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Ingresa tu contraseña"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                />
              </div>

              {error && (
                <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-4 py-3.5 font-semibold text-white shadow-lg transition duration-200 hover:from-red-700 hover:to-red-600 hover:shadow-xl"
              >
                Ingresar al sistema
              </button>
            </form>

            <div className="mt-6 border-t border-slate-200 pt-5 text-center">
              <p className="text-sm text-slate-500">
                Acceso seguro para el personal autorizado de la bodega.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}