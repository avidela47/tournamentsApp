import React from "react";

const StandingsIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Podio */}
    <rect x="16" y="36" width="10" height="16" rx="3" fill="#ffd700" />
    <rect x="28" y="28" width="10" height="24" rx="3" fill="#80d8ff" />
    <rect x="40" y="44" width="10" height="8" rx="3" fill="#ff80ab" />
    {/* Puestos */}
    <text x="21" y="50" fontSize="8" fontWeight="bold" fill="#fff">2</text>
    <text x="33" y="40" fontSize="8" fontWeight="bold" fill="#fff">1</text>
    <text x="45" y="50" fontSize="8" fontWeight="bold" fill="#fff">3</text>
    {/* Banderas */}
    <rect x="32" y="18" width="6" height="6" rx="1" fill="#4caf50" />
    <rect x="34" y="14" width="2" height="4" fill="#388e3c" />
    {/* Radial chart animado al hover */}
    <circle cx="32" cy="32" r="28" stroke="#ffd700" strokeWidth="2" opacity="0.1" />
    <style>{`
      rect, text, circle { transition: filter 0.3s; }
      svg:hover rect, svg:hover text, svg:hover circle { filter: drop-shadow(0 0 6px #80d8ff); }
    `}</style>
  </svg>
);

export default StandingsIcon;
