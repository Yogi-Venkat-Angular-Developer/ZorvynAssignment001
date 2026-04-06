import { useStore } from "../store/useStore";

const Login = () => {
  const { login } = useStore();

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-br from-black to-gray-900">

      <div className="bg-card p-8 rounded-2xl border border-border space-y-6 shadow-xl">

        <h2 className="text-2xl font-bold text-center">Login</h2>

        <button
          onClick={() => login("admin")}
          className="w-full py-2 bg-blue-500 rounded hover:scale-105 transition-all duration-300"
        >
          Login as Admin
        </button>

        <button
          onClick={() => login("viewer")}
          className="w-full py-2 bg-green-500 rounded hover:scale-105 transition-all duration-300"
        >
          Login as User
        </button>

      </div>
    </div>
  );
};

export default Login;