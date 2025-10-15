import React from "react";

const TeamIcon3D = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Escudo fondo */}
    <path d="M32 8 Q56 16 32 56 Q8 16 32 8 Z" fill="url(#shieldGradient)" stroke="#1976d2" strokeWidth="3" />
    <defs>
      <linearGradient id="shieldGradient" x1="32" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#64b5f6" />
        <stop offset="1" stopColor="#1976d2" />
      </linearGradient>
    </defs>
    {/* Siluetas jugadores */}
    <ellipse cx="32" cy="28" rx="7" ry="7" fill="#fff" opacity="0.95" />
    <ellipse cx="24" cy="34" rx="4" ry="4" fill="#fff" opacity="0.85" />
    <ellipse cx="40" cy="34" rx="4" ry="4" fill="#fff" opacity="0.85" />
    {/* Sombra bajo siluetas */}
    <ellipse cx="32" cy="38" rx="10" ry="3" fill="#000" opacity="0.08" />
    {/* Borde y brillo animado al hover */}
    <style>{`
      path { transition: filter 0.3s; }
      svg:hover path { filter: drop-shadow(0 0 8px #42a5f5); }
    `}</style>
  </svg>
);

export default TeamIcon3D;
