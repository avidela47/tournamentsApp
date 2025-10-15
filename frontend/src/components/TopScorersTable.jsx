import React from "react";

/**
 * scorers: [
 *   { playerId, name, photo, teamName, teamLogo, goals }
 * ]
 */
const TopScorersTable = ({ scorers }) => {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-6">
      {scorers.map((s) => (
        <div key={s.playerId} className="bg-gradient-to-br from-violet-800 via-violet-900 to-blue-900 rounded-xl shadow-2xl border-4 border-teal-400 p-6 flex flex-col items-center text-center w-72 hover:scale-105 transition-transform duration-200 mx-auto">
          <img
            src={s.photo || '/default-logo.png'}
            alt={s.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-teal-300 mb-3 drop-shadow"
          />
          <h4 className="text-2xl font-bold text-white drop-shadow mb-1">{s.name}</h4>
          <div className="flex items-center gap-2 mb-2 justify-center">
            {s.teamLogo && (
              <img
                src={s.teamLogo}
                alt={s.teamName}
                className="w-12 h-12 object-cover border-2 border-teal-300 drop-shadow"
              />
            )}
            <span className="text-teal-300 font-semibold drop-shadow text-xl">{s.teamName}</span>
          </div>
          <div className="flex items-center gap-2 mt-2 justify-center">
            <span className="font-bold text-green-400 text-2xl drop-shadow">{s.goals}</span>
            <span className="text-white font-semibold text-xl">Goles</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopScorersTable;
