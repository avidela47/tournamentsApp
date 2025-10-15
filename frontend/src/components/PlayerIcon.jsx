import React from "react";

const PlayerIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Cabeza */}
    <ellipse cx="32" cy="22" rx="10" ry="10" fill="#F9C9A9" />
    {/* Cabello */}
    <path d="M22 22 Q32 10 42 22 Q32 18 22 22" fill="#7C4A2D" />
    {/* Camiseta */}
    <rect x="22" y="32" width="20" height="14" rx="7" fill="#FF5A5F" />
    {/* Número */}
    <text x="40" y="44" fontSize="8" fontWeight="bold" fill="#fff">10</text>
  </svg>
);

export default PlayerIcon;
