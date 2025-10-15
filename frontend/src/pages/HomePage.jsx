
import React from "react";
import { Link } from "react-router-dom";
import { Users, Medal, CalendarDays, Trophy, BarChart3, ShieldCheck } from "lucide-react";
import logo2 from "../assets/logo2.png";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";

const HomePage = () => {
  const { auth } = useAuth();
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  
  const menuItems = [
    {
      path: "/teams",
      label: "Equipos",
      icon: <Users size={44} className="text-orange-400" />,
    },
    {
      path: "/players",
      label: "Jugadores",
      icon: <Medal size={44} className="text-indigo-400" />,
    },
    {
      path: "/matches",
      label: "Partidos",
      icon: <CalendarDays size={44} className="text-blue-400" />,
    },
    {
      path: "/tournaments",
      label: "Torneos",
      icon: <Trophy size={44} className="text-fuchsia-400" />,
    },
    {
      path: "/standings",
      label: "Posiciones",
      icon: <BarChart3 size={44} className="text-pink-400" />,
    },
    {
      path: "/finals",
      label: "Ronda Final",
      icon: <ShieldCheck size={44} className="text-violet-400" />,
    },
  ];

  return (
  <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center px-2 py-4 m-0" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh'}}>
      <img src={logo2} alt="Super League7 logo" className="w-24 h-16 sm:w-32 sm:h-20 object-contain mb-2 drop-shadow" />
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 sm:mb-6 text-center drop-shadow-lg font-[Inter] tracking-tight">
        <span className="bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">Bienvenido a Super League7</span>
      </h1>
      <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-slate-700 dark:text-slate-300 text-center max-w-md sm:max-w-xl drop-shadow font-[Inter]">
        {auth?.role === "admin"
          ? <span className="bg-gradient-to-tr from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent font-semibold">Administra tus equipos, jugadores, partidos, torneos, posiciones y rondas finales.</span>
          : <span className="bg-gradient-to-tr from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent font-semibold">Consulta tus equipos, jugadores, partidos, torneos, posiciones y rondas finales.</span>
        }
      </p>

    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 w-full max-w-md sm:max-w-2xl">
      {menuItems.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex flex-col items-center justify-center py-6 sm:py-8 rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl transition-all duration-200 cursor-pointer"
          style={{ minHeight: 120 }}
        >
          <Link to={item.path} className="flex flex-col items-center w-full h-full">
            <span className="mb-2 sm:mb-3">{item.icon}</span>
            <span className="text-sm sm:text-lg font-semibold text-slate-900 dark:text-white text-center drop-shadow">
              {item.label}
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
    </div>
  );
};

export default HomePage;
