import React, { useState } from "react";
import { loginUser } from "../service/api.js";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { FaEnvelope, FaLock } from "react-icons/fa";
import footballImg from "../assets/football-illustration.png";
import logo2 from "../assets/logo2.png";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // ⬅️ usar login() del contexto
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      // res.data debe traer { token, user:{ username, email, role } } desde el backend
      if (res.data?.token) {
        login({
          token: res.data.token,
          role: res.data.user?.role,
          name: res.data.user?.username, // 🔄 corregido: username, no name
          email: res.data.user?.email,
        });
        navigate("/home");
      } else {
        setError("Respuesta inválida del servidor");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <div
      className="fixed inset-0 w-full h-full flex flex-col items-center justify-center px-2 py-4 m-0"
      style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh'}}
    >
  <div className="p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto relative z-10 -mt-8 sm:-mt-16">
        <div className="flex flex-col items-center justify-center mb-6 gap-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center drop-shadow-lg font-[Inter] tracking-tight bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent mb-2">Iniciar sesión</h2>
          <img src={footballImg} alt="Football players" className="w-12 h-12 sm:w-16 sm:h-16" />
        </div>

        {error && <p className="text-red-500 text-sm mb-3 text-center font-[Inter]">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5 font-[Inter]">
          <div className="flex items-center border-b border-indigo-400 dark:border-fuchsia-400 py-2">
            <FaEnvelope className="text-indigo-400 dark:text-fuchsia-400 mr-3" />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 text-base"
              required
            />
          </div>
          <div className="flex items-center border-b border-indigo-400 dark:border-fuchsia-400 py-2">
            <FaLock className="text-indigo-400 dark:text-fuchsia-400 mr-3" />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 text-base"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-3 rounded-full font-bold shadow-lg hover:from-indigo-700 hover:to-fuchsia-700 transition text-lg drop-shadow-lg font-[Inter]"
          >
            Iniciar sesión
          </button>
        </form>

        <div className="flex justify-center mt-6">
          <img src={logo2} alt="Super League7" className="w-20 h-12 sm:w-32 sm:h-20 object-contain drop-shadow" />
        </div>

        <p className="text-sm text-center mt-4 text-slate-700 dark:text-slate-300 font-[Inter]">
          <span className="text-indigo-400 dark:text-fuchsia-400">¿No tienes cuenta?{' '}</span>
          <Link to="/register" className="font-semibold text-fuchsia-500 hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
  {/* Fondo overlay eliminado para evitar superposición */}
    </div>
  );
};

export default Login;

