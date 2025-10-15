import React from "react";
import { useTheme } from "./ThemeProvider";
import { Bell, Sun, Moon } from "lucide-react";

export default function AppBar() {
  const { dark, setDark } = useTheme();
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white/60 dark:bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg fixed top-0 left-0 z-50">
      <div className="flex items-center gap-3">
        {/* Logo eliminado para mayor neutralidad, puedes volver a agregarlo si lo deseas */}
        <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">SuperLeague7</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          aria-label="Toggle tema"
          className="p-2 rounded-full bg-gradient-to-tr from-indigo-600 to-fuchsia-600 text-white shadow-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition-all"
          onClick={() => setDark((d) => !d)}
        >
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>
        <button className="p-2 rounded-full bg-white/40 dark:bg-white/10 text-indigo-600 dark:text-fuchsia-400 shadow-lg">
          <Bell size={22} />
        </button>
      </div>
    </header>
  );
}
