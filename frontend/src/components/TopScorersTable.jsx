import React from "react";

/**
 * scorers: [
 *   { playerId, name, photo, teamName, teamLogo, goals }
 * ]
 */
const TopScorersTable = ({ scorers }) => {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 py-4">
      {scorers.map((s) => (
        <div key={s.playerId} className="bg-gradient-to-br from-violet-800 via-violet-900 to-blue-900 rounded-xl shadow-2xl border-2 border-teal-400 p-4 flex flex-col items-center min-w-[220px] max-w-xs mx-auto">
          <div className="flex flex-col items-center mb-2">
            {s.photo && (
              <img
                src={s.photo}
                alt={s.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-teal-300 drop-shadow mb-2"
              />
            )}
            <span className="text-white font-bold text-lg drop-shadow text-center">{s.name}</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            {s.teamLogo && (
              <img
                src={s.teamLogo}
                alt={s.teamName}
                className="w-8 h-8 object-cover border-2 border-teal-300 drop-shadow"
              />
            )}
            <span className="text-teal-300 font-semibold drop-shadow">{s.teamName}</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-green-400 text-xl drop-shadow">{s.goals}</span>
            <span className="text-white font-semibold">Goles</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopScorersTable;
