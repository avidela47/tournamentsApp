import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: null,
    role: null,
    name: null,
    email: null,
  });
  const [loading, setLoading] = useState(true);

  // ✅ Cargar sesión desde localStorage al montar
  useEffect(() => {
    const savedAuth = localStorage.getItem("auth");
    if (savedAuth) {
      setAuth(JSON.parse(savedAuth));
    }
    setLoading(false);
  }, []);

  // ✅ Guardar sesión en localStorage
  useEffect(() => {
    if (auth?.token) {
      localStorage.setItem("auth", JSON.stringify(auth));
    } else {
      localStorage.removeItem("auth");
    }
  }, [auth]);

  // ✅ Login
  const login = (data) => {
    setAuth(data);
  };

  // ✅ Logout
  const logout = () => {
    setAuth({ token: null, role: null, name: null, email: null });
    localStorage.removeItem("auth");
  };

  // Exponer logout globalmente para interceptores
  useEffect(() => {
    window.__logout = logout;
    return () => { delete window.__logout; };
  }, []);

  return (
    <AuthContext.Provider value={{ auth, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
