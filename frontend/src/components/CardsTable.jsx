import React from "react";

/**
 * cards: [
 *   { playerId, name, photo, teamName, teamLogo, count }
 * ]
 */
const CardsTable = ({ cards, type }) => {
  return (
    <div className="w-full mb-6">
      <h2
        className={`text-xl font-bold mb-4 ${
          type === "yellow" ? "text-yellow-400 drop-shadow" : "text-red-400 drop-shadow"
        }`}
      >
        {type === "yellow" ? "Tarjetas Amarillas" : "Tarjetas Rojas"}
      </h2>
      <div className={`w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 py-4`}>
        {cards.map((c) => (
          <div key={c.playerId} className={`rounded-xl shadow-2xl border-2 p-4 flex flex-col items-center min-w-[220px] max-w-xs mx-auto ${type === "yellow" ? "bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 border-yellow-400" : "bg-gradient-to-br from-red-400 via-red-600 to-red-800 border-red-400"}`}>
            <div className="flex flex-col items-center mb-2">
              {c.photo && (
                <img
                  src={c.photo}
                  alt={c.name}
                  className={`w-14 h-14 rounded-full object-cover border-2 ${type === "yellow" ? "border-yellow-400" : "border-red-400"} drop-shadow mb-2`}
                />
              )}
              <span className="text-white font-bold text-lg drop-shadow text-center">{c.name}</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              {c.teamLogo && (
                <img
                  src={c.teamLogo}
                  alt={c.teamName}
                  className={`w-8 h-8 object-cover border-2 ${type === "yellow" ? "border-yellow-400" : "border-red-400"} drop-shadow`}
                />
              )}
              <span className={`font-semibold drop-shadow ${type === "yellow" ? "text-yellow-300" : "text-red-300"}`}>{c.teamName}</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className={`font-bold text-xl drop-shadow ${type === "yellow" ? "text-yellow-400" : "text-red-400"}`}>{c.count}</span>
              <span className="text-white font-semibold">{type === "yellow" ? "Amarillas" : "Rojas"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsTable;
