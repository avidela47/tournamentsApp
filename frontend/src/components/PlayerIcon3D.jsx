import React from "react";

const PlayerIcon3D = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Fondo circular con sombra */}
    <ellipse cx="32" cy="36" rx="24" ry="22" fill="url(#bgGradient)" />
    <defs>
      <radialGradient id="bgGradient" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
        <stop offset="0%" stopColor="#fffbe6" />
        <stop offset="100%" stopColor="#ffe0b2" />
      </radialGradient>
    </defs>
    {/* Cabeza con sombra */}
    <ellipse cx="32" cy="22" rx="10" ry="10" fill="url(#skinGradient)" />
    <defs>
      <radialGradient id="skinGradient" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
        <stop offset="0%" stopColor="#f9c9a9" />
        <stop offset="100%" stopColor="#e6a06a" />
      </radialGradient>
    </defs>
    {/* Cabello con brillo */}
    <path d="M22 22 Q32 10 42 22 Q32 18 22 22" fill="#7C4A2D" stroke="#5a2e13" strokeWidth="2" />
    {/* Camiseta con cuello y sombra */}
    <rect x="22" y="32" width="20" height="14" rx="7" fill="url(#shirtGradient)" />
    <defs>
      <linearGradient id="shirtGradient" x1="22" y1="32" x2="42" y2="46" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ff5a5f" />
        <stop offset="1" stopColor="#d7263d" />
      </linearGradient>
    </defs>
    <ellipse cx="32" cy="32" rx="6" ry="3" fill="#fff" opacity="0.5" />
    {/* Número destacado */}
    <text x="39" y="44" fontSize="8" fontWeight="bold" fill="#fff" stroke="#d7263d" strokeWidth="0.5">10</text>
    {/* Sombra bajo la cabeza */}
    <ellipse cx="32" cy="30" rx="8" ry="3" fill="#000" opacity="0.08" />
    {/* Detalle de camiseta */}
    <rect x="28" y="38" width="8" height="3" rx="1.5" fill="#fff" opacity="0.3" />
  </svg>
);

export default PlayerIcon3D;
