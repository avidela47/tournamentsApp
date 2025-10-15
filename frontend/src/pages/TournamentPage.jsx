import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx"; // ⬅️ usamos auth

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TournamentPage = () => {
  const { auth } = useAuth();                // ⬅️ usamos auth
  const isAdmin = auth?.role === "admin";    // ⬅️ verificamos rol

  const [tournaments, setTournaments] = useState([]);
  const [form, setForm] = useState({
    name: "",
    logo: "",
    totalRounds: "",
    totalTeams: "",
  });
  const [editingId, setEditingId] = useState(null);

  // ============================
  // Fetch Helper con token
  // ============================
  const fetchJSON = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth?.token}`, // ⬅️ token agregado
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
    return res.json();
  };

  // ============================
  // Cargar Torneos
  // ============================
  const loadTournaments = async () => {
    const data = await fetchJSON(`${API_URL}/tournaments`);
    setTournaments(data || []);
  };

  useEffect(() => {
    loadTournaments();
  }, []);

  // ============================
  // Crear / Actualizar Torneo (solo admin)
  // ============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await fetchJSON(`${API_URL}/tournaments/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
    } else {
      await fetchJSON(`${API_URL}/tournaments`, {
        method: "POST",
        body: JSON.stringify(form),
      });
    }

    setForm({ name: "", logo: "", totalRounds: "", totalTeams: "" });
    setEditingId(null);
    await loadTournaments();
  };

  // ============================
  // Editar Torneo (solo admin)
  // ============================
  const handleEdit = (tournament) => {
    setForm({
      name: tournament.name,
      logo: tournament.logo,
      totalRounds: tournament.totalRounds,
      totalTeams: tournament.totalTeams,
    });
    setEditingId(tournament._id);
  };

  // ============================
  // Eliminar Torneo (solo admin)
  // ============================
  const handleDelete = async (id) => {
    await fetchJSON(`${API_URL}/tournaments/${id}`, {
      method: "DELETE",
    });
    await loadTournaments();
  };

  return (
  <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0 font-[Inter]" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      {/* =======================
          📌 FORMULARIO TORNEO
      ======================= */}
      {isAdmin && (
        <div className="rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-extrabold text-center mb-4 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
            ➕ {editingId ? "Editar Torneo" : "Crear Torneo"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 font-[Inter]"
          >
            <input
              type="text"
              placeholder="Nombre del Torneo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
              required
            />
            <input
              type="text"
              placeholder="URL del Logo"
              value={form.logo}
              onChange={(e) => setForm({ ...form, logo: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
            />
            <input
              type="number"
              placeholder="Cantidad de Fechas"
              value={form.totalRounds}
              onChange={(e) => setForm({ ...form, totalRounds: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
              required
            />
            <input
              type="number"
              placeholder="Cantidad de Equipos"
              value={form.totalTeams}
              onChange={(e) => setForm({ ...form, totalTeams: e.target.value })}
              className="border border-indigo-400 dark:border-fuchsia-400 bg-transparent p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-indigo-300 dark:placeholder:text-fuchsia-300 font-semibold"
              required
            />
            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-3 rounded-full font-bold shadow-lg hover:from-indigo-700 hover:to-fuchsia-700 transition text-lg drop-shadow-lg font-[Inter]"
            >
              {editingId ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </div>
      )}

      {/* =======================
          📌 LISTADO TORNEOS
      ======================= */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-tr from-indigo-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
        🏆 Lista de Torneos
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <div
            key={tournament._id}
            className="rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200 font-[Inter]"
          >
            <img
              src={tournament.logo || "/default-logo.png"}
              alt={tournament.name}
              className="w-20 h-20 object-cover mb-4 border-4 border-indigo-400 dark:border-fuchsia-400 drop-shadow"
            />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white drop-shadow mb-1 font-[Inter]">{tournament.name}</h3>
            <p className="text-sm text-indigo-400 dark:text-fuchsia-400 font-semibold">
              Fechas: {tournament.totalRounds}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 mb-4 font-semibold">
              Equipos: {tournament.totalTeams}
            </p>
            {isAdmin && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(tournament)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-lg font-bold drop-shadow font-[Inter]"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(tournament._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-bold drop-shadow font-[Inter]"
                >
                  Eliminar
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TournamentPage;

