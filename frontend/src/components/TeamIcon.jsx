import React from "react";

const TeamIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g>
      <rect x="8" y="16" width="48" height="32" rx="16" fill="#2196f3" className="team-shield" />
      <circle cx="20" cy="32" r="4" fill="#fff" />
      <circle cx="32" cy="32" r="4" fill="#fff" />
      <circle cx="44" cy="32" r="4" fill="#fff" />
    </g>
    <style>{`
      .team-shield { transition: fill 0.4s; }
      svg:hover .team-shield { fill: #4caf50; }
    `}</style>
  </svg>
);

export default TeamIcon;
