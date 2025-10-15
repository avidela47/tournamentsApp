import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";
import "@fontsource/inter";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const FinalsPage = () => {
  const { auth } = useAuth();
  const isAdmin = auth?.role === "admin";

  const [tournaments, setTournaments] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState("");
  const [standings, setStandings] = useState([]);
  const [bracket, setBracket] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchJSON = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth?.token}`,
      },
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
    return res.json();
  };

  // cargar torneos
  useEffect(() => {
    const load = async () => {
      try {
        const ts = await fetchJSON(`${API_URL}/tournaments`);
        setTournaments(ts || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  // al cambiar torneo
  const handleTournamentChange = async (e) => {
    const id = e.target.value;
    setSelectedTournament(id);
    setStandings([]);
    setBracket(null);

    if (!id) return;

    setLoading(true);
    try {
      const table = await fetchJSON(`${API_URL}/standings/${id}`);
      table.sort(
        (a, b) =>
          b.points - a.points ||
          b.goalDiff - a.goalDiff ||
          b.goalsFor - a.goalsFor
      );
      setStandings(table);

      const bk = await fetchJSON(`${API_URL}/finals/${id}`);
      setBracket(bk);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // inicializar bracket con Top 8
  const initBracket = async () => {
    const top8 = standings.slice(0, 8).map((s) => ({
      _id: s._id,
      name: s.name,
      logo: s.logo || "/default-logo.png",
    }));

    const bk = await fetchJSON(`${API_URL}/finals/init/${selectedTournament}`, {
      method: "POST",
      body: JSON.stringify({ teams: top8 }),
    });
    setBracket(bk);
  };

  // actualizar resultado (solo admin)
  const updateMatch = async (round, index, homeGoals, awayGoals) => {
    const bk = await fetchJSON(
      `${API_URL}/finals/${selectedTournament}/update`,
      {
        method: "POST",
        body: JSON.stringify({ round, index, homeGoals, awayGoals }),
      }
    );
    setBracket(bk);
  };

  const TeamCell = ({ team, goals, editable, onChange }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center font-['Inter']"
    >
      <img
        src={team?.logo || "/default-logo.png"}
        alt={team?.name || "Equipo"}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-teal-300 object-cover mb-1 drop-shadow"
      />
      <span className="text-xs sm:text-sm font-semibold text-center text-white drop-shadow font-['Inter']">
        {team?.name || "EQUIPO"}
      </span>
      {editable ? (
        <input
          type="number"
          className="mt-1 border border-teal-400 rounded-xl w-12 text-center text-sm text-black bg-white shadow focus:ring-2 focus:ring-teal-400 transition-all duration-200"
          value={goals}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      ) : (
        <span className="font-bold text-teal-300 drop-shadow font-['Inter']">{goals}</span>
      )}
    </motion.div>
  );

  const MatchCard = ({ round, index, match, side, final = false }) => {
    if (!match?.home || !match?.away) return null;
    const [hg, ag] = match.score || [0, 0];

    return (
      <motion.div
        whileHover={{ scale: 1.03, boxShadow: "0 0 40px #14b8a6" }}
        className={`match-card relative ${
          final
            ? "bracket-connector-final"
            : side === "left"
            ? "bracket-connector-right"
            : "bracket-connector-left"
        }`}
      >
        <div className="bg-gradient-to-br from-violet-800/80 via-violet-900/80 to-blue-900/80 backdrop-blur-xl rounded-2xl shadow-2xl p-2 sm:p-3 flex flex-col items-center min-w-[160px] border border-teal-400">
          <div className="flex items-center justify-between w-full">
            <TeamCell
              team={match.home}
              goals={hg}
              editable={isAdmin}
              onChange={(val) => updateMatch(round, index, val, ag)}
            />
            <span className="font-bold text-gray-700 text-xs sm:text-base px-2 font-['Inter']">
              VS
            </span>
            <TeamCell
              team={match.away}
              goals={ag}
              editable={isAdmin}
              onChange={(val) => updateMatch(round, index, hg, val)}
            />
          </div>
          {match.winner && (
            <p className="mt-2 text-xs sm:text-sm font-bold text-green-600 font-['Inter']">
              GANADOR: {match.winner?.name}
            </p>
          )}
        </div>
      </motion.div>
    );
  };

  // obtener campeón
  const champion = bracket?.final?.[0]?.winner;

  return (
    <div className="fixed inset-0 w-full h-full overflow-y-auto flex flex-col items-center justify-start px-2 py-6 m-0 font-['Inter']" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh', maxHeight: '100vh'}}>
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-6 text-white drop-shadow font-['Inter'] tracking-tight"
      >
        🏆 RONDA FINAL
      </motion.h2>

      {/* selector de torneo */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring" }}
        className="bg-violet-900/70 backdrop-blur-xl rounded-2xl shadow-2xl p-4 mb-6 border border-violet-700 w-full max-w-3xl mx-auto"
      >
        <select
          value={selectedTournament}
          onChange={handleTournamentChange}
          className="border border-teal-400 bg-violet-950/60 p-2 rounded-xl w-full text-white font-semibold focus:ring-2 focus:ring-teal-400 transition-all duration-200"
        >
          <option value="" className="text-violet-300">-- SELECCIONA UN TORNEO --</option>
          {tournaments.map((t) => (
            <option key={t._id} value={t._id} className="text-black">
              {t.name}
            </option>
          ))}
        </select>

        {isAdmin && selectedTournament && !bracket && standings.length >= 8 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={initBracket}
            className="mt-4 bg-gradient-to-r from-teal-400 to-blue-500 text-white px-4 py-2 rounded-full font-semibold shadow-md hover:from-teal-500 hover:to-blue-600 transition drop-shadow font-['Inter']"
          >
            INICIAR BRACKET CON TOP 8
          </motion.button>
        )}
      </motion.div>

      {loading && <p className="text-center text-gray-600 font-['Inter']">CARGANDO...</p>}

      {/* Bracket en árbol */}
      {bracket && (
        <div className="flex flex-col sm:flex-row justify-between gap-8 w-full max-w-6xl mx-auto">
          {/* Lado A */}
          <div className="flex flex-col gap-10 items-center">
            <h3 className="text-center font-bold text-white mb-2 font-['Inter']">LADO A</h3>
            <h4 className="text-sm font-bold text-white mb-2 font-['Inter']">CUARTOS</h4>
            {bracket.quarters?.slice(0, 2).map((m, i) => (
              <MatchCard
                key={`qA${i}`}
                round="quarters"
                index={i}
                match={m}
                side="left"
              />
            ))}
            <h4 className="text-sm font-bold text-white mt-6 font-['Inter']">SEMIFINAL</h4>
            {bracket.semis?.[0] && (
              <MatchCard
                round="semis"
                index={0}
                match={bracket.semis[0]}
                side="left"
              />
            )}
          </div>

          {/* Final */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center relative"
          >
            <h3 className="text-center font-bold mb-2 text-white font-['Inter']">GRAN FINAL</h3>
            {bracket.final?.[0] && (
              <div className="match-card bracket-connector-final">
                {/* Línea vertical izquierda */}
                <div className="final-vertical-left"></div>

                <MatchCard
                  round="final"
                  index={0}
                  match={bracket.final[0]}
                  final={true}
                />

                {/* Línea vertical derecha */}
                <div className="final-vertical-right"></div>
              </div>
            )}

            {champion && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, type: "spring" }}
                className="mt-6 bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-600 shadow-2xl rounded-2xl p-4 flex flex-col items-center w-60 relative border-2 border-yellow-400 font-['Inter']"
              >
                <img
                  src={champion.logo || "/default-logo.png"}
                  alt={champion.name}
                  className="w-20 h-20 rounded-full border-2 border-yellow-400 object-cover mb-3 drop-shadow"
                />
                <h4 className="font-bold text-lg text-yellow-700 text-center drop-shadow font-['Inter']">
                  🏆 CAMPEÓN
                </h4>
                <p className="text-white font-semibold drop-shadow font-['Inter']">{champion.name}</p>
                <img
                  src="/trophy.png"
                  alt="Trofeo"
                  className="w-16 h-16 mt-3 drop-shadow"
                  onError={(e) => (e.target.style.display = "none")}
                />

                {/* unión central */}
                <div className="champion-connector"></div>
              </motion.div>
            )}
          </motion.div>

          {/* Lado B */}
          <div className="flex flex-col gap-10 items-center">
            <h3 className="text-center font-bold text-white mb-2 font-['Inter']">LADO B</h3>
            <h4 className="text-sm font-bold text-white mb-2 font-['Inter']">CUARTOS</h4>
            {bracket.quarters?.slice(2, 4).map((m, i) => (
              <MatchCard
                key={`qB${i}`}
                round="quarters"
                index={i + 2}
                match={m}
                side="right"
              />
            ))}
            <h4 className="text-sm font-bold text-white mt-6 font-['Inter']">SEMIFINAL</h4>
            {bracket.semis?.[1] && (
              <MatchCard
                round="semis"
                index={1}
                match={bracket.semis[1]}
                side="right"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FinalsPage;
