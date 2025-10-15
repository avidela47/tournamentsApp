import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx"; // ⬅️ traemos el contexto

const MatchPage = () => {
  const { auth } = useAuth();              // ⬅️ usamos auth
  const isAdmin = auth?.role === "admin";  // ⬅️ check de rol

  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [form, setForm] = useState({
    tournament: "",
    date: "",
    jornada: "",
    homeTeam: "",
    awayTeam: "",
    homeGoals: "",
    awayGoals: "",
    referee: "",
  });
  const [editingId, setEditingId] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  // ============================
  // Fetch Helper con Token
  // ============================
  const fetchJSON = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth?.token}`, // ⬅️ enviamos token
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
    return res.json();
  };

  // ============================
  // Cargar datos
  // ============================
  const loadMatches = async () => {
    const data = await fetchJSON(`${API_URL}/matches`);
    setMatches(data || []);
  };

  const loadTeams = async () => {
    const data = await fetchJSON(`${API_URL}/teams`);
    setTeams(data || []);
  };

  const loadTournaments = async () => {
    const data = await fetchJSON(`${API_URL}/tournaments`);
    setTournaments(data || []);
  };

  useEffect(() => {
    loadMatches();
    loadTeams();
    loadTournaments();
  }, []);

  // ============================
  // Crear / Editar partido
  // ============================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetchJSON(`${API_URL}/matches/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
    } else {
      await fetchJSON(`${API_URL}/matches`, {
        method: "POST",
        body: JSON.stringify(form),
      });
    }
    setForm({
      tournament: "",
      date: "",
      jornada: "",
      homeTeam: "",
      awayTeam: "",
      homeGoals: "",
      awayGoals: "",
      referee: "",
    });
    setEditingId(null);
    await loadMatches();
  };

  const handleEdit = (match) => {
    setForm({
      tournament: match.tournament?._id || "",
      date: match.date?.substring(0, 10) || "",
      jornada: match.jornada || "",
      homeTeam: match.homeTeam?._id || "",
      awayTeam: match.awayTeam?._id || "",
      homeGoals: match.homeGoals,
      awayGoals: match.awayGoals,
      referee: match.referee,
    });
    setEditingId(match._id);
  };

  const handleDelete = async (id) => {
    await fetchJSON(`${API_URL}/matches/${id}`, { method: "DELETE" });
    await loadMatches();
  };

  // ============================
  // Agrupar partidos por torneo
  // ============================
  const groupedMatches = tournaments.map((t) => ({
    ...t,
    matches: matches
      .filter((m) => m.tournament && String(m.tournament._id) === String(t._id))
      .sort((a, b) => new Date(a.date) - new Date(b.date)),
  }));

  return (
  <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0 font-[Inter]" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      {/* 📌 Formulario: solo admin */}
      {isAdmin && (
        <div className="rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-extrabold text-center mb-4 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
            ➕ {editingId ? "Editar Partido" : "Crear Partido"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center font-[Inter]"
          >
            <select
              value={form.tournament}
              onChange={(e) => setForm({ ...form, tournament: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-full"
              required
            >
              <option value="" className="text-indigo-300 dark:text-fuchsia-300">-- Seleccionar Torneo --</option>
              {tournaments.map((t) => (
                <option key={t._id} value={t._id} className="text-black dark:text-white">
                  {t.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-full"
            />

            <input
              type="number"
              placeholder="Fecha (1,2,3..)"
              value={form.jornada}
              onChange={(e) => setForm({ ...form, jornada: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-full"
              min="1"
            />

            <div className="flex gap-2">
              <select
                value={form.homeTeam}
                onChange={(e) => setForm({ ...form, homeTeam: e.target.value })}
                className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-2/3"
                required
              >
                <option value="" className="text-indigo-300 dark:text-fuchsia-300">-- Equipo Local --</option>
                {teams
                  .filter((team) => String(team.tournament?._id) === form.tournament)
                  .map((t) => (
                    <option key={t._id} value={t._id} className="text-black dark:text-white">
                      {t.name}
                    </option>
                  ))}
              </select>
              <input
                type="number"
                placeholder="Goles Local"
                value={form.homeGoals}
                onChange={(e) => setForm({ ...form, homeGoals: e.target.value })}
                className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-1/3"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={form.awayTeam}
                onChange={(e) => setForm({ ...form, awayTeam: e.target.value })}
                className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-2/3"
                required
              >
                <option value="" className="text-indigo-300 dark:text-fuchsia-300">-- Equipo Visitante --</option>
                {teams
                  .filter((team) => String(team.tournament?._id) === form.tournament)
                  .map((t) => (
                    <option key={t._id} value={t._id} className="text-black dark:text-white">
                      {t.name}
                    </option>
                  ))}
              </select>
              <input
                type="number"
                placeholder="Goles Visitante"
                value={form.awayGoals}
                onChange={(e) => setForm({ ...form, awayGoals: e.target.value })}
                className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-1/3"
              />
            </div>

            <input
              type="text"
              placeholder="Árbitro"
              value={form.referee}
              onChange={(e) => setForm({ ...form, referee: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold w-full md:w-2/3"
            />

            <button
              type="submit"
              className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-3 rounded-full font-bold shadow-lg hover:from-indigo-700 hover:to-fuchsia-700 transition text-lg drop-shadow-lg font-[Inter]"
            >
              {editingId ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </div>
      )}

      {/* 📌 Lista de partidos */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
        📅 Lista de Partidos
      </h2>
      {groupedMatches.map((tournament) => (
        <div key={tournament._id} className="mb-10">
          <div className="flex flex-col items-center mb-6">
            <img
              src={tournament.logo || "/default-logo.png"}
              alt={tournament.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-indigo-400 dark:border-fuchsia-400 mb-2 drop-shadow-lg"
            />
            <h3 className="text-2xl font-bold bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">{tournament.name}</h3>
          </div>

          {tournament.matches.length === 0 ? (
            <p className="text-violet-300 text-center">No hay partidos en este torneo.</p>
          ) : (
            [...new Set(tournament.matches.map((m) => m.jornada))].map((jornada) => (
              <div key={jornada} className="mb-6">
                <h4 className="text-lg font-bold uppercase text-center mb-3 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow font-[Inter]">
                  FECHA {jornada}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {tournament.matches
                    .filter((m) => m.jornada === jornada)
                    .map((match) => (
                      <div
                        key={match._id}
                        className="rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl p-2 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200 font-[Inter]"
                      >
                        <p className="text-xs text-indigo-400 dark:text-fuchsia-400 mb-2 font-semibold">
                          {new Date(match.date).toLocaleDateString()} — Árbitro: {match.referee}
                        </p>
                        <div className="flex items-center justify-center gap-3">
                          <div className="flex flex-col items-center">
                            <img
                              src={match.homeTeam?.logo || "/default-logo.png"}
                              alt={match.homeTeam?.name}
                              className="w-10 h-10 rounded-full border-2 border-indigo-400 dark:border-fuchsia-400 mb-1 drop-shadow"
                            />
                            <p className="text-sm text-slate-900 dark:text-white drop-shadow font-[Inter]">{match.homeTeam?.name}</p>
                          </div>
                          <span className="font-bold text-base text-slate-900 dark:text-white drop-shadow font-[Inter]">
                            {match.homeGoals} - {match.awayGoals}
                          </span>
                          <div className="flex flex-col items-center">
                            <img
                              src={match.awayTeam?.logo || "/default-logo.png"}
                              alt={match.awayTeam?.name}
                              className="w-10 h-10 rounded-full border-2 border-indigo-400 dark:border-fuchsia-400 mb-1 drop-shadow"
                            />
                            <p className="text-sm text-slate-900 dark:text-white drop-shadow font-[Inter]">{match.awayTeam?.name}</p>
                          </div>
                        </div>

                        {/* 📌 Botones: solo admin */}
                        {isAdmin && (
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => handleEdit(match)}
                              className="bg-yellow-400 hover:bg-yellow-500 text-black px-2 py-1 rounded text-xs drop-shadow font-[Inter]"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDelete(match._id)}
                              className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs drop-shadow font-[Inter]"
                            >
                              Eliminar
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
};

export default MatchPage;






