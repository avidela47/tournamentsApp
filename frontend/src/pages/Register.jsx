import React, { useState } from "react";
import { registerUser } from "../service/api.js";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import footballImg from "../assets/football-illustration.png";
import logo2 from "../assets/logo2.png";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      setSuccess("Usuario registrado con éxito 🎉");
      setError("");
      // ✅ redirigimos al login, no al endpoint
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err?.response?.data?.message || "Error al registrarse");
    }
  };

  return (
    <div
      className="fixed inset-0 w-full h-full flex flex-col items-center justify-center px-2 py-4 m-0"
      style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh'}}
    >
      <div className="p-4 sm:p-6 rounded-xl shadow-xl w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto relative z-10 -mt-8 sm:-mt-16"
        style={{background: 'rgba(42, 24, 71, 0.92)', border: '1.5px solid #3e256b'}}>
        <div className="flex items-center justify-center mb-6 gap-3">
          <h2 className="text-xl sm:text-2xl text-white drop-shadow">Crear Cuenta</h2>
          <img src={footballImg} alt="Football players" className="w-12 h-12 sm:w-16 sm:h-16" />
        </div>

        {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3 text-center">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center border-b border-violet-700 py-2">
            <FaUser className="text-teal-300 mr-3" />
            <input
              type="text"
              placeholder="Nombre"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full bg-transparent outline-none text-white placeholder:text-violet-200 text-base"
              required
            />
          </div>
          <div className="flex items-center border-b border-gray-300 py-2">
            <FaEnvelope className="text-teal-300 mr-3" />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent outline-none text-white placeholder:text-violet-200 text-base"
              required
            />
          </div>
          <div className="flex items-center border-b border-gray-300 py-2">
            <FaLock className="text-teal-300 mr-3" />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-transparent outline-none text-white placeholder:text-violet-200 text-base"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-teal-400 to-blue-500 text-white py-2 rounded-full font-semibold shadow-md hover:from-teal-500 hover:to-blue-600 transition text-base sm:text-lg drop-shadow"
          >
            Registrarse
          </button>
        </form>

        <div className="flex justify-center mt-6">
          <img src={logo2} alt="Super League7" className="w-20 h-12 sm:w-32 sm:h-20 object-contain drop-shadow" />
        </div>

        <p className="text-sm text-center mt-4 text-gray-700">
          <span className="text-violet-200">¿Ya tienes cuenta?{' '}</span>
          <Link to="/login" className="font-semibold text-teal-300 hover:underline">
            Iniciar sesión
          </Link>
        </p>
      </div>
  {/* Fondo overlay para oscurecer */}
    </div>
  );
};

export default Register;
