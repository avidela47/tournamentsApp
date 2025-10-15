import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx"; // ⬅️ usamos auth del contexto

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TeamPage = () => {
  const { auth } = useAuth();                // ⬅️ usamos auth
  const isAdmin = auth?.role === "admin";    // ⬅️ check de rol correcto

  const [teams, setTeams] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [form, setForm] = useState({ name: "", logo: "", tournament: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchJSON = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth?.token}`, // ⬅️ añadimos token
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
    return res.json();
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
    loadTeams();
    loadTournaments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetchJSON(`${API_URL}/teams/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
    } else {
      await fetchJSON(`${API_URL}/teams`, {
        method: "POST",
        body: JSON.stringify(form),
      });
    }
    setForm({ name: "", logo: "", tournament: "" });
    setEditingId(null);
    await loadTeams();
  };

  const handleEdit = (team) => {
    setForm({
      name: team.name,
      logo: team.logo,
      tournament: team.tournament?._id || "",
    });
    setEditingId(team._id);
  };

  const handleDelete = async (id) => {
    await fetchJSON(`${API_URL}/teams/${id}`, { method: "DELETE" });
    await loadTeams();
  };

  // Agrupar por torneo
  const groupedByTournament = tournaments.map((tournament) => ({
    ...tournament,
    teams: teams.filter(
      (team) => String(team.tournament?._id) === String(tournament._id)
    ),
  }));

  return (
  <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0 font-[Inter]" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      {/* 📌 Formulario: solo admin */}
      {isAdmin && (
        <div className="rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-extrabold text-center mb-4 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
            ➕ {editingId ? "Editar Equipo" : "Crear Equipo"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-[Inter]"
          >
            <input
              type="text"
              placeholder="Nombre del Equipo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
              required
            />
            <input
              type="text"
              placeholder="URL del Escudo"
              value={form.logo}
              onChange={(e) => setForm({ ...form, logo: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
            />
            <select
              value={form.tournament}
              onChange={(e) => setForm({ ...form, tournament: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white font-semibold"
              required
            >
              <option value="" className="text-indigo-300 dark:text-fuchsia-300">Seleccionar Torneo</option>
              {tournaments.map((t) => (
                <option key={t._id} value={t._id} className="text-black dark:text-white">
                  {t.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-3 rounded-full font-bold shadow-lg hover:from-indigo-700 hover:to-fuchsia-700 transition text-lg drop-shadow-lg font-[Inter]"
            >
              {editingId ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </div>
      )}

      {/* 📌 Lista agrupada */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
        🏆 Lista de Equipos
      </h2>
      {groupedByTournament.map((tournament) => (
        <div key={tournament._id} className="mb-10">
          <div className="flex flex-col items-center mb-6">
            <img
              src={tournament.logo || "/default-logo.png"}
              alt={tournament.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-indigo-400 dark:border-fuchsia-400 mb-2 drop-shadow-lg"
            />
            <h3 className="text-2xl font-bold bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">{tournament.name}</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {tournament.teams.length === 0 ? (
              <p className="text-violet-300 col-span-full text-center">
                No hay equipos en este torneo.
              </p>
            ) : (
              tournament.teams.map((team) => (
                <div
                  key={team._id}
                  className="rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl p-4 flex flex-col items-center text-center w-52 hover:scale-105 transition-transform duration-200 font-[Inter]"
                >
                  <img
                    src={team.logo || "/default-logo.png"}
                    alt={team.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-indigo-400 dark:border-fuchsia-400 mb-3 drop-shadow"
                  />
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white drop-shadow mb-1 font-[Inter]">{team.name}</h4>
                  {/* Botones: solo admin */}
                  {isAdmin && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handleEdit(team)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black px-2 py-1 rounded text-sm drop-shadow font-[Inter]"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(team._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm drop-shadow font-[Inter]"
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamPage;



