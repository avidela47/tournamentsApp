import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Protected = ({ children }) => {
  const { auth, loading } = useAuth();

  // Esperar a que termine de cargar la sesión
  if (loading) {
    return <div className="w-full h-screen flex items-center justify-center text-xl text-white font-bold">Cargando sesión...</div>;
  }

  // Si no hay token → mandar a login
  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  // Si está logueado → mostrar la página
  return children;
};

export default Protected;

