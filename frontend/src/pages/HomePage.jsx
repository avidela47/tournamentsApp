import React from "react";
import { Link } from "react-router-dom";
import { FaUserAlt, FaCalendarAlt, FaTrophy, FaChartBar, FaBullseye } from "react-icons/fa";
import PlayerIcon from "../components/PlayerIcon.jsx";
import PlayerIcon3D from "../components/PlayerIcon3D.jsx";
import PlayerIconModern from "../components/PlayerIconModern.jsx";
import MatchIcon from "../components/MatchIcon.jsx";
import TournamentIcon from "../components/TournamentIcon.jsx";
import StandingsIcon from "../components/StandingsIcon.jsx";
import FinalIcon from "../components/FinalIcon.jsx";
import TeamIcon from "../components/TeamIcon.jsx";
import TeamIcon3D from "../components/TeamIcon3D.jsx";
import logo2 from "../assets/logo2.png";
import { logo2Color } from "../utils/logo2Color.js";

const HomePage = () => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  
  const menuItems = [
  { path: "/teams", label: "Equipos", icon: <TeamIcon3D />, color: "" },
  { path: "/players", label: "Jugadores", icon: <PlayerIconModern />, color: "" },
  { path: "/matches", label: "Partidos", icon: <MatchIcon />, color: "" },
  { path: "/tournaments", label: "Torneos", icon: <TournamentIcon />, color: "" },
  { path: "/standings", label: "Posiciones", icon: <StandingsIcon />, color: "" },
  { path: "/finals", label: "Ronda Final", icon: <FinalIcon />, color: "" },
  ];

  return (
  <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center px-2 py-4 m-0" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh'}}>
      <img src={logo2} alt="Super League7 logo" className="w-24 h-16 sm:w-32 sm:h-20 object-contain mb-2 drop-shadow" />
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-white text-center drop-shadow">
        Bienvenido a <span style={{color: '#ff007f', fontWeight: 'bold', textShadow: '0 2px 8px #1a0f29'}}>Super League7</span>
      </h1>
      <p className="text-base sm:text-lg mb-6 sm:mb-8 text-violet-200 text-center max-w-md sm:max-w-xl drop-shadow">
        Administra tus equipos, jugadores, partidos, torneos, posiciones y rondas finales.
      </p>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 w-full max-w-md sm:max-w-2xl">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="flex flex-col items-center justify-center py-6 sm:py-8 hover:bg-violet-900/20 rounded-xl transition"
            style={{ minHeight: 120 }}
          >
            <span className="mb-2 sm:mb-3">{item.icon}</span>
            <span className="text-sm sm:text-lg font-semibold text-white text-center drop-shadow">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
