import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Protected from "./components/Protected.jsx";

// Lazy loading de páginas
const LandingPage = lazy(() => import("./pages/LandingPage.jsx"));
const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const TeamPage = lazy(() => import("./pages/TeamPage.jsx"));
const PlayerPage = lazy(() => import("./pages/PlayerPage.jsx"));
const MatchPage = lazy(() => import("./pages/MatchPage.jsx"));
const TournamentPage = lazy(() => import("./pages/TournamentPage.jsx"));
const StandingsPage = lazy(() => import("./pages/StandingsPage.jsx"));
const FinalsPage = lazy(() => import("./pages/FinalsPage.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Register = lazy(() => import("./pages/Register.jsx"));

// ErrorBoundary básico
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary atrapó un error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return <div className="text-red-500 p-8">Ocurrió un error inesperado. Por favor, recarga la página.</div>;
    }
    return this.props.children;
  }
}


import { ThemeProvider } from "./components/ThemeProvider.jsx";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <ErrorBoundary>
            <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
              <div className="pt-0">
                <Routes>
                  {/* Páginas públicas */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Páginas protegidas */}
                  <Route
                    path="/home"
                    element={
                      <Protected>
                        <HomePage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/teams"
                    element={
                      <Protected>
                        <TeamPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/players"
                    element={
                      <Protected>
                        <PlayerPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/matches"
                    element={
                      <Protected>
                        <MatchPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/tournaments"
                    element={
                      <Protected>
                        <TournamentPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/standings"
                    element={
                      <Protected>
                        <StandingsPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/finals"
                    element={
                      <Protected>
                        <FinalsPage />
                      </Protected>
                    }
                  />
                </Routes>
              </div>
            </Suspense>
          </ErrorBoundary>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
