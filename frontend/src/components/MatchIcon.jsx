import React from "react";

const MatchIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Fondo cancha */}
    <rect x="8" y="20" width="48" height="24" rx="6" fill="#00e6e6" stroke="#0ff" strokeWidth="2" />
    {/* Líneas de cancha */}
    <rect x="20" y="28" width="24" height="8" rx="2" fill="#fff" opacity="0.7" />
    <line x1="32" y1="20" x2="32" y2="44" stroke="#fff" strokeWidth="2" />
    {/* Marcador digital */}
    <rect x="22" y="10" width="20" height="12" rx="4" fill="#222" stroke="#0ff" strokeWidth="2" />
    <text x="32" y="20" fontSize="8" fontWeight="bold" fill="#0ff" textAnchor="middle">2 - 1</text>
    {/* Efecto neón al hover */}
    <style>{`
      rect, line { transition: filter 0.3s; }
      svg:hover rect, svg:hover line { filter: drop-shadow(0 0 6px #0ff); }
    `}</style>
  </svg>
);

export default MatchIcon;
