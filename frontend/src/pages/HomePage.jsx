import React from "react";

function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-2xl">

        {/* Título */}
        <h1 className="text-4xl font-extrabold mb-4">
          Bienvenido al Sistema POS
        </h1>

        {/* Subtítulo */}
        <p className="text-zinc-300 text-lg mb-8">
          Administra tus ventas, productos y deudores de forma rápida y sencilla.
        </p>

        {/* Tarjeta */}
        <div className="bg-zinc-800 p-6 rounded-xl shadow-xl border border-zinc-700 mb-8">
          <h2 className="text-2xl font-bold mb-3">Panel principal</h2>
          <p className="text-zinc-400">
            Selecciona una opción para comenzar a gestionar tu negocio.
          </p>
        </div>

        {/* Botones de acceso rápido */}
        <div className="flex flex-wrap gap-4 justify-center">

          <button className="
            bg-blue-600 hover:bg-blue-700
            px-6 py-3 rounded-lg font-semibold shadow-md transition
          ">
            Registrar Venta
          </button>

          <button className="
            bg-green-600 hover:bg-green-700
            px-6 py-3 rounded-lg font-semibold shadow-md transition
          ">
            Productos
          </button>

          <button className="
            bg-yellow-600 hover:bg-yellow-700
            px-6 py-3 rounded-lg font-semibold shadow-md transition
          ">
            Deudores
          </button>

          <button className="
            bg-purple-600 hover:bg-purple-700
            px-6 py-3 rounded-lg font-semibold shadow-md transition
          ">
            Reportes
          </button>

        </div>
      </div>
    </div>
  );
}

export default HomePage;
