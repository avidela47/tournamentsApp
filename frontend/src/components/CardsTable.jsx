
import React from "react";
import { motion } from "framer-motion";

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
      <div className={`w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-6`}>
        {cards.map((c) => (
          <motion.div
            key={c.playerId}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl p-6 flex flex-col items-center text-center w-72 mx-auto transition-all duration-200"
          >
            <img
              src={c.photo || '/default-logo.png'}
              alt={c.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-indigo-400 dark:border-fuchsia-400 mb-3 drop-shadow"
            />
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white drop-shadow mb-1">{c.name}</h4>
            <div className="flex items-center gap-2 mb-2 justify-center">
              {c.teamLogo && (
                <img
                  src={c.teamLogo}
                  alt={c.teamName}
                  className="w-12 h-12 object-cover border-2 border-indigo-400 dark:border-fuchsia-400 drop-shadow"
                />
              )}
              <span className="font-semibold drop-shadow text-indigo-600 dark:text-fuchsia-400 text-xl">{c.teamName}</span>
            </div>
            <div className="flex items-center gap-2 mt-2 justify-center">
              <span className="font-bold text-2xl drop-shadow text-green-400">{c.count}</span>
              <span className="text-slate-900 dark:text-white font-semibold text-xl">{type === "yellow" ? "Amarillas" : "Rojas"}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CardsTable;
