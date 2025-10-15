import React from "react";

const TournamentIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Copa */}
    <ellipse cx="32" cy="48" rx="14" ry="6" fill="#b2ebf2" />
    <rect x="26" y="32" width="12" height="16" rx="6" fill="#ffd700" />
    <ellipse cx="32" cy="32" rx="12" ry="8" fill="#ffd700" />
    {/* Cintas flotantes */}
    <path d="M26 32 Q20 24 32 24 Q44 24 38 32" stroke="#ff80ab" strokeWidth="2" fill="none" />
    <path d="M38 32 Q44 40 32 40 Q20 40 26 32" stroke="#80d8ff" strokeWidth="2" fill="none" />
    {/* Glow y confeti */}
    <circle cx="32" cy="32" r="16" fill="#ffd700" opacity="0.1" />
    <circle cx="32" cy="32" r="20" fill="#ffd700" opacity="0.05" />
    <circle cx="24" cy="24" r="2" fill="#ff80ab" />
    <circle cx="40" cy="24" r="2" fill="#80d8ff" />
    {/* Animación glow al hover */}
    <style>{`
      ellipse, rect, path, circle { transition: filter 0.3s; }
      svg:hover ellipse, svg:hover rect, svg:hover path, svg:hover circle { filter: drop-shadow(0 0 8px #ffd700); }
    `}</style>
  </svg>
);

export default TournamentIcon;
