import React from "react";

const FinalIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Blanco */}
    <circle cx="32" cy="32" r="20" fill="#fff3e0" stroke="#ff80ab" strokeWidth="3" />
    <circle cx="32" cy="32" r="12" fill="#ffe0b2" stroke="#ff80ab" strokeWidth="2" />
    <circle cx="32" cy="32" r="6" fill="#ffd700" />
    {/* Flecha */}
    <rect x="30" y="10" width="4" height="24" rx="2" fill="#80d8ff" />
    <polygon points="32,6 36,14 28,14" fill="#80d8ff" />
    {/* Chispas al centro */}
    <circle cx="32" cy="32" r="2" fill="#ff80ab" />
    <circle cx="36" cy="32" r="1" fill="#ffd700" />
    <circle cx="28" cy="32" r="1" fill="#ffd700" />
    {/* Animación target lock al hover */}
    <style>{`
      circle, rect, polygon { transition: filter 0.3s; }
      svg:hover circle, svg:hover rect, svg:hover polygon { filter: drop-shadow(0 0 8px #ff80ab); }
    `}</style>
  </svg>
);

export default FinalIcon;
