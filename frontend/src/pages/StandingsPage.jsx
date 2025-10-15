import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx"; // ⬅️ usamos auth

const StandingsPage = () => {
  const { auth } = useAuth(); // lo dejamos por si querés usar más adelante

  const [tournaments, setTournaments] = useState([]);
  const [standings, setStandings] = useState([]);
  const [players, setPlayers] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const fetchJSON = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth?.token}`,
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
    return res.json();
  };

  useEffect(() => {
    const loadTournaments = async () => {
      const data = await fetchJSON(`${API_URL}/tournaments`);
      setTournaments(data);
    };
    loadTournaments();
  }, []);

  const loadStandings = async (tournamentId) => {
    const data = await fetchJSON(`${API_URL}/standings/${tournamentId}`);
    setStandings(data);
  };

  const loadPlayers = async (tournamentId) => {
    const data = await fetchJSON(`${API_URL}/players/tournament/${tournamentId}`);
    setPlayers(data);
  };

  const handleTournamentChange = (e) => {
    const id = e.target.value;
    setSelectedTournament(id);
    if (id) {
      loadStandings(id);
      loadPlayers(id);
    } else {
      setStandings([]);
      setPlayers([]);
    }
  };

  // ➤ Top 5 goleadores
  const topScorers = [...players]
    .filter((p) => p.goals && p.goals > 0)
    .sort((a, b) => b.goals - a.goals)
    .slice(0, 5);

  const yellowCards = [...players]
    .filter((p) => p.yellowCards && p.yellowCards > 0)
    .sort((a, b) => b.yellowCards - a.yellowCards);

  const redCards = [...players]
    .filter((p) => p.redCards && p.redCards > 0)
    .sort((a, b) => b.redCards - a.redCards);

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      {/* Seleccionar torneo */}
      <div className="bg-violet-900/80 rounded-xl shadow-2xl p-6 mb-8 border border-violet-700 w-full max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-center mb-4 text-teal-300 drop-shadow">Seleccionar Torneo</h2>
        <select
          value={selectedTournament}
          onChange={handleTournamentChange}
          className="border border-teal-400 bg-violet-950/60 p-2 rounded w-full text-white"
        >
          <option value="" className="text-violet-300">-- Selecciona un torneo --</option>
          {tournaments.map((t) => (
            <option key={t._id} value={t._id} className="text-black">
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* 📊 Tabla de posiciones */}
      {standings.length > 0 && (
        <div className="bg-gradient-to-br from-violet-800 via-violet-900 to-blue-900 rounded-xl shadow-2xl p-6 mb-8 border border-teal-400 w-full max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-white drop-shadow">
            📊 Tabla de Posiciones
          </h2>
          <table className="w-full border-collapse border text-white">
            <thead>
              <tr className="bg-violet-900 text-teal-300 text-center">
                <th className="p-2">Equipo</th>
                <th className="p-2">PJ</th>
                <th className="p-2">G</th>
                <th className="p-2">E</th>
                <th className="p-2">P</th>
                <th className="p-2">GF</th>
                <th className="p-2">GC</th>
                <th className="p-2">DG</th>
                <th className="p-2">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((team, i) => (
                <tr
                  key={team._id}
                  className={`text-center ${
                    i === 0
                      ? "bg-teal-900/40"
                      : i >= standings.length - 2
                      ? "bg-red-900/40"
                      : "bg-violet-950/40"
                  }`}
                >
                  <td className="flex items-center gap-2 p-2">
                    <img
                      src={team.logo || "/default-logo.png"}
                      alt={team.team}
                      className="w-8 h-8 rounded-full object-cover border-2 border-teal-300 drop-shadow"
                    />
                    <span className="text-white font-semibold drop-shadow">{team.team}</span>
                  </td>
                  <td className="p-2">{team.played}</td>
                  <td className="p-2">{team.wins}</td>
                  <td className="p-2">{team.draws}</td>
                  <td className="p-2">{team.losses}</td>
                  <td className="p-2">{team.goalsFor}</td>
                  <td className="p-2">{team.goalsAgainst}</td>
                  <td className="p-2">{team.goalDiff}</td>
                  <td className="p-2 font-bold text-teal-300 drop-shadow">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Estadísticas del torneo */}
      {selectedTournament && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Goleadores */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-center mb-4">🥅 Goleadores</h3>
            {topScorers.length === 0 ? (
              <p className="text-gray-500 text-center">Sin datos</p>
            ) : (
              topScorers.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center gap-3 mb-2 border-b pb-2"
                >
                  <img
                    src={p.photo || "/default-player.png"}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <img
                        src={p.team?.logo || "/default-logo.png"}
                        alt={p.team?.name}
                        className="w-5 h-5 rounded-full"
                      />
                      {p.team?.name}
                    </p>
                  </div>
                  <span className="font-bold">{p.goals}</span>
                </div>
              ))
            )}
          </div>

          {/* Amarillas */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-center mb-4">🟨 Amarillas</h3>
            {yellowCards.length === 0 ? (
              <p className="text-gray-500 text-center">Sin datos</p>
            ) : (
              yellowCards.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center gap-3 mb-2 border-b pb-2"
                >
                  <img
                    src={p.photo || "/default-player.png"}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <img
                        src={p.team?.logo || "/default-logo.png"}
                        alt={p.team?.name}
                        className="w-5 h-5 rounded-full"
                      />
                      {p.team?.name}
                    </p>
                  </div>
                  <span className="font-bold">{p.yellowCards}</span>
                </div>
              ))
            )}
          </div>

          {/* Rojas */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-center mb-4">🟥 Rojas</h3>
            {redCards.length === 0 ? (
              <p className="text-gray-500 text-center">Sin datos</p>
            ) : (
              redCards.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center gap-3 mb-2 border-b pb-2"
                >
                  <img
                    src={p.photo || "/default-player.png"}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <img
                        src={p.team?.logo || "/default-logo.png"}
                        alt={p.team?.name}
                        className="w-5 h-5 rounded-full"
                      />
                      {p.team?.name}
                    </p>
                  </div>
                  <span className="font-bold">{p.redCards}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StandingsPage;



