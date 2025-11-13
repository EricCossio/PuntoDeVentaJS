import { useForm } from "react-hook-form";

function RegisterPage() {
  const { register } = useForm();
  return (
    <div>
      <form>
        <input
          type="text"
          {...register("username", { required: true, minLength: 5 })}
        />
        <input type="email" {...register("email", { required: true })} />
        <input type="password" {...register("password", { required: true })} />
        <input type="password" {...register("confirm", { required: true })} />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default RegisterPage;
