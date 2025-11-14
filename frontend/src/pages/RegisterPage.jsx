import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

function ResgisterPage() {
  const { singUp } = useAuth();
  const { register, handleSubmit } = useForm();

  const onSubmit = handleSubmit(async (values) => {
    console.log(values);
    singUp(values);
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-900 px-4">
      <div className="bg-zinc-800 w-full max-w-md p-10 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          Crear cuenta
        </h2>

        <form onSubmit={onSubmit}>

          {/* USERNAME */}
          <input
            type="text"
            placeholder="Username"
            className="
              w-full bg-zinc-700 text-white px-4 py-3 rounded-lg my-3
              focus:outline-none focus:ring-4 focus:ring-zinc-500/40
            "
            {...register("username", { required: true, minLength: 5 })}
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="
              w-full bg-zinc-700 text-white px-4 py-3 rounded-lg my-3
              focus:outline-none focus:ring-4 focus:ring-zinc-500/40
            "
            {...register("email", { required: true })}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="
              w-full bg-zinc-700 text-white px-4 py-3 rounded-lg my-3
              focus:outline-none focus:ring-4 focus:ring-zinc-500/40
            "
            {...register("password", { required: true })}
          />

          {/* CONFIRM */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="
              w-full bg-zinc-700 text-white px-4 py-3 rounded-lg my-3
              focus:outline-none focus:ring-4 focus:ring-zinc-500/40
            "
            {...register("confirm", { required: true })}
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full mt-4
              bg-transparent hover:bg-zinc-600
              text-zinc-300 hover:text-white
              font-semibold py-3 px-4 rounded-lg border border-zinc-500 
              hover:border-zinc-300 transition-all duration-200
            "
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResgisterPage;
    