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
    <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      {/* =======================
          📌 FORMULARIO TORNEO
      ======================= */}
      {isAdmin && (
        <div className="bg-violet-900/80 rounded-xl shadow-2xl p-6 mb-8 border border-violet-700 w-full max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-4 text-teal-300 drop-shadow">
            ➕ {editingId ? "Editar Torneo" : "Crear Torneo"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Nombre del Torneo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-teal-400 bg-violet-950/60 p-2 rounded text-white placeholder:text-violet-300"
              required
            />
            <input
              type="text"
              placeholder="URL del Logo"
              value={form.logo}
              onChange={(e) => setForm({ ...form, logo: e.target.value })}
              className="border border-teal-400 bg-violet-950/60 p-2 rounded text-white placeholder:text-violet-300"
            />
            <input
              type="number"
              placeholder="Cantidad de Fechas"
              value={form.totalRounds}
              onChange={(e) => setForm({ ...form, totalRounds: e.target.value })}
              className="border border-teal-400 bg-violet-950/60 p-2 rounded text-white placeholder:text-violet-300"
              required
            />
            <input
              type="number"
              placeholder="Cantidad de Equipos"
              value={form.totalTeams}
              onChange={(e) => setForm({ ...form, totalTeams: e.target.value })}
              className="border border-teal-400 bg-violet-950/60 p-2 rounded text-white placeholder:text-violet-300"
              required
            />
            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-gradient-to-r from-teal-400 to-blue-500 text-white py-2 rounded-full font-semibold shadow-md hover:from-teal-500 hover:to-blue-600 transition drop-shadow"
            >
              {editingId ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </div>
      )}

      {/* =======================
          📌 LISTADO TORNEOS
      ======================= */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-white drop-shadow">
        🏆 Lista de Torneos
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <div
            key={tournament._id}
            className="bg-gradient-to-br from-violet-800 via-violet-900 to-blue-900 rounded-xl shadow-2xl p-6 flex flex-col items-center text-center border border-teal-400 hover:scale-105 transition-transform duration-200"
          >
            <img
              src={tournament.logo || "/default-logo.png"}
              alt={tournament.name}
              className="w-20 h-20 object-cover mb-4 border-4 border-teal-300 drop-shadow"
            />
            <h3 className="text-lg font-bold text-white drop-shadow mb-1">{tournament.name}</h3>
            <p className="text-sm text-teal-200">
              Fechas: {tournament.totalRounds}
            </p>
            <p className="text-sm text-violet-200 mb-4">
              Equipos: {tournament.totalTeams}
            </p>
            {isAdmin && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(tournament)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-lg font-bold drop-shadow"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(tournament._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-bold drop-shadow"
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

