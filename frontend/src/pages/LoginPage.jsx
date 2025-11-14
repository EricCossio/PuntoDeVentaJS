import { useState } from "react";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Por favor llena todos los campos");
      return;
    }

    console.log("Enviando datos:", { email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Inicio de sesión
        </h2>

        {/* EMAIL */}
        <label className="block mb-2 font-medium text-gray-700">Email</label>
        <input
          type="email"
          className="
            w-full p-3 mb-5 
            rounded-xl border border-gray-300
            bg-gray-50
            focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500
            shadow-sm
          "
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <label className="block mb-2 font-medium text-gray-700">Contraseña</label>
        <input
          type="password"
          className="
            w-full p-3 mb-6
            rounded-xl border border-gray-300
            bg-gray-50
            focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500
            shadow-sm
          "
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* BUTTON */}
        <button
          type="submit"
          className="
            w-full p-3 
            bg-blue-600 text-white rounded-xl 
            font-semibold
            shadow-md
            hover:bg-blue-700 hover:shadow-lg 
            transition-all duration-200
          "
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
